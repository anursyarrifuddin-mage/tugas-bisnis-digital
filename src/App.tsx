import React, { useEffect, useState } from 'react';
import {
  DeployedContainer,
  EngineCategory,
  INITIAL_DEPLOYED_CONTAINERS,
  PRICING_TIERS,
  PricingTier,
  SOFTWARE_ENGINES,
  SoftwareEngine,
} from './data/hostingData';
import {
  filterAndSortPricingTiers,
  filterSoftwareEngines,
  PriceSortOption,
  RamFilterOption,
  RegionFilterOption,
} from './utils/hostingLogic';
import {
  auth,
  db,
  onAuthStateChanged,
  signOut,
  doc,
  setDoc,
  updateDoc,
  collection,
  query,
  where,
  onSnapshot,
  serverTimestamp,
  handleFirestoreError,
  OperationType,
} from './lib/firebase';
import { AuthUserDisplay, Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SoftwareGridSection } from './components/SoftwareGridSection';
import { PricingCatalogSection } from './components/PricingCatalogSection';
import { WhyUsSection } from './components/WhyUsSection';
import { CheckoutDeployModal } from './components/CheckoutDeployModal';
import { PanelLoginModal } from './components/PanelLoginModal';
import { AuthModal } from './components/AuthModal';

const ACTIVE_SESSION_KEY = 'athenaa_active_session_v1';

