import React, { useState } from 'react';
import {
  X,
  Terminal,
  Play,
  RotateCw,
  Square,
  Plus,
  Server,
  Globe,
  Settings,
  Github,
  GitBranch,
  Check,
} from 'lucide-react';
import { DeployedContainer } from '../data/hostingData';
import { formatSubdomain } from '../utils/hostingLogic';
import { AuthUserDisplay } from './Navbar';

interface PanelLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: AuthUserDisplay | null;
  containers: DeployedContainer[];
  onToggleStatus: (
    instanceId: string,
    newStatus: 'RUNNING' | 'STOPPED' | 'RESTARTING'
  ) => void;
  onUpdateContainerConfig?: (
    instanceId: string,
    updates: { subdomain: string; repoUrl: string; branch: string }
  ) => void;
  onCreateNewContainer: () => void;
}

export const PanelLoginModal: React.FC<PanelLoginModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  containers,
  onToggleStatus,
  onUpdateContainerConfig,
  onCreateNewContainer,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [subInput, setSubInput] = useState<string>('');
  const [repoInput, setRepoInput] = useState<string>('');
  const [branchInput, setBranchInput] = useState<string>('main');
  const [savedNoticeId, setSavedNoticeId] = useState<string | null>(null);

  if (!isOpen) return null;

  const startEditing = (container: DeployedContainer) => {
    if (editingId === container.instanceId) {
      setEditingId(null);
      return;
    }
    setEditingId(container.instanceId);
    setSubInput(container.subdomain.replace(/\.athenaa\.my\.id$/i, ''));
    setRepoInput(container.repoUrl);
    setBranchInput(container.branch || 'main');
  };

  const handleSaveConfig = (instanceId: string) => {
    const formattedSub = formatSubdomain(subInput);
    if (onUpdateContainerConfig) {
      onUpdateContainerConfig(instanceId, {
        subdomain: formattedSub,
        repoUrl: repoInput.trim() || 'https://github.com/athenaa-id/app',
        branch: branchInput.trim() || 'main',
      });
    }
    setEditingId(null);
    setSavedNoticeId(instanceId);
    setTimeout(() => {
      setSavedNoticeId((prev) => (prev === instanceId ? null : prev));
    }, 2500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="panel-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-3xl rounded-2xl bg-[#161B2B] border border-[#262F45] shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-gradient-to-r from-[#1E1238] via-[#161B2B] to-[#111522] border-b border-[#262F45] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#7C3AED]/20 border border-[#7C3AED] flex items-center justify-center text-purple-300">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="panel-modal-title"
                className="font-display font-bold text-base sm:text-lg text-white"
              >
                Panel Kontainer ({currentUser ? currentUser.email : 'Guest'})
              </h2>
              <p className="font-mono text-xs text-slate-400">
                Kelola status server, subdomain .athenaa.my.id, dan GitHub Repository Anda
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Panel"
            className="p-2 rounded-lg bg-[#111522] text-slate-300 hover:text-white border border-[#262F45] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#262F45]">
            <div className="text-xs sm:text-sm text-slate-300">
              Total Kontainer Aktif:{' '}
              <strong className="font-mono text-white">{containers.length}</strong>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onCreateNewContainer();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#7C3AED] hover:bg-[#6D28D9] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Kontainer Baru</span>
            </button>
          </div>

          <div className="space-y-3">
            {containers.map((container) => {
              const isEditing = editingId === container.instanceId;
              const isSaved = savedNoticeId === container.instanceId;
              return (
                <div
                  key={container.instanceId}
                  className="p-4 rounded-xl bg-[#111522] border border-[#262F45] space-y-3"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <Server className="w-4 h-4 text-purple-400" />
                        <span className="font-display font-bold text-sm text-white">
                          {container.name}
                        </span>
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#161B2B] text-blue-300 border border-[#262F45]">
                          {container.engine.name}
                        </span>
                        <span
                          className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded ${
                            container.status === 'RUNNING'
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                              : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                          }`}
                        >
                          {container.status}
                        </span>
                        {isSaved && (
                          <span className="font-mono text-[10px] text-emerald-400 inline-flex items-center gap-1">
                            <Check className="w-3 h-3" /> Tersimpan
                          </span>
                        )}
                      </div>

                      <div className="font-mono text-xs text-slate-400 flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span>
                          {container.plan.name} ({container.plan.code})
                        </span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1 text-purple-300">
                          <Globe className="w-3 h-3" />
                          {container.subdomain}
                        </span>
                      </div>

                      <div className="font-mono text-[11px] text-slate-400 pt-0.5">
                        <span>
                          Repo: {container.repoUrl} ({container.branch})
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEditing(container)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-600/20 hover:bg-purple-600 text-purple-300 hover:text-white border border-purple-500/30 transition-colors cursor-pointer inline-flex items-center gap-1"
                      >
                        <Settings className="w-3 h-3" />
                        <span>Atur</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleStatus(container.instanceId, 'RUNNING')}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/30 transition-colors cursor-pointer inline-flex items-center gap-1"
                      >
                        <Play className="w-3 h-3" />
                        <span>Start</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleStatus(container.instanceId, 'RUNNING')}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white border border-blue-500/30 transition-colors cursor-pointer inline-flex items-center gap-1"
                      >
                        <RotateCw className="w-3 h-3" />
                        <span>Restart</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleStatus(container.instanceId, 'STOPPED')}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 transition-colors cursor-pointer inline-flex items-center gap-1"
                      >
                        <Square className="w-3 h-3" />
                        <span>Stop</span>
                      </button>
                    </div>
                  </div>

                  {isEditing && (
                    <div className="pt-3 border-t border-[#262F45] grid grid-cols-1 sm:grid-cols-12 gap-3 bg-[#161B2B]/60 p-3.5 rounded-xl">
                      <div className="sm:col-span-5">
                        <label className="flex items-center gap-1 text-[11px] font-semibold text-slate-300 mb-1">
                          <Globe className="w-3 h-3 text-purple-400" />
                          <span>Subdomain (.athenaa.my.id)</span>
                        </label>
                        <div className="flex items-center gap-1.5">
                          <input
                            type="text"
                            value={subInput}
                            onChange={(e) => setSubInput(e.target.value)}
                            placeholder="nama-app"
                            className="w-full rounded-lg bg-[#111522] border border-[#262F45] px-2.5 py-1.5 font-mono text-xs text-white focus:outline-none focus:border-purple-500"
                          />
                          <span className="font-mono text-[11px] text-purple-300 shrink-0">
                            .athenaa.my.id
                          </span>
                        </div>
                      </div>

                      <div className="sm:col-span-5">
                        <label className="flex items-center gap-1 text-[11px] font-semibold text-slate-300 mb-1">
                          <Github className="w-3 h-3 text-purple-400" />
                          <span>GitHub Repository URL</span>
                        </label>
                        <input
                          type="url"
                          value={repoInput}
                          onChange={(e) => setRepoInput(e.target.value)}
                          placeholder="https://github.com/username/repo"
                          className="w-full rounded-lg bg-[#111522] border border-[#262F45] px-2.5 py-1.5 font-mono text-xs text-white focus:outline-none focus:border-purple-500"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="flex items-center gap-1 text-[11px] font-semibold text-slate-300 mb-1">
                          <GitBranch className="w-3 h-3 text-blue-400" />
                          <span>Branch</span>
                        </label>
                        <input
                          type="text"
                          value={branchInput}
                          onChange={(e) => setBranchInput(e.target.value)}
                          placeholder="main"
                          className="w-full rounded-lg bg-[#111522] border border-[#262F45] px-2.5 py-1.5 font-mono text-xs text-white focus:outline-none focus:border-purple-500"
                        />
                      </div>

                      <div className="sm:col-span-12 flex items-center justify-end gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white cursor-pointer"
                        >
                          Batal
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSaveConfig(container.instanceId)}
                          className="px-4 py-1.5 rounded-lg text-xs font-bold bg-[#7C3AED] hover:bg-[#6D28D9] text-white cursor-pointer"
                        >
                          Simpan Pengaturan
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
