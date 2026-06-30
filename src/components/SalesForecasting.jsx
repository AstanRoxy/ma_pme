import React, { useState, useEffect } from 'react';

const FORECAST_DATA = {
  week: 'Cette semaine',
  products: [
    { name: 'Huile de Palme', icon: '🛢️', forecast: 28, trend: '+12%', confidence: 89, color: 'emerald' },
    { name: 'Sac de Riz (25kg)', icon: '🌾', forecast: 15, trend: '+8%', confidence: 92, color: 'blue' },
    { name: 'Sucre en Poudre', icon: '🍬', forecast: 9, trend: '-5%', confidence: 78, color: 'amber' },
    { name: 'Savon de Marseille', icon: '🧼', forecast: 12, trend: '+15%', confidence: 85, color: 'purple' },
    { name: 'Lait en Poudre', icon: '🥛', forecast: 7, trend: '+3%', confidence: 81, color: 'slate' },
    { name: 'Café Soluble', icon: '☕', forecast: 11, trend: '+18%', confidence: 87, color: 'orange' },
  ],
  totalForecast: 82,
  totalRevenue: 245000,
  recommendation: 'Réapprovisionnement recommandé mercredi matin',
  deadline: 'Mercredi',
  reason: 'Pour éviter toute rupture en fin de semaine',
};

function AnimatedNumber({ target, suffix = '', duration = 1500 }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration]);

  return <span>{current.toLocaleString('fr-FR')}{suffix}</span>;
}

function ForecastCard({ product, index }) {
  const [anim, setAnim] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setAnim(100), 100 + index * 100);
    return () => clearTimeout(t);
  }, [index]);

  const trendUp = product.trend.startsWith('+');
  const trendColor = trendUp ? 'emerald' : 'red';

  return (
    <div
      className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-4 space-y-3 hover:border-slate-600 transition-all hover:scale-[1.02]"
      style={{ animation: `fadeIn 0.5s ease-out ${index * 100}ms both` }}
    >
      <div className="flex items-center justify-between">
        <span className="text-2xl">{product.icon}</span>
        <span className={`text-[11px] font-black px-2 py-0.5 rounded-lg ${
          trendUp ? 'bg-emerald-950/60 text-emerald-400' : 'bg-red-950/60 text-red-400'
        }`}>
          {product.trend}
        </span>
      </div>
      <div>
        <p className="text-[11px] text-slate-400 font-medium leading-tight">{product.name}</p>
        <p className="text-3xl font-black text-white">
          <AnimatedNumber target={product.forecast} />
        </p>
        <p className="text-[10px] text-slate-500">ventes estimées</p>
      </div>
      <div className="space-y-1.5">
        <div className="flex justify-between text-[10px] text-slate-400">
          <span>Confiance IA</span>
          <span className="text-emerald-400 font-bold">{product.confidence}%</span>
        </div>
        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full transition-all duration-1000"
            style={{ width: `${anim}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default function SalesForecasting() {
  const maxForecast = Math.max(...FORECAST_DATA.products.map(p => p.forecast));

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">📅</span>
            <h2 className="text-xl font-black text-white">Prévisions de Ventes IA</h2>
          </div>
          <p className="text-xs text-slate-400">L'IA prédit vos ventes de la semaine basées sur l'historique et les tendances.</p>
        </div>
        <div className="flex items-center gap-2 bg-blue-950/40 border border-blue-500/20 px-4 py-2 rounded-xl">
          <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
          <span className="text-[11px] text-blue-400 font-bold">{FORECAST_DATA.week}</span>
        </div>
      </div>

      {/* RÉSUMÉ GLOBAL */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-emerald-950/40 to-teal-950/30 border border-emerald-500/20 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📊</span>
            <div>
              <p className="text-[11px] text-emerald-400/70 font-semibold uppercase tracking-wider">Total Ventes Prévues</p>
              <p className="text-3xl font-black text-white">
                <AnimatedNumber target={FORECAST_DATA.totalForecast} />
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <span className="text-emerald-400">↑ +18%</span>
            <span>vs semaine dernière</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-950/40 to-indigo-950/30 border border-blue-500/20 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl">💰</span>
            <div>
              <p className="text-[11px] text-blue-400/70 font-semibold uppercase tracking-wider">Chiffre d'Affaires Estimé</p>
              <p className="text-3xl font-black text-white">
                <AnimatedNumber target={FORECAST_DATA.totalRevenue} suffix=" FCFA" />
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <span className="text-blue-400">↑ +22%</span>
            <span>vs semaine dernière</span>
          </div>
        </div>
      </div>

      {/* CARTES DE PRÉVISIONS PAR PRODUIT */}
      <div>
        <h3 className="text-sm font-black text-white mb-4 flex items-center gap-2">
          📦 Prévisions par Produit
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {FORECAST_DATA.products.map((product, index) => (
            <ForecastCard key={index} product={product} index={index} />
          ))}
        </div>
      </div>

      {/* RECOMMANDATION DE RÉAPPROVISIONNEMENT */}
      <div className="bg-gradient-to-r from-blue-950/40 to-indigo-950/30 border border-blue-500/20 rounded-2xl p-6 space-y-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-2xl flex-shrink-0">
            📦
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-black text-blue-300 mb-2">Recommandation IA de Réapprovisionnement</h4>
            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              {FORECAST_DATA.recommendation} — {FORECAST_DATA.reason}.
            </p>
            <div className="flex items-center gap-3">
              <span className="text-[11px] bg-blue-950/60 text-blue-400 font-bold px-4 py-1.5 rounded-lg border border-blue-500/20">
                📅 Deadline : {FORECAST_DATA.deadline}
              </span>
              <span className="text-[11px] text-slate-400">
                Budget estimé : <span className="text-white font-bold">45 000 FCFA</span>
              </span>
            </div>
          </div>
        </div>

        {/* Produits critiques */}
        <div className="bg-slate-900/60 border border-slate-700/50 rounded-xl p-4">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-3">Produits à commander en priorité :</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {[
              { name: 'Huile de Palme', reason: 'Rupture dans 2 jours', urgency: 'high' },
              { name: 'Sucre en Poudre', reason: 'Rupture dans 1 jour', urgency: 'critical' },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg ${
                  item.urgency === 'critical' ? 'bg-red-950/30 border border-red-500/20' : 'bg-amber-950/30 border border-amber-500/20'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${item.urgency === 'critical' ? 'bg-red-500' : 'bg-amber-500'} animate-pulse`} />
                <span className="text-xs text-white font-medium">{item.name}</span>
                <span className="text-[10px] text-slate-400 ml-auto">{item.reason}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
