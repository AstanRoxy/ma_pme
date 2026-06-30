import React, { useState } from 'react';
import { supabaseService } from '../lib/supabaseClient';

const CLIENT_PROFILES = {
  'c1': {
    frequencyDays: 8, avgSpend: 22000, favoriteProduct: 'Huile de Palme', returnProbability: 91,
    totalPurchases: 24, lastPurchase: '4 jours', status: 'Fidèle', statusColor: 'emerald',
    recommendation: 'Ce client est l\'un de vos plus fidèles. Envoyez-lui une offre VIP exclusive cette semaine.',
    monthlySpend: [18000, 22000, 19000, 25000, 21000, 22000],
  },
  'c2': {
    frequencyDays: 12, avgSpend: 35000, favoriteProduct: 'Sac de Riz', returnProbability: 78,
    totalPurchases: 18, lastPurchase: '11 jours', status: 'Régulier', statusColor: 'blue',
    recommendation: 'Client à fort panier moyen. Proposez-lui un pack Riz + Huile pour augmenter encore la valeur.',
    monthlySpend: [30000, 40000, 28000, 42000, 35000, 35000],
  },
  'c3': {
    frequencyDays: 15, avgSpend: 28000, favoriteProduct: 'Sac de Riz', returnProbability: 45,
    totalPurchases: 12, lastPurchase: '18 jours', status: 'À risque', statusColor: 'red',
    recommendation: 'URGENT : Ibrahim n\'a pas acheté depuis 18 jours. Envoyez-lui une relance WhatsApp personnalisée maintenant.',
    monthlySpend: [35000, 22000, 28000, 15000, 10000, 0],
  },
  'c4': {
    frequencyDays: 10, avgSpend: 18000, favoriteProduct: 'Savon de Marseille', returnProbability: 85,
    totalPurchases: 31, lastPurchase: '3 jours', status: 'Fidèle', statusColor: 'emerald',
    recommendation: 'Excellente cliente sans dettes. Idéale pour recevoir une offre de parrainage.',
    monthlySpend: [16000, 19000, 18000, 20000, 17000, 18000],
  },
  'c5': {
    frequencyDays: 7, avgSpend: 12000, favoriteProduct: 'Café Soluble', returnProbability: 95,
    totalPurchases: 42, lastPurchase: '2 jours', status: 'Champion', statusColor: 'purple',
    recommendation: 'Votre client le plus régulier ! Achat quasi-hebdomadaire. Récompensez sa fidélité avec un avantage exclusif.',
    monthlySpend: [10000, 12000, 11000, 14000, 13000, 12000],
  },
  'c6': {
    frequencyDays: 20, avgSpend: 9000, favoriteProduct: 'Sucre en Poudre', returnProbability: 62,
    totalPurchases: 8, lastPurchase: '7 jours', status: 'Nouveau', statusColor: 'amber',
    recommendation: 'Nouvelle cliente à fidéliser. Proposez-lui une carte de fidélité ou une offre découverte.',
    monthlySpend: [0, 0, 8000, 9000, 9000, 9000],
  },
  'c7': {
    frequencyDays: 14, avgSpend: 15000, favoriteProduct: 'Pâtes Alimentaires', returnProbability: 70,
    totalPurchases: 14, lastPurchase: '6 jours', status: 'Régulier', statusColor: 'blue',
    recommendation: 'Client stable. Apprécie les produits alimentaires. Suggérez-lui un pack économique mensuel.',
    monthlySpend: [14000, 16000, 13000, 15000, 14000, 15000],
  },
};

const MiniSparkline = ({ data, color }) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 120; const h = 40;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * h;
    return `${x},${y}`;
  }).join(' ');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <polyline points={points} fill="none"
        stroke={color === 'emerald' ? '#10b981' : color === 'red' ? '#ef4444' : color === 'purple' ? '#a855f7' : '#3b82f6'}
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {data.map((v, i) => {
        const x = (i / (data.length - 1)) * w;
        const y = h - ((v - min) / range) * h;
        return <circle key={i} cx={x} cy={y} r="2" fill={color === 'emerald' ? '#10b981' : '#3b82f6'} />;
      })}
    </svg>
  );
};

const LOYALTY_LABELS = { Champion: '🏆', Fidèle: '⭐', Régulier: '👍', Nouveau: '🌱', 'À risque': '⚠️' };

