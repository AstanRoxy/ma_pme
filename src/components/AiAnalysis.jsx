import React, { useState, useEffect } from 'react';

const FORECAST_DATA = {
  products: [
    { name: 'Sac de Riz (25kg)', icon: '🌾', weekSales: 28, trend: '+12%', color: 'emerald', risk: 'low' },
    { name: 'Huile de Palme', icon: '🛢️', weekSales: 15, trend: '+31%', color: 'blue', risk: 'high' },
    { name: 'Sucre en Poudre', icon: '🍬', weekSales: 9, trend: '-5%', color: 'amber', risk: 'medium' },
    { name: 'Savon de Marseille', icon: '🧼', weekSales: 12, trend: '+8%', color: 'purple', risk: 'low' },
    { name: 'Lait en Poudre', icon: '🥛', weekSales: 7, trend: '+3%', color: 'slate', risk: 'medium' },
    { name: 'Café Soluble', icon: '☕', weekSales: 11, trend: '+15%', color: 'orange', risk: 'low' },
  ],
  recommendation: 'Réapprovisionnement recommandé mercredi matin pour éviter toute rupture en fin de semaine.',
  deadline: 'Mercredi',
};

const ANALYSIS_INSIGHTS = [
  {
    category: 'Hausse des Ventes',
    icon: '📈',
    color: 'emerald',
    insight: 'Vos ventes ont augmenté de +18% cette semaine grâce à une forte demande en Huile de Palme et Sac de Riz.',
    reason: 'L\'approche du weekend et les températures élevées augmentent la consommation d\'huile de cuisson.',
    products: ['Huile de Palme (+31%)', 'Sac de Riz (+12%)', 'Café Soluble (+15%)'],
  },
  {
    category: 'Produits Populaires',
    icon: '⭐',
    color: 'amber',
    insight: 'L\'Huile de Palme connaît une hausse exceptionnelle. Sa vitesse de rotation est 3× supérieure à la moyenne.',
    reason: 'Combinaison de la saison culinaire et d\'une rupture chez 2 concurrents proches identifiée par l\'IA.',
    products: ['Huile de Palme', 'Sac de Riz', 'Café Soluble'],
  },
  {
    category: 'Clients à Relancer',
    icon: '👥',
    color: 'blue',
    insight: '3 clients à forte valeur n\'ont pas acheté depuis plus de 15 jours. Probabilité de départ : 34%.',
    reason: 'Ibrahim Maïga (18 jours), Amadou Diallo (15 jours), Oumou Coulibaly (12 jours sans achat récent).',
    products: ['Ibrahim Maïga — 89% retour si relancé', 'Amadou Diallo — 76% retour', 'Oumou Coulibaly — 68% retour'],
  },
  {
    category: 'Risques de Rupture',
    icon: '⚠️',
    color: 'red',
    insight: '2 produits seront en rupture dans les 48 prochaines heures si aucune action n\'est prise.',
    reason: 'Huile de Palme (3 unités restantes, vente de 1.5/jour) et Sucre en Poudre (2 unités restantes).',
    products: ['Huile de Palme — Rupture dans 2 jours', 'Sucre en Poudre — Rupture dans 1 jour', 'Farine de Blé — Faible'],
  },
];

