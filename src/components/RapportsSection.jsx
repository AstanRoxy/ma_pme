import React, { useState } from 'react';

const DEMO_SALES = [
  { date: '30/06/2026', produit: 'Sac de Riz (25kg)', qte: 2, client: 'Ibrahim Maïga', paiement: 'Espèces', total: 35000 },
  { date: '30/06/2026', produit: 'Huile de Palme (1L)', qte: 3, client: 'Oumou Coulibaly', paiement: 'Mobile Money', total: 3600 },
  { date: '30/06/2026', produit: 'Sucre en Poudre (1kg)', qte: 5, client: 'Anonyme', paiement: 'Espèces', total: 3750 },
  { date: '29/06/2026', produit: 'Café soluble (Sachet)', qte: 2, client: 'Fatoumata Traoré', paiement: 'Espèces', total: 3000 },
  { date: '29/06/2026', produit: 'Lait en Poudre (Boîte)', qte: 1, client: 'Amadou Diallo', paiement: 'Crédit', total: 3500 },
  { date: '28/06/2026', produit: 'Farine de Blé (5kg)', qte: 2, client: 'Mariam Diarra', paiement: 'Espèces', total: 8000 },
  { date: '28/06/2026', produit: 'Sac de Riz (25kg)', qte: 1, client: 'Sekou Touré', paiement: 'Mobile Money', total: 17500 },
  { date: '27/06/2026', produit: 'Savon de Marseille (×4)', qte: 3, client: 'Adama Sanogo', paiement: 'Espèces', total: 7500 },
];

const DEMO_PRODUCTS = [
  { nom: 'Huile de Palme (1L)', categorie: 'Huiles', stock: 3, prix_achat: 900, prix_vente: 1200, expiration: '2026-09-01' },
  { nom: 'Savon de Marseille (×4)', categorie: 'Hygiène', stock: 45, prix_achat: 1800, prix_vente: 2500, expiration: '' },
  { nom: 'Sac de Riz (25kg)', categorie: 'Céréales', stock: 12, prix_achat: 14000, prix_vente: 17500, expiration: '' },
  { nom: 'Sucre en Poudre (1kg)', categorie: 'Alimentaire', stock: 2, prix_achat: 550, prix_vente: 750, expiration: '2027-01-01' },
  { nom: 'Lait en Poudre (Boîte)', categorie: 'Laitier', stock: 15, prix_achat: 2800, prix_vente: 3500, expiration: '2026-12-01' },
];

const DEMO_CLIENTS = [
  { nom: 'Oumou Coulibaly', telephone: '+22370000000', adresse: 'Bamako Coura', achats: 24, dette: 15000, statut: 'Fidèle' },
  { nom: 'Amadou Diallo', telephone: '+22366554433', adresse: 'Hippodrome', achats: 18, dette: 8500, statut: 'Régulier' },
  { nom: 'Ibrahim Maïga', telephone: '+22360112233', adresse: 'Lafiabougou', achats: 12, dette: 24000, statut: 'À risque' },
  { nom: 'Fatoumata Traoré', telephone: '+22375443322', adresse: 'Badalabougou', achats: 31, dette: 0, statut: 'Fidèle' },
  { nom: 'Sekou Touré', telephone: '+22369887766', adresse: 'Magnambougou', achats: 42, dette: 0, statut: 'Champion' },
];

