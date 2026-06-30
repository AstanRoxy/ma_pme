import React, { useEffect, useState } from 'react';
import AnalyticsSection from './components/AnalyticsSection';
import UnifiedManagement from './components/UnifiedManagement';
import AiCopilot from './components/AiCopilot';
import DashboardStats from './components/DashboardStats';
import NetworkSupervisorModal from './components/NetworkSupervisorModal';
import CopilotGreeting from './components/CopilotGreeting';
import AiChat from './components/AiChat';
import BusinessAdvisor from './components/BusinessAdvisor';
import MarketingCenter from './components/MarketingCenter';
import AiAnalysis from './components/AiAnalysis';
import VoiceCommand from './components/VoiceCommand';
import NotificationPanel from './components/NotificationPanel';
import ClientProfile from './components/ClientProfile';
import HealthScore from './components/HealthScore';
import SalesForecasting from './components/SalesForecasting';
import SaleModule from './components/SaleModule';
import ComptabiliteSection from './components/ComptabiliteSection';
import RapportsSection from './components/RapportsSection';
import ParametresSection from './components/ParametresSection';
import { supabaseService } from './lib/supabaseClient';

const FALLBACK_PRODUCTS = [
  { id: 'p1', name: 'Huile de Palme (Bouteille 1L)', stock: 3, price_cfa: 1200, threshold: 5, category: 'Huiles' },
  { id: 'p2', name: 'Savon de Marseille (Lot de 4)', stock: 45, price_cfa: 2500, threshold: 10, category: 'Hygiène' },
  { id: 'p3', name: 'Sac de Riz (25kg)', stock: 12, price_cfa: 17500, threshold: 5, category: 'Céréales' },
  { id: 'p4', name: 'Sucre en Poudre (1kg)', stock: 2, price_cfa: 750, threshold: 5, category: 'Alimentaire' },
  { id: 'p5', name: 'Lait en Poudre (Boîte)', stock: 15, price_cfa: 3500, threshold: 4, category: 'Laitier' },
  { id: 'p6', name: 'Pâtes Alimentaires (Carton)', stock: 8, price_cfa: 6000, threshold: 3, category: 'Alimentaire' },
  { id: 'p7', name: 'Café soluble (Sachet)', stock: 20, price_cfa: 1500, threshold: 5, category: 'Boissons' },
  { id: 'p8', name: 'Farine de Blé (5kg)', stock: 1, price_cfa: 4000, threshold: 3, category: 'Céréales' },
  { id: 'p9', name: 'Thé Vert (Boîte)', stock: 14, price_cfa: 500, threshold: 2, category: 'Boissons' },
];

const FALLBACK_CLIENTS = [
  { id: 'c1', name: 'Oumou Coulibaly', phone: '+22370000000', total_debt: 15000, address: 'Bamako Coura' },
  { id: 'c2', name: 'Amadou Diallo', phone: '+22366554433', total_debt: 8500, address: 'Hippodrome' },
  { id: 'c3', name: 'Ibrahim Maïga', phone: '+22360112233', total_debt: 24000, address: 'Lafiabougou' },
  { id: 'c4', name: 'Fatoumata Traoré', phone: '+22375443322', total_debt: 0, address: 'Badalabougou' },
  { id: 'c5', name: 'Sekou Touré', phone: '+22369887766', total_debt: 0, address: 'Magnambougou' },
  { id: 'c6', name: 'Mariam Diarra', phone: '+22371223344', total_debt: 0, address: '' },
  { id: 'c7', name: 'Adama Sanogo', phone: '+22365443322', total_debt: 0, address: '' },
];

const NAV_ITEMS = [
  { id: 'home',          label: 'Accueil',        icon: '🏠' },
  { id: 'sale',          label: 'Ventes',          icon: '🛒' },
  { id: 'stock',         label: 'Stock & Clients', icon: '📦' },
  { id: 'comptabilite',  label: 'Comptabilité',    icon: '📊' },
  { id: 'advisor',       label: 'Conseiller IA',   icon: '🎯' },
  { id: 'marketing',     label: 'Marketing IA',    icon: '📢' },
  { id: 'forecast',      label: 'Prévisions IA',   icon: '📅' },
  { id: 'analytics',     label: 'Analyse',         icon: '📈' },
  { id: 'rapports',      label: 'Rapports',        icon: '📄' },
  { id: 'notifications', label: 'Notifications',   icon: '🔔' },
  { id: 'parametres',    label: 'Paramètres',      icon: '⚙️' },
];

const UNREAD_NOTIFS = 3;

