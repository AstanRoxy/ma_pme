import React, { useState } from 'react';

const ADVISOR_CARDS = [
  {
    type: 'opportunity',
    icon: '🟢',
    label: 'Opportunité',
    color: 'emerald',
    bgClass: 'bg-emerald-950/40 border-emerald-500/30',
    labelClass: 'text-emerald-400 bg-emerald-950/60 border-emerald-500/20',
    items: [
      {
        title: "L'Huile de Palme se vend 3× plus vite que la moyenne",
        detail: "Augmentez votre stock avant vendredi pour ne pas rater la demande du weekend.",
        action: "Commander maintenant",
        metric: "+287%",
        metricLabel: "vs moyenne"
      },
      {
        title: "Le Sac de Riz génère 42% de votre CA mensuel",
        detail: "Ce produit est votre pilier. Priorité absolue : ne jamais être en rupture.",
        action: "Voir le stock",
        metric: "42%",
        metricLabel: "du CA total"
      }
    ]
  },
  {
    type: 'alert',
    icon: '⚠️',
    label: 'Alerte',
    color: 'red',
    bgClass: 'bg-red-950/30 border-red-500/20',
    labelClass: 'text-red-400 bg-red-950/60 border-red-500/20',
    items: [
      {
        title: "Vos ventes diminuent depuis 7 jours en début de semaine",
        detail: "Lundi et mardi sont vos journées les plus faibles (-23%). Agissez maintenant.",
        action: "Lancer une promo",
        metric: "-23%",
        metricLabel: "lundi-mardi"
      },
      {
        title: "Ibrahim Maïga n'a rien acheté depuis 18 jours",
        detail: "Votre client à 24 000 FCFA d'encours est absent. Relancez-le avant qu'il parte chez un concurrent.",
        action: "Relancer WhatsApp",
        metric: "18j",
        metricLabel: "sans achat"
      }
    ]
  },
  {
    type: 'forecast',
    icon: '📈',
    label: 'Prévision',
    color: 'blue',
    bgClass: 'bg-blue-950/30 border-blue-500/20',
    labelClass: 'text-blue-400 bg-blue-950/60 border-blue-500/20',
    items: [
      {
        title: "Pics de ventes prévus jeudi et vendredi",
        detail: "Les données historiques montrent +31% de transactions en fin de semaine. Préparez vos stocks.",
        action: "Voir prévisions",
        metric: "+31%",
        metricLabel: "jeudi-vendredi"
      },
      {
        title: "Réapprovisionnement recommandé mercredi matin",
        detail: "Pour éviter toute rupture en fin de semaine, commandez vos 3 produits critiques mercredi.",
        action: "Planifier",
        metric: "Mer.",
        metricLabel: "deadline"
      }
    ]
  },
  {
    type: 'profitability',
    icon: '💰',
    label: 'Rentabilité',
    color: 'amber',
    bgClass: 'bg-amber-950/30 border-amber-500/20',
    labelClass: 'text-amber-400 bg-amber-950/60 border-amber-500/20',
    items: [
      {
        title: "Marge globale en hausse de +22% ce mois-ci",
        detail: "L'optimisation des commandes et la réduction des pertes ont amélioré votre rentabilité.",
        action: "Voir analyse",
        metric: "+22%",
        metricLabel: "marge globale"
      },
      {
        title: "Sucre en Poudre : marge la plus faible (8%)",
        detail: "Ce produit attire les clients mais n'est pas rentable seul. Combinez-le avec d'autres articles.",
        action: "Créer bundle",
        metric: "8%",
        metricLabel: "marge nette"
      }
    ]
  },
  {
    type: 'priority',
    icon: '🎯',
    label: 'Priorité',
    color: 'purple',
    bgClass: 'bg-purple-950/30 border-purple-500/20',
    labelClass: 'text-purple-400 bg-purple-950/60 border-purple-500/20',
    items: [
      {
        title: "Action #1 : Promotion WhatsApp avant 18h aujourd'hui",
        detail: "Le meilleur moment pour envoyer une promotion WhatsApp est entre 12h et 14h ou entre 17h et 19h.",
        action: "Créer promotion",
        metric: "🔥 Urgent",
        metricLabel: ""
      },
      {
        title: "Action #2 : Commander l'Huile de Palme (stock critique)",
        detail: "Il reste seulement 3 bouteilles. À ce rythme, rupture de stock dans 2 jours.",
        action: "Commander",
        metric: "2j",
        metricLabel: "avant rupture"
      }
    ]
  }
];

