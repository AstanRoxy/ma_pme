import React, { useState } from 'react';

const NOTIFICATIONS = [
  {
    id: 1,
    level: 'critical',
    icon: '🔴',
    title: 'Rupture de stock imminente',
    detail: 'Il reste seulement 2 unités de Sucre en Poudre. Épuisement prévu dans moins de 24h.',
    action: 'Commander maintenant',
    time: 'Il y a 5 min',
    read: false,
  },
  {
    id: 2,
    level: 'critical',
    icon: '🔴',
    title: 'Huile de Palme — Stock critique',
    detail: '3 bouteilles restantes. À ce rythme de vente, rupture dans 2 jours.',
    action: 'Voir le stock',
    time: 'Il y a 12 min',
    read: false,
  },
  {
    id: 3,
    level: 'warning',
    icon: '🟡',
    title: 'Ibrahim Maïga absent depuis 18 jours',
    detail: 'Ce client fidèle (24 000 FCFA d\'encours) n\'a pas acheté depuis 18 jours. Probabilité de départ : 34%.',
    action: 'Relancer WhatsApp',
    time: 'Il y a 1h',
    read: false,
  },
  {
    id: 4,
    level: 'warning',
    icon: '🟡',
    title: 'Ventes en baisse le lundi-mardi',
    detail: 'Les 3 derniers lundis et mardis montrent -23% de transactions vs la moyenne hebdomadaire.',
    action: 'Voir analyse',
    time: 'Il y a 2h',
    read: true,
  },
  {
    id: 5,
    level: 'success',
    icon: '🟢',
    title: 'Promotion WhatsApp recommandée maintenant',
    detail: 'C\'est le meilleur moment pour envoyer une campagne WhatsApp (12h-14h). Votre audience est la plus active.',
    action: 'Créer campagne',
    time: 'Il y a 3h',
    read: true,
  },
  {
    id: 6,
    level: 'success',
    icon: '🟢',
    title: 'Objectif hebdomadaire atteint à 87%',
    detail: 'Vos ventes cette semaine représentent 87% de votre objectif mensuel. Continuez !',
    action: 'Voir rapport',
    time: 'Il y a 5h',
    read: true,
  },
  {
    id: 7,
    level: 'info',
    icon: '💡',
    title: 'Conseil IA : Bundling produits',
    detail: 'Les clients qui achètent du riz achètent aussi de l\'huile dans 72% des cas. Créez un "Pack Repas" pour augmenter le panier moyen.',
    action: 'Créer offre',
    time: 'Hier',
    read: true,
  },
];

const levelConfig = {
  critical: { bg: 'bg-red-950/40', border: 'border-red-500/30', badge: 'bg-red-500/20 text-red-400 border-red-500/20', dot: 'bg-red-500' },
  warning: { bg: 'bg-amber-950/30', border: 'border-amber-500/20', badge: 'bg-amber-500/20 text-amber-400 border-amber-500/20', dot: 'bg-amber-500' },
  success: { bg: 'bg-emerald-950/30', border: 'border-emerald-500/20', badge: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/20', dot: 'bg-emerald-500' },
  info: { bg: 'bg-blue-950/30', border: 'border-blue-500/20', badge: 'bg-blue-500/20 text-blue-400 border-blue-500/20', dot: 'bg-blue-500' },
};

export default function NotificationPanel({ setCurrentSection }) {
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const [filter, setFilter] = useState('all');

  const unread = notifications.filter(n => !n.read).length;

  const markRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const filtered = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter === 'critical') return n.level === 'critical';
    return true;
  });

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">🔔</span>
            <h2 className="text-xl font-black text-white">Notifications IA</h2>
            {unread > 0 && (
              <span className="bg-red-500 text-white text-[11px] font-black px-2 py-0.5 rounded-full">
                {unread}
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400">Alertes intelligentes générées par votre Copilote IA en temps réel.</p>
        </div>
        {unread > 0 && (
          <button
            onClick={markAllRead}
            className="text-[11px] font-bold text-slate-400 hover:text-emerald-400 transition-colors border border-slate-700 hover:border-emerald-500/30 px-4 py-2 rounded-xl"
          >
            Tout marquer comme lu
          </button>
        )}
      </div>

      {/* FILTRES */}
      <div className="flex gap-2 flex-wrap">
        {[
          { id: 'all', label: 'Toutes', count: notifications.length },
          { id: 'unread', label: 'Non lues', count: unread },
          { id: 'critical', label: 'Critiques', count: notifications.filter(n => n.level === 'critical').length },
        ].map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
              filter === f.id
                ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                : 'bg-slate-900/60 border-slate-700/50 text-slate-400 hover:border-slate-600 hover:text-slate-200'
            }`}
          >
            {f.label}
            <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-black ${
              filter === f.id ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-700 text-slate-400'
            }`}>
              {f.count}
            </span>
          </button>
        ))}
      </div>

      {/* LISTE DES NOTIFICATIONS */}
      <div className="space-y-3">
        {filtered.map((notif) => {
          const config = levelConfig[notif.level];
          return (
            <div
              key={notif.id}
              onClick={() => markRead(notif.id)}
              className={`relative rounded-2xl border p-5 cursor-pointer transition-all hover:scale-[1.005] ${config.bg} ${config.border} ${!notif.read ? 'ring-1 ring-slate-500/20' : 'opacity-80'}`}
            >
              {/* Point non-lu */}
              {!notif.read && (
                <div className={`absolute top-4 right-4 w-2.5 h-2.5 rounded-full ${config.dot} animate-pulse`} />
              )}

              <div className="flex items-start gap-4">
                <span className="text-xl flex-shrink-0 mt-0.5">{notif.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h4 className={`text-xs font-black text-white leading-snug pr-4`}>{notif.title}</h4>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed mb-3">{notif.detail}</p>
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (notif.action.includes('campagne') || notif.action.includes('Créer')) setCurrentSection('marketing');
                        else if (notif.action.includes('analyse')) setCurrentSection('analysis');
                        else if (notif.action.includes('stock') || notif.action.includes('Commander')) setCurrentSection('stock');
                        markRead(notif.id);
                      }}
                      className={`text-[10px] font-bold px-3 py-1.5 rounded-lg border transition-all ${config.badge}`}
                    >
                      → {notif.action}
                    </button>
                    <span className="text-[10px] text-slate-500">{notif.time}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-4xl mb-3">✅</p>
            <p className="text-sm font-black text-slate-300">Tout est en ordre !</p>
            <p className="text-xs text-slate-500 mt-1">Aucune notification pour ce filtre.</p>
          </div>
        )}
      </div>
    </div>
  );
}
