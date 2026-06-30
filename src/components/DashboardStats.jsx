import React, { useState, useEffect } from 'react';

function AnimatedNumber({ target, prefix = '', suffix = '', duration = 1200 }) {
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

  return <span>{prefix}{current.toLocaleString('fr-FR')}{suffix}</span>;
}

export default function DashboardStats({ products, clients }) {
  const totalProducts = products.length || 9;
  const totalClients = clients.length || 7;
  const lowStockItems = products.filter(p => p.stock <= (p.threshold || 5)).length || 2;
  const activeDebtors = clients.filter(c => c.total_debt > 0).length || 3;

  const CA_JOUR = 250000;
  const DEPENSES_JOUR = 82000;
  const BENEFICE_JOUR = CA_JOUR - DEPENSES_JOUR;

  const STATS = [
    {
      label: 'Chiffre d\'affaires',
      value: CA_JOUR,
      suffix: ' FCFA',
      trend: '+18%',
      trendUp: true,
      icon: '💰',
      sub: 'Ventes du jour',
      bg: 'from-emerald-600 to-teal-600',
    },
    {
      label: 'Nombre de ventes',
      value: 43,
      suffix: '',
      trend: '+12%',
      trendUp: true,
      icon: '🛒',
      sub: 'Transactions aujourd\'hui',
      bg: 'from-blue-600 to-blue-700',
    },
    {
      label: 'Clients actifs',
      value: totalClients,
      suffix: '',
      trend: '+8%',
      trendUp: true,
      icon: '👥',
      sub: 'Clients ce mois',
      bg: 'from-purple-600 to-violet-700',
    },
    {
      label: 'Ruptures de stock',
      value: lowStockItems,
      suffix: '',
      trend: lowStockItems > 0 ? '⚠️' : '✅',
      trendUp: false,
      icon: '📦',
      sub: 'Produits en alerte',
      bg: lowStockItems > 0 ? 'from-red-500 to-orange-600' : 'from-emerald-500 to-teal-500',
    },
    {
      label: 'Dépenses du jour',
      value: DEPENSES_JOUR,
      suffix: ' FCFA',
      trend: '-5%',
      trendUp: false,
      icon: '💸',
      sub: 'Charges & achats',
      bg: 'from-rose-500 to-red-600',
    },
    {
      label: 'Bénéfice net',
      value: BENEFICE_JOUR,
      suffix: ' FCFA',
      trend: '+22%',
      trendUp: true,
      icon: '📈',
      sub: 'Profit du jour',
      bg: 'from-amber-500 to-orange-500',
    },
  ];

  return (
    <div className="space-y-4 w-full relative z-10">
      {/* GRILLE DE 6 STATS ANIMÉES */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {STATS.map((stat, idx) => (
          <div
            key={stat.label}
            className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${stat.bg} p-5 shadow-md group hover:scale-[1.02] transition-all duration-300 cursor-default`}
          >
            <div className="absolute top-0 right-0 w-20 h-20 bg-white/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xl">{stat.icon}</span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-lg bg-white/30 text-white">
                  {stat.trend}
                </span>
              </div>

              <h3 className="text-2xl font-black text-white tracking-tight">
                <AnimatedNumber target={stat.value} suffix={stat.suffix} duration={1000 + idx * 150} />
              </h3>

              <p className="text-[10px] text-white/90 font-semibold mt-0.5">{stat.label}</p>
              <p className="text-[10px] text-white/70 mt-0.5">{stat.sub}</p>

              <div className="mt-3 w-full h-1 bg-white/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white/80 rounded-full"
                  style={{
                    width: `${Math.min(60 + idx * 8, 95)}%`,
                    animation: 'breathe 3s ease-in-out infinite',
                    animationDelay: `${idx * 0.4}s`,
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* RECOMMANDATIONS IA */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-5 shadow-md">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">🧠</span>
          <h3 className="text-sm font-black text-white">Recommandations IA du jour</h3>
          <span className="ml-auto text-[10px] bg-white/20 text-white font-bold px-2 py-0.5 rounded-full">En direct</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { icon: '⚠️', text: `${lowStockItems} produit(s) en rupture imminente. Commandez dès aujourd'hui.`, color: 'bg-red-500/20' },
            { icon: '⭐', text: `${clients.filter(c => c.total_debt === 0).length} clients fidèles sans dettes. Envoyez-leur une offre VIP.`, color: 'bg-white/20' },
            { icon: '💡', text: 'Marge bénéficiaire de 67% aujourd\'hui. Objectif mensuel atteint à 78%.', color: 'bg-white/20' },
          ].map((rec, i) => (
            <div key={i} className={`${rec.color} backdrop-blur-sm rounded-xl p-3 border border-white/20`}>
              <p className="text-xs text-white leading-relaxed">{rec.icon} {rec.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* BARRE DE RÉSUMÉ RAPIDE */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Produits en catalogue', value: totalProducts, icon: '📦', status: `${lowStockItems} alertes`, statusColor: lowStockItems > 0 ? 'text-red-600' : 'text-emerald-600' },
          { label: 'Clients fidèles', value: totalClients, icon: '👤', status: `${activeDebtors} créances`, statusColor: 'text-amber-600' },
          { label: 'Stock stable', value: `${products.length - lowStockItems}/${products.length}`, icon: '✅', status: 'Produits OK', statusColor: 'text-emerald-600' },
          { label: 'CA mensuel estimé', value: '7 500 000', icon: '💵', status: 'FCFA • +22%', statusColor: 'text-emerald-600' },
        ].map(item => (
          <div key={item.label} className="bg-white border border-emerald-200 rounded-xl p-4 hover:border-emerald-300 transition-all hover:shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <span className="text-base">{item.icon}</span>
              <span className={`text-[10px] font-bold ${item.statusColor}`}>{item.status}</span>
            </div>
            <p className="text-xl font-black text-slate-800">{item.value}</p>
            <p className="text-[10px] text-slate-500 font-medium">{item.label}</p>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes breathe {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
