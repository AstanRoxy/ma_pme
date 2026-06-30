import React, { useState, useEffect } from 'react';

const tips = [
  "💡 Lancez une promotion WhatsApp sur l'Huile de Palme aujourd'hui — c'est votre produit le plus demandé ce mois-ci.",
  "💡 Vos ventes sont plus fortes le jeudi et vendredi. Anticipez le réapprovisionnement mercredi.",
  "💡 Ibrahim Maïga n'a pas acheté depuis 18 jours. Envoyez-lui une offre personnalisée.",
  "💡 Le Sac de Riz représente 42% de votre chiffre d'affaires. Priorité : ne jamais être en rupture.",
  "💡 Fidéliser un client existant coûte 5x moins cher qu'en acquérir un nouveau. Relancez vos anciens clients.",
  "💡 Votre meilleur jour de vente est le jeudi. Préparez une promotion spéciale pour demain.",
  "💡 Les clients qui achètent du riz achètent aussi de l'huile dans 72% des cas. Créez un bundle.",
  "💡 Votre marge globale a augmenté de +22% ce mois grâce à une meilleure gestion des stocks.",
];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Bonjour';
  if (h < 18) return 'Bon après-midi';
  return 'Bonsoir';
}

export default function CopilotGreeting({ products, clients, setCurrentSection, voiceCommandCount, copilotQueryCount }) {
  const [tipIndex, setTipIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [objectiveProgress] = useState(7); // sur 12 sacs vendus

  const lowStock = products.filter(p => p.stock <= p.threshold);
  const bestProduct = products.reduce((best, p) => (p.price_cfa > (best?.price_cfa || 0) ? p : best), null);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setTipIndex(i => (i + 1) % tips.length);
        setVisible(true);
      }, 400);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-5">
      {/* CARTE DE SALUTATION PRINCIPALE */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white via-emerald-50 to-teal-50 border border-emerald-200 p-6 md:p-8 shadow-lg">
        {/* Halos décoratifs */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* SALUTATION */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-xl">
                🧠
              </div>
              <div>
                <p className="text-xs text-emerald-600 font-semibold uppercase tracking-widest">Copilote IA • Actif</p>
                <h2 className="text-xl font-black text-slate-800">
                  {getGreeting()}, <span className="text-emerald-600">Astan</span> 👋
                </h2>
              </div>
            </div>

            {/* INSIGHTS DU JOUR */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-start gap-3 bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5">
                <span className="text-lg mt-0.5">📈</span>
                <div>
                  <p className="text-xs font-bold text-emerald-600">Ventes aujourd'hui</p>
                  <p className="text-sm font-black text-slate-800">79 000 FCFA</p>
                  <p className="text-[11px] text-emerald-600 font-medium">↑ +18% vs hier</p>
                </div>
              </div>

              {lowStock.length > 0 && (
                <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-2xl p-3.5">
                  <span className="text-lg mt-0.5">⚠️</span>
                  <div>
                    <p className="text-xs font-bold text-red-600">Alerte Stock</p>
                    <p className="text-sm font-black text-slate-800">{lowStock.length} produit{lowStock.length > 1 ? 's' : ''} critique{lowStock.length > 1 ? 's' : ''}</p>
                    <p className="text-[11px] text-red-600 font-medium">{lowStock[0]?.name?.split(' ')[0]} en rupture proche</p>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-2xl p-3.5">
                <span className="text-lg mt-0.5">⭐</span>
                <div>
                  <p className="text-xs font-bold text-amber-600">Produit Star</p>
                  <p className="text-sm font-black text-slate-800">{bestProduct?.name?.split(' ')[0] || 'Riz'}</p>
                  <p className="text-[11px] text-amber-600 font-medium">Le plus rentable du mois</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-blue-50 border border-blue-200 rounded-2xl p-3.5">
                <span className="text-lg mt-0.5">👥</span>
                <div>
                  <p className="text-xs font-bold text-blue-600">Clients Actifs</p>
                  <p className="text-sm font-black text-slate-800">{clients.length} comptes</p>
                  <p className="text-[11px] text-blue-600 font-medium">{clients.filter(c => c.total_debt > 0).length} avec créances</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-center">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Commandes vocales IA</p>
                <p className="text-2xl font-black text-emerald-700 mt-2">{voiceCommandCount}</p>
                <p className="text-[10px] text-slate-500 mt-1">activées depuis l'ouverture</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-center">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Interactions Copilot IA</p>
                <p className="text-2xl font-black text-emerald-700 mt-2">{copilotQueryCount}</p>
                <p className="text-[10px] text-slate-500 mt-1">questions traitées avec la base</p>
              </div>
            </div>
          </div>

          {/* PANNEAU DROIT : OBJECTIF + CONSEIL */}
          <div className="space-y-4">
            {/* OBJECTIF DU JOUR */}
            <div className="bg-white border border-emerald-200 rounded-2xl p-4 space-y-3 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="text-base">🎯</span>
                <p className="text-xs font-black text-slate-800 uppercase tracking-wider">Objectif du Jour</p>
              </div>
              <p className="text-xs text-slate-600">Vendre encore <span className="font-black text-emerald-600">12 sacs de riz</span></p>

              {/* Barre de progression */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>{objectiveProgress} vendus</span>
                  <span>objectif: 12</span>
                </div>
                <div className="w-full h-2 bg-emerald-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-1000"
                    style={{ width: `${(objectiveProgress / 12) * 100}%` }}
                  />
                </div>
                <p className="text-[10px] text-emerald-600 font-bold">{Math.round((objectiveProgress / 12) * 100)}% accompli</p>
              </div>
            </div>

            {/* CONSEIL IA ROTATIF */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-4 min-h-[80px] flex items-start">
              <p
                className="text-xs text-emerald-800 leading-relaxed font-medium transition-all duration-400"
                style={{ opacity: visible ? 1 : 0 }}
              >
                {tips[tipIndex]}
              </p>
            </div>

            {/* ACTIONS RAPIDES */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setCurrentSection('advisor')}
                className="bg-emerald-500 hover:bg-emerald-600 border border-emerald-600 text-white text-[11px] font-bold py-2.5 px-3 rounded-xl transition-all hover:scale-[1.02] text-center"
              >
                🎯 Conseiller IA
              </button>
              <button
                onClick={() => setCurrentSection('marketing')}
                className="bg-blue-500 hover:bg-blue-600 border border-blue-600 text-white text-[11px] font-bold py-2.5 px-3 rounded-xl transition-all hover:scale-[1.02] text-center"
              >
                📢 Marketing IA
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