function App() {
  const [currentSection, setCurrentSection] = useState('home');
  const [products, setProducts] = useState<any[]>([]);
  const [clients, setClients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isNetworkModalOpen, setIsNetworkModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [voiceCommandCount, setVoiceCommandCount] = useState(0);
  const [copilotQueryCount, setCopilotQueryCount] = useState(0);

  useEffect(() => {
    loadAllData();
  }, []);

  async function loadAllData() {
    setLoading(true);
    try {
      const [productsData, clientsData] = await Promise.all([
        supabaseService.getProducts(),
        supabaseService.getClients(),
      ]);
      setProducts(productsData && productsData.length > 0 ? productsData : FALLBACK_PRODUCTS);
      setClients(clientsData && clientsData.length > 0 ? clientsData : FALLBACK_CLIENTS);
    } catch {
      setProducts(FALLBACK_PRODUCTS);
      setClients(FALLBACK_CLIENTS);
    } finally {
      setLoading(false);
    }
  }

  function sendWhatsAppReminder(phone: string, name: string, debt: number) {
    const message = `Bonjour ${name}, votre compte FÈRÈ-SÔ présente un solde restant de ${debt} FCFA.`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  }

  const navigate = (section: string) => {
    setCurrentSection(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVoiceCommand = () => setVoiceCommandCount((count) => count + 1);
  const handleCopilotQuery = () => setCopilotQueryCount((count) => count + 1);

  const darkSections = new Set(['advisor', 'forecast', 'notifications']);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50/30 to-white font-sans antialiased text-slate-800 selection:bg-emerald-500 selection:text-white">

      {/* ===== NAVIGATION ===== */}
      <nav className="bg-white/90 backdrop-blur-xl border-b border-emerald-100 px-4 md:px-8 py-3 fixed top-0 w-full z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">

          <div className="flex items-center gap-2.5 cursor-pointer flex-shrink-0" onClick={() => navigate('home')}>
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-sm font-black text-slate-950 shadow-lg shadow-emerald-500/20">
              F
            </div>
            <div className="text-lg font-black tracking-tight">
              <span className="text-slate-800">FÈRÈ</span>
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">_SÔ</span>
            </div>
            <span className="hidden sm:inline bg-emerald-100 text-emerald-700 text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border border-emerald-200">
              Copilote IA v2
            </span>
          </div>

          {/* Desktop nav — scrollable */}
          <div className="hidden lg:flex items-center gap-0.5 overflow-x-auto max-w-[680px]">
            {NAV_ITEMS.map(item => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`relative flex-shrink-0 flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all ${
                  currentSection === item.id
                    ? 'bg-emerald-500 text-white border border-emerald-600'
                    : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50'
                }`}
              >
                <span className="text-sm">{item.icon}</span>
                <span className="hidden xl:inline">{item.label}</span>
                {item.id === 'notifications' && UNREAD_NOTIFS > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-black rounded-full flex items-center justify-center">
                    {UNREAD_NOTIFS}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('notifications')}
              className="relative lg:hidden w-9 h-9 flex items-center justify-center rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 transition-all"
            >
              🔔
              {UNREAD_NOTIFS > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-black rounded-full flex items-center justify-center">
                  {UNREAD_NOTIFS}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsNetworkModalOpen(true)}
              className="hidden sm:flex bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-black text-[11px] px-3 py-2 rounded-xl shadow-md transition-all"
            >
              🧠 IA
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700"
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white/98 border-b border-emerald-100 p-4 space-y-1 backdrop-blur-xl max-h-[80vh] overflow-y-auto">
            {NAV_ITEMS.map(item => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                  currentSection === item.id
                    ? 'bg-emerald-500 text-white border border-emerald-600'
                    : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50'
                }`}
              >
                <span className="text-base">{item.icon}</span>
                {item.label}
                {item.id === 'notifications' && UNREAD_NOTIFS > 0 && (
                  <span className="ml-auto bg-red-500 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full">
                    {UNREAD_NOTIFS}
                  </span>
                )}
              </button>
            ))}
            <button
              onClick={() => { setIsNetworkModalOpen(true); setMobileMenuOpen(false); }}
              className="w-full bg-emerald-500 text-white font-bold py-3 rounded-xl text-sm text-center mt-2"
            >
              🧠 Superviseur IA
            </button>
          </div>
        )}
      </nav>

      {/* ===== CONTENU PRINCIPAL ===== */}
      <div className={`pt-16 ${darkSections.has(currentSection) ? 'bg-gradient-to-br from-slate-900 to-slate-950 min-h-screen' : ''}`}>
        {loading ? (
          <div className="flex flex-col justify-center items-center py-32 gap-4">
            <div className="w-12 h-12 rounded-full border-2 border-emerald-400/20 border-t-emerald-400 animate-spin" />
            <p className="text-sm text-slate-400 font-medium">Initialisation du Copilote IA...</p>
          </div>
        ) : (
          <>
            {/* ACCUEIL */}
            {currentSection === 'home' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                <CopilotGreeting
                  products={products}
                  clients={clients}
                  setCurrentSection={navigate}
                  voiceCommandCount={voiceCommandCount}
                  copilotQueryCount={copilotQueryCount}
                />
                <DashboardStats products={products} clients={clients} />
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-1"><HealthScore /></div>
                  <div className="lg:col-span-2"><AiChat products={products} clients={clients} onCopilotQuery={handleCopilotQuery} onVoiceCommand={handleVoiceCommand} /></div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <VoiceCommand products={products} clients={clients} onVoiceCommand={handleVoiceCommand} />
                  <div className="bg-white border border-emerald-200 p-6 rounded-3xl shadow-sm">
                    <AiCopilot products={products} clients={clients} />
                  </div>
                </div>
              </div>
            )}

            {/* CONSEILLER IA */}
            {currentSection === 'advisor' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <BusinessAdvisor products={products} clients={clients} setCurrentSection={navigate} />
              </div>
            )}

            {/* MARKETING IA */}
            {currentSection === 'marketing' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <MarketingCenter products={products} />
              </div>
            )}

            {/* PRÉVISIONS IA */}
            {currentSection === 'forecast' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <SalesForecasting />
              </div>
            )}

            {/* VENTES (MODULE 2) */}
            {currentSection === 'sale' && (
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <SaleModule
                  products={products}
                  clients={clients}
                  onSaleRecorded={(sale: any) => {
                    setProducts((prev) => prev.map((product) =>
                      product.name === sale.productId
                        ? { ...product, stock: Math.max(0, (product.stock || 0) - sale.quantity) }
                        : product
                    ));
                    console.info('Vente enregistrée:', sale);
                  }}
                  onVoiceCommand={handleVoiceCommand}
                />
              </div>
            )}

            {/* STOCK & CLIENTS (MODULE 3 + 4) */}
            {currentSection === 'stock' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                <ClientProfile clients={clients} setClients={setClients} setCurrentSection={navigate} />
                <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
                <div>
                  <h2 className="text-lg font-black text-slate-800 flex items-center gap-2 mb-5">
                    📦 Gestion du Stock & des Dettes
                  </h2>
                  <div className="bg-gradient-to-b from-white to-slate-50 rounded-3xl p-1 shadow-2xl border border-slate-200/60">
                    <UnifiedManagement
                      products={products}
                      clients={clients}
                      sendWhatsAppReminder={sendWhatsAppReminder}
                      onProductsChange={(newProducts: any[]) => setProducts(newProducts)}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* COMPTABILITÉ (MODULE 5) */}
            {currentSection === 'comptabilite' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <ComptabiliteSection products={products} />
              </div>
            )}

            {/* VENTES & ANALYSE (MODULE 7 + partiel) */}
            {currentSection === 'analytics' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                <AiAnalysis products={products} />
                <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
                <div className="bg-gradient-to-b from-white to-slate-50 rounded-3xl p-6 shadow-2xl border border-slate-200/60 text-slate-900">
                  <h2 className="text-lg font-black text-slate-900 flex items-center gap-2 border-b pb-4 mb-6">
                    📊 Performance Commerciale
                  </h2>
                  <AnalyticsSection products={products} clients={clients} />
                </div>
              </div>
            )}

            {/* RAPPORTS (MODULE 11) */}
            {currentSection === 'rapports' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <RapportsSection products={products} clients={clients} />
              </div>
            )}

            {/* NOTIFICATIONS (MODULE 10) */}
            {currentSection === 'notifications' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <NotificationPanel setCurrentSection={navigate} />
              </div>
            )}

            {/* PARAMÈTRES (MODULE 12) */}
            {currentSection === 'parametres' && (
              <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <ParametresSection />
              </div>
            )}
          </>
        )}
      </div>

      <NetworkSupervisorModal isOpen={isNetworkModalOpen} onClose={() => setIsNetworkModalOpen(false)} />

      <button
        onClick={() => navigate('home')}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full shadow-[0_0_30px_rgba(16,185,129,0.4)] flex items-center justify-center text-2xl hover:scale-110 transition-all duration-300 lg:hidden"
        title="Retour Accueil"
      >
        🧠
      </button>
    </div>
  );
}

export default App;