export default function App() {
  const defaultPythonEngine =
    SOFTWARE_ENGINES.find((e) => e.id === 282) || SOFTWARE_ENGINES[5];

  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedCategory, setSelectedCategory] =
    useState<EngineCategory>('All Engines');
  const [selectedEngine, setSelectedEngine] =
    useState<SoftwareEngine>(defaultPythonEngine);

  // Pricing Catalog filter states
  const [priceSort, setPriceSort] = useState<PriceSortOption>('asc');
  const [regionFilter, setRegionFilter] = useState<RegionFilterOption>('ALL');
  const [ramFilter, setRamFilter] = useState<RamFilterOption>('ALL');

  // Checkout & Deploy Modal state
  const [checkoutModalOpen, setCheckoutModalOpen] = useState<boolean>(false);
  const [selectedPlan, setSelectedPlan] = useState<PricingTier>(
    PRICING_TIERS[0]
  );

  // Auth & Panel Modal state
  const [currentUser, setCurrentUser] = useState<AuthUserDisplay | null>(() => {
    try {
      const saved = localStorage.getItem(ACTIVE_SESSION_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [panelModalOpen, setPanelModalOpen] = useState<boolean>(false);
  const [deployedContainers, setDeployedContainers] = useState<
    DeployedContainer[]
  >(INITIAL_DEPLOYED_CONTAINERS);

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        const displayUser: AuthUserDisplay = {
          uid: fbUser.uid,
          name:
            fbUser.displayName || fbUser.email?.split('@')[0] || 'User',
          email: fbUser.email || 'user@athenaa.my.id',
        };
        setCurrentUser(displayUser);
        localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(displayUser));
      }
    });
    return () => unsubscribe();
  }, []);

  // Sync user containers from Firestore when signed into Firebase Auth
  useEffect(() => {
    const fbUser = auth.currentUser;
    if (!fbUser) return;

    const containersPath = 'containers';
    const q = query(
      collection(db, containersPath),
      where('ownerId', '==', fbUser.uid)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (snapshot.empty) return;
        const loaded: DeployedContainer[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          const matchedEngine =
            SOFTWARE_ENGINES.find((e) => e.id === data.engineId) ||
            SOFTWARE_ENGINES[5];
          const matchedPlan =
            PRICING_TIERS.find((p) => p.id === data.planId) || PRICING_TIERS[0];
          return {
            instanceId: docSnap.id,
            name: String(data.name || 'app'),
            subdomain: String(data.subdomain || 'app.athenaa.my.id'),
            engine: matchedEngine,
            plan: matchedPlan,
            repoUrl: String(data.repoUrl || matchedEngine.defaultRepo),
            branch: String(data.branch || 'main'),
            nodeLocation: 'Yogyakarta (ID-JOG)',
            ipEndpoint: `${data.subdomain || 'app.athenaa.my.id'}:${25500 + matchedEngine.id}`,
            status:
              data.status === 'STOPPED' || data.status === 'RESTARTING'
                ? data.status
                : 'RUNNING',
            createdAt: 'Tersimpan di Cloud',
            ramUsageMb: 96,
            cpuUsagePct: 6.2,
          };
        });
        setDeployedContainers(loaded);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, containersPath);
      }
    );

    return () => unsubscribe();
  }, [currentUser?.uid]);

  const handleAuthSuccess = (user: AuthUserDisplay) => {
    setCurrentUser(user);
    localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(user));
  };

  const handleLogout = async () => {
    try {
      if (auth.currentUser) {
        await signOut(auth);
      }
    } catch {
      // ignore signOut network errors
    }
    setCurrentUser(null);
    localStorage.removeItem(ACTIVE_SESSION_KEY);
    setPanelModalOpen(false);
  };

  const visibleEngines = filterSoftwareEngines(
    SOFTWARE_ENGINES,
    selectedCategory
  );
  const visibleTiers = filterAndSortPricingTiers(
    PRICING_TIERS,
    priceSort,
    regionFilter,
    ramFilter
  );

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOrderTier = (tier: PricingTier) => {
    setSelectedPlan(tier);
    setCheckoutModalOpen(true);
  };

  const handleDeploySuccess = async (newContainer: DeployedContainer) => {
    setDeployedContainers((prev) => [newContainer, ...prev]);

    // If authenticated in Firebase Auth, also persist to Firestore /containers/{id}
    const fbUser = auth.currentUser;
    if (fbUser) {
      const docPath = `containers/${newContainer.instanceId}`;
      try {
        await setDoc(doc(db, 'containers', newContainer.instanceId), {
          ownerId: fbUser.uid,
          name: newContainer.name.slice(0, 64),
          subdomain: newContainer.subdomain.slice(0, 100),
          engineId: newContainer.engine.id,
          engineName: newContainer.engine.name.slice(0, 60),
          planId: newContainer.plan.id.slice(0, 40),
          planName: newContainer.plan.name.slice(0, 40),
          repoUrl: newContainer.repoUrl.slice(0, 200),
          branch: newContainer.branch.slice(0, 60),
          status: newContainer.status,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, docPath);
      }
    }
  };

  const handleToggleContainerStatus = async (
    instanceId: string,
    newStatus: 'RUNNING' | 'STOPPED' | 'RESTARTING'
  ) => {
    setDeployedContainers((prev) =>
      prev.map((c) =>
        c.instanceId === instanceId ? { ...c, status: newStatus } : c
      )
    );

    const fbUser = auth.currentUser;
    if (fbUser) {
      const docPath = `containers/${instanceId}`;
      try {
        await updateDoc(doc(db, 'containers', instanceId), {
          status: newStatus,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, docPath);
      }
    }
  };

  const handleUpdateContainerConfig = async (
    instanceId: string,
    updates: { subdomain: string; repoUrl: string; branch: string }
  ) => {
    setDeployedContainers((prev) =>
      prev.map((c) =>
        c.instanceId === instanceId
          ? {
              ...c,
              subdomain: updates.subdomain,
              repoUrl: updates.repoUrl,
              branch: updates.branch,
              ipEndpoint: `${updates.subdomain}:${25500 + c.engine.id}`,
            }
          : c
      )
    );

    const fbUser = auth.currentUser;
    if (fbUser) {
      const docPath = `containers/${instanceId}`;
      try {
        await updateDoc(doc(db, 'containers', instanceId), {
          subdomain: updates.subdomain.slice(0, 100),
          repoUrl: updates.repoUrl.slice(0, 200),
          branch: updates.branch.slice(0, 60),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, docPath);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0D14] text-slate-100 flex flex-col selection:bg-[#7C3AED] selection:text-white">
      {/* 1. Sticky Top Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenPanelModal={() => setPanelModalOpen(true)}
        onOpenAuthModal={(mode) => {
          setAuthModalMode(mode);
          setAuthModalOpen(true);
        }}
        onLogout={handleLogout}
        currentUser={currentUser}
        deployedCount={deployedContainers.length}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* 2. Hosting Aplikasi (Hero Section) */}
        <HeroSection
          onScrollToSoftware={() => scrollToSection('pilih-software')}
          onScrollToCatalog={() => scrollToSection('katalog-paket')}
        />

        {/* 3. List Paket (HOSTING SOFTWARE Pricing Rows: Paket Lite, Basic, Plus, Max) */}
        <PricingCatalogSection
          tiers={visibleTiers}
          priceSort={priceSort}
          onChangePriceSort={setPriceSort}
          regionFilter={regionFilter}
          onChangeRegionFilter={setRegionFilter}
          ramFilter={ramFilter}
          onChangeRamFilter={setRamFilter}
          onResetFilters={() => {
            setPriceSort('asc');
            setRegionFilter('ALL');
            setRamFilter('ALL');
          }}
          onOrderTier={handleOrderTier}
        />

        {/* 4. Software (Symmetrical Unclickable Supported Eggs Showcase) */}
        <SoftwareGridSection
          engines={visibleEngines}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* 5. Kenapa Kami?, FAQ Accordion & Kontak Section */}
        <WhyUsSection />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#262F45] bg-[#090B11] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2.5">
            <img
              src="/assets/aistudio/logo_120aa280.jpeg"
              alt="Athenaa Logo"
              className="w-7 h-7 rounded-lg object-cover border border-[#262F45]"
            />
            <span className="font-display font-extrabold italic text-white">
              ATHENAA
            </span>
            <span className="text-slate-500">·</span>
            <span className="font-mono text-purple-400">athenaa.my.id</span>
            <span className="text-slate-500">·</span>
            <span>Your Code, Powered by Athenaa.</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('katalog-paket')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              List Paket
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('pilih-software')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Software
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('kenapa-kami')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Kenapa Kami?
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('faq')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              FAQ
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('kontak')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Kontak
            </button>
            <span>© {new Date().getFullYear()} Athenaa Hosting.</span>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <AuthModal
        isOpen={authModalOpen}
        initialMode={authModalMode}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />

      <CheckoutDeployModal
        isOpen={checkoutModalOpen}
        onClose={() => setCheckoutModalOpen(false)}
        userEmail={currentUser?.email}
        selectedEngine={selectedEngine}
        onChangeEngine={setSelectedEngine}
        selectedPlan={selectedPlan}
        onChangePlan={setSelectedPlan}
        onDeploySuccess={handleDeploySuccess}
      />

      <PanelLoginModal
        isOpen={panelModalOpen}
        onClose={() => setPanelModalOpen(false)}
        currentUser={currentUser}
        containers={deployedContainers}
        onToggleStatus={handleToggleContainerStatus}
        onUpdateContainerConfig={handleUpdateContainerConfig}
        onCreateNewContainer={() => {
          setSelectedPlan(PRICING_TIERS[0]);
          setCheckoutModalOpen(true);
        }}
      />
    </div>
  );
}