export default function BusinessAdvisor({ products, clients, setCurrentSection }) {
  const [activeType, setActiveType] = useState('opportunity');
  const [expandedCard, setExpandedCard] = useState(null);

  const activeGroup = ADVISOR_CARDS.find(g => g.type === activeType);

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">🤖</span>
            <h2 className="text-xl font-black text-white">IA Business Advisor</h2>
          </div>
          <p className="text-xs text-slate-400">Votre conseiller IA analyse votre business en permanence et identifie les opportunités clés.</p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-950/40 border border-emerald-500/20 px-4 py-2 rounded-xl">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-[11px] text-emerald-400 font-bold">Analyse en cours...</span>
        </div>
      </div>

      {/* ONGLETS DE CATÉGORIES */}
      <div className="flex gap-2 flex-wrap">
        {ADVISOR_CARDS.map(g => (
          <button
            key={g.type}
            onClick={() => setActiveType(g.type)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
              activeType === g.type
                ? `${g.bgClass} ${g.labelClass}`
                : 'bg-slate-900/60 border-slate-700/50 text-slate-400 hover:text-slate-200 hover:border-slate-600'
            }`}
          >
            <span>{g.icon}</span>
            {g.label}
          </button>
        ))}
      </div>

      {/* CARTES D'INSIGHTS */}
      {activeGroup && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeGroup.items.map((item, idx) => (
            <div
              key={idx}
              onClick={() => setExpandedCard(expandedCard === idx ? null : idx)}
              className={`relative rounded-2xl border p-5 cursor-pointer transition-all hover:scale-[1.01] ${activeGroup.bgClass}`}
            >
              {/* Métrique */}
              <div className="flex items-start justify-between mb-3">
                <div className={`px-3 py-1.5 rounded-lg border text-xs font-black ${activeGroup.labelClass}`}>
                  {activeGroup.icon} {activeGroup.label}
                </div>
                <div className="text-right">
                  <p className={`text-2xl font-black ${activeGroup.labelClass.split(' ')[0]}`}>{item.metric}</p>
                  {item.metricLabel && <p className="text-[10px] text-slate-500">{item.metricLabel}</p>}
                </div>
              </div>

              <h3 className="text-sm font-black text-white mb-2 leading-snug">{item.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">{item.detail}</p>

              <button
                onClick={(e) => { e.stopPropagation(); if (item.action === 'Créer promotion' || item.action === 'Lancer une promo') setCurrentSection('marketing'); }}
                className={`text-[11px] font-bold px-4 py-2 rounded-xl transition-all border ${activeGroup.labelClass} hover:opacity-90`}
              >
                → {item.action}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* RÉSUMÉ GLOBAL */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Opportunités', count: 2, color: 'emerald', icon: '🟢' },
          { label: 'Alertes', count: 2, color: 'red', icon: '⚠️' },
          { label: 'Prévisions', count: 2, color: 'blue', icon: '📈' },
          { label: 'Priorités', count: 2, color: 'purple', icon: '🎯' },
        ].map(({ label, count, color, icon }) => (
          <div key={label} className={`bg-${color}-950/30 border border-${color}-500/20 rounded-xl p-3 text-center`}>
            <p className="text-2xl mb-1">{icon}</p>
            <p className={`text-xl font-black text-${color}-400`}>{count}</p>
            <p className="text-[10px] text-slate-400 font-medium">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