export default function AiAnalysis({ products }) {
  const [activeInsight, setActiveInsight] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    setAnimKey(k => k + 1);
  }, [activeInsight]);

  const maxWeekSales = Math.max(...FORECAST_DATA.products.map(p => p.weekSales));

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl">📊</span>
          <h2 className="text-xl font-black text-white">Analyse IA Avancée</h2>
        </div>
        <p className="text-xs text-slate-400">L'IA analyse vos données en permanence pour vous donner des insights actionnables.</p>
      </div>

      {/* INSIGHTS IA */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sélecteur d'insights */}
        <div className="space-y-2">
          {ANALYSIS_INSIGHTS.map((insight, idx) => (
            <button
              key={idx}
              onClick={() => setActiveInsight(idx)}
              className={`w-full text-left p-4 rounded-2xl border transition-all ${
                activeInsight === idx
                  ? `bg-${insight.color}-950/50 border-${insight.color}-500/40`
                  : 'bg-slate-900/40 border-slate-700/40 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-base">{insight.icon}</span>
                <span className={`text-xs font-black ${activeInsight === idx ? `text-${insight.color}-300` : 'text-slate-300'}`}>
                  {insight.category}
                </span>
              </div>
              <p className="text-[10px] text-slate-500 leading-relaxed line-clamp-2">{insight.insight}</p>
            </button>
          ))}
        </div>

        {/* Détail de l'insight */}
        <div className="lg:col-span-2">
          {(() => {
            const ins = ANALYSIS_INSIGHTS[activeInsight];
            return (
              <div
                key={animKey}
                className={`h-full bg-${ins.color}-950/30 border border-${ins.color}-500/20 rounded-2xl p-6 space-y-5`}
                style={{ animation: 'fadeIn 0.3s ease-in-out' }}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-${ins.color}-500/20 border border-${ins.color}-500/30 flex items-center justify-center text-xl flex-shrink-0`}>
                    {ins.icon}
                  </div>
                  <div>
                    <h3 className={`text-sm font-black text-${ins.color}-300 mb-1`}>{ins.category}</h3>
                    <p className="text-xs text-slate-200 leading-relaxed">{ins.insight}</p>
                  </div>
                </div>

                <div className="bg-slate-900/60 border border-slate-700/50 rounded-xl p-4">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2">📝 Analyse IA :</p>
                  <p className="text-xs text-slate-300 leading-relaxed">{ins.reason}</p>
                </div>

                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-3">Données IA :</p>
                  <div className="space-y-2">
                    {ins.products.map((p, i) => (
                      <div
                        key={i}
                        className={`flex items-center gap-3 bg-${ins.color}-950/40 border border-${ins.color}-500/20 rounded-xl px-4 py-2.5`}
                        style={{ animationDelay: `${i * 100}ms` }}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full bg-${ins.color}-400 flex-shrink-0`} />
                        <span className={`text-xs text-${ins.color}-200 font-medium`}>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>

      {/* PRÉVISIONS DE VENTES */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-black text-white flex items-center gap-2">📅 Prévisions de la Semaine</h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Estimations IA basées sur l'historique et les tendances actuelles</p>
          </div>
          <div className="bg-blue-950/40 border border-blue-500/20 px-3 py-1.5 rounded-xl">
            <p className="text-[10px] text-blue-400 font-bold">🤖 Forecast IA</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {FORECAST_DATA.products.map((p, idx) => (
            <div
              key={idx}
              className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-4 space-y-3 hover:border-slate-600 transition-all hover:scale-[1.01]"
            >
              <div className="flex items-center justify-between">
                <span className="text-xl">{p.icon}</span>
                <span className={`text-[10px] font-black px-2 py-0.5 rounded-lg ${
                  p.trend.startsWith('+') ? 'bg-emerald-950/60 text-emerald-400' : 'bg-red-950/60 text-red-400'
                }`}>
                  {p.trend}
                </span>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-medium leading-tight">{p.name.split('(')[0].trim()}</p>
                <p className="text-2xl font-black text-white">{p.weekSales}</p>
                <p className="text-[10px] text-slate-500">ventes estimées</p>
              </div>
              {/* Mini barre de progression */}
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${p.trend.startsWith('+') ? 'from-emerald-600 to-emerald-400' : 'from-red-600 to-red-400'} rounded-full transition-all duration-1000`}
                  style={{ width: `${(p.weekSales / maxWeekSales) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Recommandation */}
        <div className="mt-4 bg-blue-950/40 border border-blue-500/20 rounded-2xl p-5 flex items-start gap-4">
          <span className="text-2xl flex-shrink-0">📦</span>
          <div>
            <p className="text-xs font-black text-blue-300 mb-1">Recommandation IA de Réapprovisionnement</p>
            <p className="text-xs text-slate-300">{FORECAST_DATA.recommendation}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-[10px] bg-blue-950/60 text-blue-400 font-bold px-3 py-1 rounded-lg border border-blue-500/20">
                📅 Deadline : {FORECAST_DATA.deadline}
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
}
