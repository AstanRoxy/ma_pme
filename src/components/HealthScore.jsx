import React, { useEffect, useState } from 'react';

const SCORE_COMPONENTS = [
  { label: 'Stocks', score: 72, icon: '📦', color: '#10b981', desc: '2 produits en rupture proche sur 9' },
  { label: 'Clients', score: 88, icon: '👥', color: '#3b82f6', desc: '7 clients actifs, bonne rétention' },
  { label: 'Communication', score: 65, icon: '📢', color: '#f59e0b', desc: 'Peu de campagnes marketing lancées' },
  { label: 'Rentabilité', score: 91, icon: '💰', color: '#a855f7', desc: 'Marge en hausse de +22% ce mois' },
  { label: 'Croissance', score: 84, icon: '📈', color: '#06b6d4', desc: 'Ventes en progression constante' },
];

const GLOBAL_SCORE = Math.round(SCORE_COMPONENTS.reduce((s, c) => s + c.score, 0) / SCORE_COMPONENTS.length);

function CircularGauge({ score, size = 160 }) {
  const [animScore, setAnimScore] = useState(0);
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animScore / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => {
      let current = 0;
      const interval = setInterval(() => {
        current += 1.5;
        if (current >= score) { current = score; clearInterval(interval); }
        setAnimScore(Math.round(current));
      }, 16);
      return () => clearInterval(interval);
    }, 400);
    return () => clearTimeout(timer);
  }, [score]);

  const color = score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444';

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Fond */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#1e293b"
          strokeWidth="12"
        />
        {/* Progression */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{ transition: 'stroke-dashoffset 0.05s linear', filter: `drop-shadow(0 0 8px ${color}60)` }}
        />
      </svg>
      <div className="absolute text-center">
        <p className="text-4xl font-black text-white leading-none">{animScore}</p>
        <p className="text-xs text-slate-400 font-bold">/100</p>
      </div>
    </div>
  );
}

function MiniBar({ score, color }) {
  const [anim, setAnim] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setAnim(score), 600);
    return () => clearTimeout(t);
  }, [score]);

  return (
    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-1000 ease-out"
        style={{ width: `${anim}%`, backgroundColor: color, boxShadow: `0 0 8px ${color}60` }}
      />
    </div>
  );
}

export default function HealthScore() {
  return (
    <div className="bg-gradient-to-br from-white via-emerald-50 to-teal-50 border border-emerald-200 rounded-3xl p-6 space-y-6 shadow-sm">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-black text-slate-800 flex items-center gap-2">
            ❤️ Score Santé de l'Entreprise
          </h3>
          <p className="text-[11px] text-slate-500 mt-0.5">Évaluation IA de votre performance globale</p>
        </div>
        <div className="text-right">
          <span className={`text-[11px] font-black px-3 py-1.5 rounded-xl border ${
            GLOBAL_SCORE >= 80
              ? 'bg-emerald-100 text-emerald-700 border-emerald-300'
              : 'bg-amber-100 text-amber-700 border-amber-300'
          }`}>
            {GLOBAL_SCORE >= 80 ? '✅ Bonne Santé' : '⚠️ À améliorer'}
          </span>
        </div>
      </div>

      {/* JAUGE CENTRALE */}
      <div className="flex flex-col items-center gap-4 py-4">
        <CircularGauge score={GLOBAL_SCORE} size={160} />
        <div className="text-center">
          <p className="text-sm font-bold text-slate-700">
            {GLOBAL_SCORE >= 85 ? '🌟 Excellente performance !' : GLOBAL_SCORE >= 70 ? '👍 Bonne performance' : '⚠️ Performance à améliorer'}
          </p>
          <p className="text-[11px] text-slate-500 mt-1 max-w-xs text-center">
            Votre entreprise est en bonne santé. Le principal levier d'amélioration est votre communication marketing.
          </p>
        </div>
      </div>

      {/* SOUS-SCORES */}
      <div className="space-y-3">
        {SCORE_COMPONENTS.map((comp) => (
          <div key={comp.label} className="space-y-1.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm">{comp.icon}</span>
                <span className="text-xs font-bold text-slate-700">{comp.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-slate-500">{comp.desc}</span>
                <span className="text-xs font-black text-slate-800">{comp.score}</span>
              </div>
            </div>
            <MiniBar score={comp.score} color={comp.color} />
          </div>
        ))}
      </div>

      {/* EXPLICATION IA */}
      <div className="bg-white border border-emerald-200 rounded-xl p-4 space-y-2">
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-wider">🧠 Analyse IA :</p>
        <ul className="space-y-1.5">
          <li className="text-[11px] text-slate-700 flex items-start gap-2">
            <span className="text-emerald-600 mt-0.5 flex-shrink-0">↑</span>
            Votre rentabilité (91/100) est excellente grâce à une gestion rigoureuse des stocks.
          </li>
          <li className="text-[11px] text-slate-700 flex items-start gap-2">
            <span className="text-amber-600 mt-0.5 flex-shrink-0">!</span>
            Communication (65/100) : Lancez 2-3 campagnes WhatsApp par semaine pour améliorer ce score.
          </li>
          <li className="text-[11px] text-slate-700 flex items-start gap-2">
            <span className="text-red-600 mt-0.5 flex-shrink-0">↓</span>
            Stocks (72/100) : 2 produits critiques à réapprovisionner avant mercredi.
          </li>
        </ul>
      </div>
    </div>
  );
}