export default function ClientProfile({ clients, setClients, setCurrentSection }) {
  const [selectedClient, setSelectedClient] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [newClient, setNewClient] = useState({ name: '', phone: '', address: '', total_debt: 0 });

  const profile = selectedClient ? (CLIENT_PROFILES[selectedClient.id] || null) : null;
  const colorMap = {
    emerald: 'text-emerald-600 bg-emerald-100 border-emerald-300',
    red: 'text-red-600 bg-red-100 border-red-300',
    blue: 'text-blue-600 bg-blue-100 border-blue-300',
    purple: 'text-purple-600 bg-purple-100 border-purple-300',
    amber: 'text-amber-600 bg-amber-100 border-amber-300'
  };

  const bestClients = clients.filter(c => {
    const p = CLIENT_PROFILES[c.id];
    return p && (p.status === 'Champion' || p.status === 'Fidèle');
  });

  const handleAddClient = async () => {
    if (!newClient.name || !newClient.phone) {
      alert('Le nom et le téléphone sont obligatoires.');
      return;
    }
    try {
      const added = await supabaseService.addClient({
        name: newClient.name,
        phone: newClient.phone,
        address: newClient.address,
        total_debt: parseInt(newClient.total_debt) || 0,
      });
      setClients([...clients, added]);
      setNewClient({ name: '', phone: '', address: '', total_debt: 0 });
      setShowAddForm(false);
      alert('✅ Client ajouté avec succès !');
    } catch (error) {
      const localClient = {
        id: `c_${Date.now()}`,
        name: newClient.name,
        phone: newClient.phone,
        address: newClient.address,
        total_debt: parseInt(newClient.total_debt) || 0,
      };
      setClients([...clients, localClient]);
      setNewClient({ name: '', phone: '', address: '', total_debt: 0 });
      setShowAddForm(false);
      alert('✅ Client ajouté localement (hors-ligne).');
    }
  };

  const handleDeleteClient = async (clientId) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce client ?')) {
      try {
        await supabaseService.deleteClient(clientId);
      } catch (_) {}
      setClients(clients.filter(c => c.id !== clientId));
      if (selectedClient?.id === clientId) setSelectedClient(null);
      alert('✅ Client supprimé avec succès !');
    }
  };

  const handleEditSave = () => {
    if (!editingClient?.name || !editingClient?.phone) { alert('Nom et téléphone obligatoires.'); return; }
    setClients(clients.map(c => c.id === editingClient.id ? { ...c, ...editingClient } : c));
    if (selectedClient?.id === editingClient.id) setSelectedClient(prev => ({ ...prev, ...editingClient }));
    setEditingClient(null);
    alert('✅ Client modifié avec succès !');
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">👤</span>
            <h2 className="text-xl font-black text-slate-800">Profils Clients IA</h2>
          </div>
          <p className="text-xs text-slate-500">
            {clients.length} clients · {bestClients.length} fidèles reconnus par l'IA
          </p>
        </div>
        <button
          onClick={() => { setShowAddForm(!showAddForm); setEditingClient(null); }}
          className="bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-bold px-4 py-2 rounded-xl transition-all flex items-center gap-2"
        >
          ➕ Ajouter un client
        </button>
      </div>

      {/* MEILLEURS CLIENTS IA */}
      {bestClients.length > 0 && (
        <div className="bg-gradient-to-r from-purple-600 to-violet-700 rounded-2xl p-4">
          <p className="text-[11px] font-black text-white/80 uppercase tracking-wider mb-2">🧠 IA — Meilleurs clients identifiés</p>
          <div className="flex flex-wrap gap-2">
            {bestClients.map(c => {
              const p = CLIENT_PROFILES[c.id];
              return (
                <div key={c.id} className="bg-white/20 border border-white/30 rounded-xl px-3 py-2 flex items-center gap-2">
                  <span className="text-sm">{LOYALTY_LABELS[p?.status] || '👤'}</span>
                  <div>
                    <p className="text-xs font-black text-white">{c.name}</p>
                    <p className="text-[10px] text-white/70">{p?.status} · {p?.returnProbability}% retour</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* FORMULAIRE D'AJOUT */}
      {showAddForm && !editingClient && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 space-y-3">
          <h3 className="text-sm font-black text-slate-800">Nouveau Client</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input type="text" placeholder="Nom complet *"
              value={newClient.name} onChange={e => setNewClient({ ...newClient, name: e.target.value })}
              className="bg-white border border-emerald-200 rounded-xl px-3 py-2 text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:border-emerald-400" />
            <input type="tel" placeholder="Numéro de téléphone *"
              value={newClient.phone} onChange={e => setNewClient({ ...newClient, phone: e.target.value })}
              className="bg-white border border-emerald-200 rounded-xl px-3 py-2 text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:border-emerald-400" />
            <input type="text" placeholder="Adresse (quartier, ville...)"
              value={newClient.address} onChange={e => setNewClient({ ...newClient, address: e.target.value })}
              className="bg-white border border-emerald-200 rounded-xl px-3 py-2 text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:border-emerald-400" />
            <input type="number" min="0" placeholder="Dette initiale (FCFA)"
              value={newClient.total_debt} onChange={e => setNewClient({ ...newClient, total_debt: e.target.value })}
              className="bg-white border border-emerald-200 rounded-xl px-3 py-2 text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:border-emerald-400" />
          </div>
          <div className="flex gap-2">
            <button onClick={handleAddClient}
              className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-bold py-2.5 rounded-xl transition-all">
              ✅ Ajouter
            </button>
            <button onClick={() => setShowAddForm(false)}
              className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 text-[11px] font-bold py-2.5 rounded-xl transition-all">
              Annuler
            </button>
          </div>
        </div>
      )}

      {/* FORMULAIRE D'ÉDITION */}
      {editingClient && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-3">
          <h3 className="text-sm font-black text-slate-800">✏️ Modifier le client</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input type="text" placeholder="Nom complet *"
              value={editingClient.name} onChange={e => setEditingClient({ ...editingClient, name: e.target.value })}
              className="bg-white border border-amber-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-amber-400" />
            <input type="tel" placeholder="Téléphone *"
              value={editingClient.phone || ''} onChange={e => setEditingClient({ ...editingClient, phone: e.target.value })}
              className="bg-white border border-amber-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-amber-400" />
            <input type="text" placeholder="Adresse"
              value={editingClient.address || ''} onChange={e => setEditingClient({ ...editingClient, address: e.target.value })}
              className="bg-white border border-amber-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-amber-400" />
            <input type="number" min="0" placeholder="Dette (FCFA)"
              value={editingClient.total_debt || 0} onChange={e => setEditingClient({ ...editingClient, total_debt: parseInt(e.target.value) || 0 })}
              className="bg-white border border-amber-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-amber-400" />
          </div>
          <div className="flex gap-2">
            <button onClick={handleEditSave}
              className="flex-1 bg-amber-500 hover:bg-amber-600 text-white text-[11px] font-bold py-2.5 rounded-xl transition-all">
              ✅ Enregistrer
            </button>
            <button onClick={() => setEditingClient(null)}
              className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 text-[11px] font-bold py-2.5 rounded-xl transition-all">
              Annuler
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LISTE DES CLIENTS */}
        <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
          {clients.map(client => {
            const p = CLIENT_PROFILES[client.id];
            const isSelected = selectedClient?.id === client.id;
            return (
              <div key={client.id} className="relative group">
                <button
                  onClick={() => setSelectedClient(isSelected ? null : client)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    isSelected ? 'bg-emerald-50 border-emerald-300' : 'bg-white border-emerald-200 hover:border-emerald-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-base font-black ${
                      p ? `bg-${p.statusColor}-100 text-${p.statusColor}-700 border border-${p.statusColor}-300` : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}>
                      {client.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-black text-slate-800 truncate">{client.name}</p>
                        {p && (
                          <span className={`flex-shrink-0 text-[10px] font-black px-2 py-0.5 rounded-lg border ${colorMap[p.statusColor]}`}>
                            {LOYALTY_LABELS[p.status]} {p.status}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between mt-0.5 flex-wrap gap-1">
                        <p className="text-[11px] text-slate-500">
                          {client.phone || 'Sans tél.'}
                          {client.address ? ` · ${client.address}` : ''}
                        </p>
                        {client.total_debt > 0 && (
                          <span className="text-[10px] font-bold text-red-600">
                            Dette : {Number(client.total_debt).toLocaleString()} FCFA
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
                <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                  <button onClick={() => { setEditingClient({ ...client }); setShowAddForm(false); }}
                    className="w-8 h-8 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-600 flex items-center justify-center text-xs"
                    title="Modifier">✏️</button>
                  <button onClick={() => handleDeleteClient(client.id)}
                    className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 flex items-center justify-center text-xs"
                    title="Supprimer">🗑️</button>
                </div>
              </div>
            );
          })}
        </div>

        {/* PROFIL DÉTAILLÉ */}
        {selectedClient && profile ? (
          <div className={`bg-${profile.statusColor}-50 border border-${profile.statusColor}-300 rounded-3xl p-6 space-y-5 shadow-sm`}
            style={{ animation: 'slideIn 0.3s ease-out' }}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-14 h-14 rounded-2xl bg-${profile.statusColor}-100 border border-${profile.statusColor}-300 flex items-center justify-center text-2xl font-black text-${profile.statusColor}-700`}>
                  {selectedClient.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-800">{selectedClient.name}</h3>
                  <p className="text-[11px] text-slate-500">{selectedClient.phone}</p>
                  {selectedClient.address && <p className="text-[11px] text-slate-500">📍 {selectedClient.address}</p>}
                  <span className={`text-[11px] font-black px-2 py-0.5 rounded-lg border ${colorMap[profile.statusColor]}`}>
                    {LOYALTY_LABELS[profile.status]} {profile.status}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-black text-slate-800">{profile.returnProbability}%</p>
                <p className="text-[10px] text-slate-500">probabilité de retour</p>
              </div>
            </div>

            {selectedClient.total_debt > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-black text-red-700">💳 Dette en cours</p>
                  <p className="text-lg font-black text-red-600">{Number(selectedClient.total_debt).toLocaleString()} FCFA</p>
                </div>
                <button
                  onClick={() => {
                    const msg = `Bonjour ${selectedClient.name}, votre solde FÈRÈ-SÔ est de ${Number(selectedClient.total_debt).toLocaleString()} FCFA.`;
                    window.open(`https://wa.me/${selectedClient.phone}?text=${encodeURIComponent(msg)}`, '_blank');
                  }}
                  className="bg-red-500 hover:bg-red-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg transition-all"
                >
                  📱 Relancer
                </button>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Fréquence d\'achat', value: `Tous les ${profile.frequencyDays} jours`, icon: '📅' },
                { label: 'Panier moyen', value: `${profile.avgSpend.toLocaleString('fr-FR')} FCFA`, icon: '💰' },
                { label: 'Produit favori', value: profile.favoriteProduct.split('(')[0].trim(), icon: '⭐' },
                { label: 'Historique', value: `${profile.totalPurchases} achats`, icon: '🛒' },
              ].map(m => (
                <div key={m.label} className="bg-white border border-emerald-200 rounded-xl p-3">
                  <p className="text-[10px] text-slate-500 font-medium">{m.icon} {m.label}</p>
                  <p className="text-xs font-black text-slate-800 mt-1">{m.value}</p>
                </div>
              ))}
            </div>

            <div className="bg-white border border-emerald-200 rounded-xl p-4">
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-3">Évolution des achats (6 mois)</p>
              <MiniSparkline data={profile.monthlySpend} color={profile.statusColor} />
            </div>

            <div className={`bg-${profile.statusColor}-100 border border-${profile.statusColor}-300 rounded-xl p-4`}>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-wider mb-2">🧠 Recommandation IA :</p>
              <p className="text-xs text-slate-700 leading-relaxed">{profile.recommendation}</p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  const msg = `Bonjour ${selectedClient.name} ! Offre spéciale réservée à nos clients fidèles chez FÈRÈ-SÔ 🎁`;
                  window.open(`https://wa.me/${selectedClient.phone}?text=${encodeURIComponent(msg)}`, '_blank');
                }}
                className="flex items-center justify-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 border border-emerald-600 text-white text-[11px] font-bold py-2.5 rounded-xl transition-all"
              >
                📱 WhatsApp
              </button>
              <button
                onClick={() => setCurrentSection('marketing')}
                className="flex items-center justify-center gap-1.5 bg-blue-500 hover:bg-blue-600 border border-blue-600 text-white text-[11px] font-bold py-2.5 rounded-xl transition-all"
              >
                📢 Campagne IA
              </button>
            </div>
          </div>
        ) : selectedClient && !profile ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-2xl font-black text-emerald-700">
                {selectedClient.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-base font-black text-slate-800">{selectedClient.name}</h3>
                <p className="text-[11px] text-slate-500">{selectedClient.phone}</p>
                {selectedClient.address && <p className="text-[11px] text-slate-500">📍 {selectedClient.address}</p>}
              </div>
            </div>
            {selectedClient.total_debt > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3">
                <p className="text-xs font-black text-red-700">💳 Dette : {Number(selectedClient.total_debt).toLocaleString()} FCFA</p>
              </div>
            )}
            <div className="bg-emerald-100 border border-emerald-300 rounded-xl p-4">
              <p className="text-[10px] font-black text-slate-500 mb-1">🧠 IA :</p>
              <p className="text-xs text-slate-700">Profil en cours d'analyse. Effectuez quelques ventes avec ce client pour activer les recommandations IA personnalisées.</p>
            </div>
          </div>
        ) : (
          <div className="border-2 border-dashed border-emerald-200 rounded-3xl flex flex-col items-center justify-center py-16 text-center bg-emerald-50">
            <p className="text-5xl mb-4">👤</p>
            <h3 className="text-sm font-black text-slate-700 mb-2">Sélectionnez un client</h3>
            <p className="text-xs text-slate-500 max-w-[200px]">Cliquez sur un client pour voir son profil IA complet</p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(10px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
