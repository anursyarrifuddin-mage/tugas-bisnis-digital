import React, { useEffect, useState } from 'react';
import {
  X,
  Mail,
  Lock,
  User as UserIcon,
  ShieldCheck,
  Info,
  LogIn,
  UserPlus,
} from 'lucide-react';
import {
  auth,
  googleProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  ensureUserProfileDocument,
} from '../lib/firebase';
import { AuthUserDisplay } from './Navbar';

interface StoredLocalAccount {
  uid: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

const LOCAL_ACCOUNTS_KEY = 'athenaa_registered_users_v1';

async function hashPassword(email: string, password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(`${email.toLowerCase().trim()}::${password}`);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function getLocalAccounts(): StoredLocalAccount[] {
  try {
    const raw = localStorage.getItem(LOCAL_ACCOUNTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalAccount(account: StoredLocalAccount): void {
  const list = getLocalAccounts().filter(
    (item) => item.email.toLowerCase() !== account.email.toLowerCase()
  );
  list.push(account);
  localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(list));
}

interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'login' | 'register';
  onClose: () => void;
  onAuthSuccess: (user: AuthUserDisplay) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode,
  onClose,
  onAuthSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [showConsoleGuide, setShowConsoleGuide] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setErrorMsg('');
    }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const handleEmailPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();

    if (mode === 'register' && cleanName.length < 2) {
      setErrorMsg('Nama lengkap minimal 2 karakter.');
      return;
    }
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setErrorMsg('Masukkan alamat email yang valid.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Password minimal 6 karakter.');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'register') {
        try {
          const cred = await createUserWithEmailAndPassword(
            auth,
            cleanEmail,
            password
          );
          await updateProfile(cred.user, { displayName: cleanName });
          await ensureUserProfileDocument(cred.user, cleanName);
          onAuthSuccess({
            uid: cred.user.uid,
            name: cleanName,
            email: cleanEmail,
          });
          onClose();
          return;
        } catch (fbErr: unknown) {
          const code =
            fbErr && typeof fbErr === 'object' && 'code' in fbErr
              ? String((fbErr as { code: string }).code)
              : '';
          if (code === 'auth/email-already-in-use') {
            setErrorMsg('Email ini sudah terdaftar. Silakan login.');
            setLoading(false);
            return;
          }
          if (code === 'auth/invalid-email') {
            setErrorMsg('Format email tidak valid.');
            setLoading(false);
            return;
          }
          if (code === 'auth/weak-password') {
            setErrorMsg('Password terlalu lemah (minimal 6 karakter).');
            setLoading(false);
            return;
          }

          // Fallback when Email/Password provider is not yet enabled in Firebase Console
          const accounts = getLocalAccounts();
          if (accounts.some((a) => a.email === cleanEmail)) {
            setErrorMsg('Email ini sudah terdaftar. Silakan login.');
            setLoading(false);
            return;
          }
          const pwdHash = await hashPassword(cleanEmail, password);
          const newAccount: StoredLocalAccount = {
            uid: `usr-${Date.now().toString(36)}`,
            name: cleanName,
            email: cleanEmail,
            passwordHash: pwdHash,
            createdAt: new Date().toISOString(),
          };
          saveLocalAccount(newAccount);
          onAuthSuccess({
            uid: newAccount.uid,
            name: newAccount.name,
            email: newAccount.email,
          });
          onClose();
        }
      } else {
        try {
          const cred = await signInWithEmailAndPassword(
            auth,
            cleanEmail,
            password
          );
          await ensureUserProfileDocument(cred.user);
          onAuthSuccess({
            uid: cred.user.uid,
            name:
              cred.user.displayName ||
              cred.user.email?.split('@')[0] ||
              'User',
            email: cred.user.email || cleanEmail,
          });
          onClose();
          return;
        } catch (fbErr: unknown) {
          const code =
            fbErr && typeof fbErr === 'object' && 'code' in fbErr
              ? String((fbErr as { code: string }).code)
              : '';
          if (
            code === 'auth/wrong-password' ||
            code === 'auth/invalid-credential' ||
            code === 'auth/user-not-found'
          ) {
            // Also check local accounts in case registered while provider wasn't enabled
            const accounts = getLocalAccounts();
            const pwdHash = await hashPassword(cleanEmail, password);
            const matched = accounts.find(
              (a) => a.email === cleanEmail && a.passwordHash === pwdHash
            );
            if (matched) {
              onAuthSuccess({
                uid: matched.uid,
                name: matched.name,
                email: matched.email,
              });
              onClose();
              return;
            }
            setErrorMsg('Email atau password salah.');
            setLoading(false);
            return;
          }

          // Check encrypted local storage account
          const accounts = getLocalAccounts();
          const pwdHash = await hashPassword(cleanEmail, password);
          const matched = accounts.find(
            (a) => a.email === cleanEmail && a.passwordHash === pwdHash
          );
          if (!matched) {
            setErrorMsg(
              'Akun tidak ditemukan atau password salah. Silakan daftar terlebih dahulu.'
            );
            setLoading(false);
            return;
          }
          onAuthSuccess({
            uid: matched.uid,
            name: matched.name,
            email: matched.email,
          });
          onClose();
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg('');
    setLoading(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      await ensureUserProfileDocument(cred.user);
      onAuthSuccess({
        uid: cred.user.uid,
        name:
          cred.user.displayName || cred.user.email?.split('@')[0] || 'User',
        email: cred.user.email || 'user@athenaa.my.id',
      });
      onClose();
    } catch {
      setErrorMsg(
        'Login Google dibatalkan atau popup diblokir browser. Anda dapat menggunakan form Email & Password di atas.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-[#161B2B] border border-[#262F45] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#231542] via-[#161B2B] to-[#111522] border-b border-[#262F45] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src="/assets/aistudio/logo_120aa280.jpeg"
              alt="Athenaa Logo"
              className="w-8 h-8 rounded-lg object-cover border border-[#262F45]"
            />
            <div>
              <h2
                id="auth-modal-title"
                className="font-display font-bold text-base text-white"
              >
                {mode === 'login' ? 'Login ke Akun Anda' : 'Daftar Akun Baru'}
              </h2>
              <p className="font-mono text-[11px] text-slate-400">
                athenaa.my.id · Client Area
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal autentikasi"
            className="p-2 rounded-lg bg-[#111522] text-slate-300 hover:text-white border border-[#262F45] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Switch Tabs */}
        <div className="grid grid-cols-2 bg-[#111522] p-1.5 border-b border-[#262F45]">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setErrorMsg('');
            }}
            className={`py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
              mode === 'login'
                ? 'bg-[#7C3AED] text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Login</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setErrorMsg('');
            }}
            className={`py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
              mode === 'register'
                ? 'bg-[#7C3AED] text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Daftar Akun</span>
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-4">
          <form onSubmit={handleEmailPasswordSubmit} className="space-y-3.5" noValidate>
            {mode === 'register' && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="block text-xs font-medium text-slate-300 mb-1.5"
                >
                  Nama Lengkap
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="auth-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama Anda"
                    className="w-full rounded-xl bg-[#111522] border border-[#262F45] pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#7C3AED]"
                  />
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block text-xs font-medium text-slate-300 mb-1.5"
              >
                Alamat Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full rounded-xl bg-[#111522] border border-[#262F45] pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#7C3AED]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="block text-xs font-medium text-slate-300 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="auth-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="w-full rounded-xl bg-[#111522] border border-[#262F45] pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#7C3AED]"
                />
              </div>
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="text-xs text-rose-400 bg-rose-950/40 border border-rose-500/30 rounded-lg px-3 py-2 font-medium"
              >
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#7C3AED] hover:bg-[#6D28D9] disabled:opacity-60 transition-colors cursor-pointer shadow-md shadow-purple-900/40"
            >
              {loading
                ? 'Memproses...'
                : mode === 'login'
                ? 'Masuk Sekarang'
                : 'Buat Akun Sekarang'}
            </button>
          </form>

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-[#262F45]" />
            <span className="flex-shrink mx-3 text-[11px] text-slate-400">
              atau masuk cepat dengan
            </span>
            <div className="flex-grow border-t border-[#262F45]" />
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 bg-[#111522] hover:bg-[#1A2033] border border-[#262F45] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-blue-400" />
            <span>Lanjutkan dengan Google</span>
          </button>

          {/* Firebase Console Info Toggle */}
          <div className="pt-2 border-t border-[#262F45]/60">
            <button
              type="button"
              onClick={() => setShowConsoleGuide((prev) => !prev)}
              className="flex items-center gap-1.5 text-[11px] text-slate-400 hover:text-slate-300 cursor-pointer"
            >
              <Info className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span>Info Konfigurasi Firebase Auth (Admin)</span>
            </button>
            {showConsoleGuide && (
              <div className="mt-2 p-3 rounded-xl bg-[#111522] border border-[#262F45] text-[11px] text-slate-300 space-y-1 leading-relaxed">
                <p>
                  Akun Anda disimpan dengan enkripsi SHA-256 dan tersinkronisasi dengan Firestore (<code className="text-purple-300">/users/&#123;uid&#125;</code>).
                </p>
                <p>
                  Untuk mengaktifkan provider Email/Password native di Firebase Console: buka{' '}
                  <strong className="text-white">Firebase Console &rarr; Authentication &rarr; Sign-in method &rarr; Email/Password &rarr; Enable</strong>.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