function downloadCSV(data, headers, filename) {
  const rows = [headers.join(';'), ...data.map(row => headers.map(h => row[h] ?? '').join(';'))];
  const blob = new Blob(['\uFEFF' + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

function printReport(type) {
  const win = window.open('', '_blank', 'width=900,height=700');
  const now = new Date().toLocaleDateString('fr-FR');

  let content = '';
  if (type === 'ventes') {
    const total = DEMO_SALES.reduce((s, r) => s + r.total, 0);
    content = `
      <h2>Rapport des Ventes</h2>
      <p>Période : Juin 2026 · Généré le ${now}</p>
      <table border="1" cellpadding="6" cellspacing="0" style="width:100%;border-collapse:collapse;font-size:13px">
        <thead style="background:#10b981;color:white">
          <tr><th>Date</th><th>Produit</th><th>Qté</th><th>Client</th><th>Paiement</th><th>Total (FCFA)</th></tr>
        </thead>
        <tbody>
          ${DEMO_SALES.map(r => `<tr><td>${r.date}</td><td>${r.produit}</td><td>${r.qte}</td><td>${r.client}</td><td>${r.paiement}</td><td>${r.total.toLocaleString('fr-FR')}</td></tr>`).join('')}
        </tbody>
        <tfoot style="background:#f0fdf4;font-weight:bold">
          <tr><td colspan="5">TOTAL</td><td>${total.toLocaleString('fr-FR')} FCFA</td></tr>
        </tfoot>
      </table>`;
  } else if (type === 'stock') {
    content = `
      <h2>Rapport de Stock</h2>
      <p>Généré le ${now}</p>
      <table border="1" cellpadding="6" cellspacing="0" style="width:100%;border-collapse:collapse;font-size:13px">
        <thead style="background:#10b981;color:white">
          <tr><th>Produit</th><th>Catégorie</th><th>Stock</th><th>Prix Achat</th><th>Prix Vente</th><th>Marge</th></tr>
        </thead>
        <tbody>
          ${DEMO_PRODUCTS.map(r => {
            const marge = r.prix_achat > 0 ? Math.round(((r.prix_vente - r.prix_achat)/r.prix_vente)*100) : 'N/A';
            return `<tr><td>${r.nom}</td><td>${r.categorie}</td><td>${r.stock}</td><td>${r.prix_achat.toLocaleString('fr-FR')}</td><td>${r.prix_vente.toLocaleString('fr-FR')}</td><td>${marge}%</td></tr>`;
          }).join('')}
        </tbody>
      </table>`;
  } else {
    const totalDette = DEMO_CLIENTS.reduce((s, c) => s + c.dette, 0);
    content = `
      <h2>Rapport Clients</h2>
      <p>Généré le ${now}</p>
      <table border="1" cellpadding="6" cellspacing="0" style="width:100%;border-collapse:collapse;font-size:13px">
        <thead style="background:#10b981;color:white">
          <tr><th>Nom</th><th>Téléphone</th><th>Adresse</th><th>Nb achats</th><th>Statut</th><th>Dette (FCFA)</th></tr>
        </thead>
        <tbody>
          ${DEMO_CLIENTS.map(c => `<tr><td>${c.nom}</td><td>${c.telephone}</td><td>${c.adresse}</td><td>${c.achats}</td><td>${c.statut}</td><td style="color:${c.dette>0?'red':'green'}">${c.dette.toLocaleString('fr-FR')}</td></tr>`).join('')}
        </tbody>
        <tfoot style="background:#f0fdf4;font-weight:bold">
          <tr><td colspan="5">TOTAL DETTES</td><td>${totalDette.toLocaleString('fr-FR')} FCFA</td></tr>
        </tfoot>
      </table>`;
  }

  win.document.write(`<!DOCTYPE html><html><head><title>FÈRÈ-SÔ — Rapport</title>
    <style>body{font-family:Arial,sans-serif;padding:24px;color:#111}h2{color:#059669}table{margin-top:16px}</style>
    </head><body>
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">
      <div style="width:40px;height:40px;background:#10b981;border-radius:10px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:18px;color:#000">F</div>
      <div><strong style="font-size:18px">FÈRÈ-SÔ Copilote IA</strong><br/><small>Rapport exporté le ${now}</small></div>
    </div>
    ${content}
    <script>window.onload=()=>window.print()<\/script>
    </body></html>`);
  win.document.close();
}

export default function RapportsSection({ products, clients }) {
  const [activeReport, setActiveReport] = useState('ventes');

  const reports = [
    { id: 'ventes', label: '🛒 Ventes', desc: 'Toutes les transactions de la période' },
    { id: 'stock', label: '📦 Stock', desc: 'Inventaire complet avec marges' },
    { id: 'clients', label: '👥 Clients', desc: 'Fiches clients et historique' },
  ];

  const exportCSV = () => {
    if (activeReport === 'ventes') {
      downloadCSV(
        DEMO_SALES.map(r => ({ Date: r.date, Produit: r.produit, Quantite: r.qte, Client: r.client, Paiement: r.paiement, Total: r.total })),
        ['Date', 'Produit', 'Quantite', 'Client', 'Paiement', 'Total'],
        'fere-so-ventes.csv'
      );
    } else if (activeReport === 'stock') {
      downloadCSV(
        DEMO_PRODUCTS.map(r => ({ Produit: r.nom, Categorie: r.categorie, Stock: r.stock, Prix_Achat: r.prix_achat, Prix_Vente: r.prix_vente })),
        ['Produit', 'Categorie', 'Stock', 'Prix_Achat', 'Prix_Vente'],
        'fere-so-stock.csv'
      );
    } else {
      downloadCSV(
        DEMO_CLIENTS.map(c => ({ Nom: c.nom, Telephone: c.telephone, Adresse: c.adresse, Achats: c.achats, Statut: c.statut, Dette: c.dette })),
        ['Nom', 'Telephone', 'Adresse', 'Achats', 'Statut', 'Dette'],
        'fere-so-clients.csv'
      );
    }
  };

  const totalVentes = DEMO_SALES.reduce((s, r) => s + r.total, 0);
  const totalDettes = DEMO_CLIENTS.reduce((s, c) => s + c.dette, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">📄 Rapports</h2>
          <p className="text-xs text-slate-500 mt-1">Exportez vos données en PDF ou Excel (CSV)</p>
        </div>
      </div>

      {/* STATS RAPIDES */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'CA total (ventes)', value: `${totalVentes.toLocaleString('fr-FR')} FCFA`, icon: '💰', color: 'from-emerald-500 to-teal-600' },
          { label: 'Produits en catalogue', value: `${DEMO_PRODUCTS.length} articles`, icon: '📦', color: 'from-blue-500 to-blue-700' },
          { label: 'Créances clients', value: `${totalDettes.toLocaleString('fr-FR')} FCFA`, icon: '💳', color: 'from-rose-500 to-red-600' },
        ].map(s => (
          <div key={s.label} className={`rounded-2xl bg-gradient-to-br ${s.color} p-4 shadow-md`}>
            <span className="text-xl">{s.icon}</span>
            <p className="text-base font-black text-white mt-2">{s.value}</p>
            <p className="text-[11px] text-white/80">{s.label}</p>
          </div>
        ))}
      </div>

      {/* SÉLECTION DU RAPPORT */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-5">
        <h3 className="text-sm font-black text-slate-800">Choisir le rapport</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {reports.map(r => (
            <button key={r.id} onClick={() => setActiveReport(r.id)}
              className={`p-4 rounded-2xl border-2 text-left transition-all ${
                activeReport === r.id
                  ? 'border-emerald-400 bg-emerald-50'
                  : 'border-slate-100 bg-slate-50 hover:border-slate-200'
              }`}>
              <p className="text-sm font-black text-slate-800">{r.label}</p>
              <p className="text-[11px] text-slate-500 mt-1">{r.desc}</p>
            </button>
          ))}
        </div>

        {/* BOUTONS D'EXPORT */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => printReport(activeReport)}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white font-black py-4 rounded-xl transition-all shadow-md"
          >
            🖨️ Exporter en PDF
          </button>
          <button
            onClick={exportCSV}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-black py-4 rounded-xl transition-all shadow-md"
          >
            📊 Exporter en Excel (CSV)
          </button>
        </div>
        <p className="text-[11px] text-slate-400 text-center">PDF : s'ouvre dans un nouvel onglet pour impression. Excel : téléchargement direct (.csv ouvrable dans Excel).</p>
      </div>

      {/* APERÇU DU RAPPORT */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-sm font-black text-slate-800">
            Aperçu — {reports.find(r => r.id === activeReport)?.label}
          </h3>
          <span className="text-[10px] bg-emerald-100 text-emerald-700 font-bold px-2 py-0.5 rounded-full">
            {activeReport === 'ventes' ? `${DEMO_SALES.length} entrées` : activeReport === 'stock' ? `${DEMO_PRODUCTS.length} produits` : `${DEMO_CLIENTS.length} clients`}
          </span>
        </div>

        {activeReport === 'ventes' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-emerald-50 border-b border-emerald-100">
                <tr>{['Date', 'Produit', 'Qté', 'Client', 'Paiement', 'Total'].map(h => (
                  <th key={h} className="py-3 px-4 font-black text-slate-600">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {DEMO_SALES.map((r, i) => (
                  <tr key={i} className="hover:bg-slate-50">
                    <td className="py-2.5 px-4 text-slate-500">{r.date}</td>
                    <td className="py-2.5 px-4 font-medium text-slate-800">{r.produit}</td>
                    <td className="py-2.5 px-4 text-center font-bold">{r.qte}</td>
                    <td className="py-2.5 px-4 text-slate-600">{r.client}</td>
                    <td className="py-2.5 px-4 text-slate-500">{r.paiement}</td>
                    <td className="py-2.5 px-4 font-black text-emerald-600">{r.total.toLocaleString('fr-FR')} FCFA</td>
                  </tr>
                ))}
                <tr className="bg-emerald-50 font-black">
                  <td colSpan={5} className="py-2.5 px-4 text-slate-700">TOTAL</td>
                  <td className="py-2.5 px-4 text-emerald-700">{totalVentes.toLocaleString('fr-FR')} FCFA</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeReport === 'stock' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-blue-50 border-b border-blue-100">
                <tr>{['Produit', 'Catégorie', 'Stock', 'Prix Achat', 'Prix Vente', 'Marge'].map(h => (
                  <th key={h} className="py-3 px-4 font-black text-slate-600">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {DEMO_PRODUCTS.map((r, i) => {
                  const marge = r.prix_achat > 0 ? Math.round(((r.prix_vente - r.prix_achat) / r.prix_vente) * 100) : null;
                  return (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="py-2.5 px-4 font-medium text-slate-800">{r.nom}</td>
                      <td className="py-2.5 px-4 text-slate-500">{r.categorie}</td>
                      <td className="py-2.5 px-4 font-bold text-center">{r.stock}</td>
                      <td className="py-2.5 px-4 text-slate-600">{r.prix_achat.toLocaleString('fr-FR')} FCFA</td>
                      <td className="py-2.5 px-4 font-bold text-emerald-600">{r.prix_vente.toLocaleString('fr-FR')} FCFA</td>
                      <td className="py-2.5 px-4">
                        {marge !== null && (
                          <span className={`font-black ${marge > 20 ? 'text-emerald-600' : 'text-amber-600'}`}>{marge}%</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {activeReport === 'clients' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-purple-50 border-b border-purple-100">
                <tr>{['Nom', 'Téléphone', 'Adresse', 'Nb achats', 'Statut', 'Dette'].map(h => (
                  <th key={h} className="py-3 px-4 font-black text-slate-600">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {DEMO_CLIENTS.map((c, i) => (
                  <tr key={i} className="hover:bg-slate-50">
                    <td className="py-2.5 px-4 font-medium text-slate-800">{c.nom}</td>
                    <td className="py-2.5 px-4 text-slate-500 font-mono">{c.telephone}</td>
                    <td className="py-2.5 px-4 text-slate-500">{c.adresse}</td>
                    <td className="py-2.5 px-4 text-center font-bold">{c.achats}</td>
                    <td className="py-2.5 px-4">
                      <span className={`font-black text-[10px] px-2 py-0.5 rounded-full ${
                        c.statut === 'Champion' ? 'bg-purple-100 text-purple-700' :
                        c.statut === 'Fidèle' ? 'bg-emerald-100 text-emerald-700' :
                        c.statut === 'À risque' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                      }`}>{c.statut}</span>
                    </td>
                    <td className={`py-2.5 px-4 font-black ${c.dette > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                      {c.dette.toLocaleString('fr-FR')} FCFA
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
