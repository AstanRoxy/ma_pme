import React, { useState } from 'react';

const MONTHS = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun'];

const DATA = {
  ca:        [1850000, 2100000, 1950000, 2400000, 2200000, 2650000],
  depenses:  [ 620000,  720000,  680000,  790000,  740000,  870000],
  achats:    [ 980000, 1100000, 1020000, 1260000, 1150000, 1380000],
};

DATA.benefice  = DATA.ca.map((v, i) => v - DATA.depenses[i] - DATA.achats[i]);
DATA.marge     = DATA.ca.map((v, i) => Math.round(((v - DATA.achats[i]) / v) * 100));
DATA.pertes    = [45000, 32000, 60000, 28000, 55000, 38000];

function Bar({ values, color, max, label }) {
  return (
    <div>
      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">{label}</p>
      <div className="flex items-end gap-1.5 h-24">
        {values.map((v, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div
              className={`w-full rounded-t-md ${color}`}
              style={{ height: `${Math.max((v / max) * 100, 4)}%` }}
              title={`${v.toLocaleString('fr-FR')} FCFA`}
            />
            <span className="text-[9px] text-slate-400">{MONTHS[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ComptabiliteSection({ products }) {
  const [period, setPeriod] = useState('month');
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [expenses, setExpenses] = useState([
    { id: 1, label: 'Loyer boutique', amount: 250000, date: '2026-06-01', category: 'Loyer' },
    { id: 2, label: 'Transport marchandises', amount: 85000, date: '2026-06-05', category: 'Transport' },
    { id: 3, label: 'Électricité & eau', amount: 45000, date: '2026-06-10', category: 'Charges' },
    { id: 4, label: 'Salaire employé', amount: 200000, date: '2026-06-15', category: 'Salaires' },
  ]);
  const [newExpense, setNewExpense] = useState({ label: '', amount: '', category: 'Loyer', date: new Date().toISOString().split('T')[0] });

  const EXPENSE_CATS = ['Loyer', 'Transport', 'Charges', 'Salaires', 'Achats stock', 'Marketing', 'Autre'];

  const totals = {
    ca: DATA.ca.reduce((a, b) => a + b, 0),
    depenses: DATA.depenses.reduce((a, b) => a + b, 0),
    achats: DATA.achats.reduce((a, b) => a + b, 0),
    benefice: DATA.benefice.reduce((a, b) => a + b, 0),
    pertes: DATA.pertes.reduce((a, b) => a + b, 0),
  };
  const margeMoyenne = Math.round((DATA.marge.reduce((a, b) => a + b, 0)) / DATA.marge.length);

  const maxCA = Math.max(...DATA.ca);
  const maxBen = Math.max(...DATA.benefice);

  const totalExpensesManuel = expenses.reduce((s, e) => s + e.amount, 0);

  const handleAddExpense = () => {
    if (!newExpense.label || !newExpense.amount) { alert('Label et montant obligatoires.'); return; }
    setExpenses([...expenses, { ...newExpense, id: Date.now(), amount: parseInt(newExpense.amount) }]);
    setNewExpense({ label: '', amount: '', category: 'Loyer', date: new Date().toISOString().split('T')[0] });
    setShowAddExpense(false);
  };

  const handleDeleteExpense = (id) => {
    if (confirm('Supprimer cette dépense ?')) setExpenses(expenses.filter(e => e.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">📊 Comptabilité</h2>
          <p className="text-xs text-slate-500 mt-1">Calcul automatique — sans saisie manuelle</p>
        </div>
        <div className="flex items-center gap-2">
          {['month', 'quarter'].map(p => (
            <button key={p} onClick={() => setPeriod(p)}
              className={`text-[11px] font-bold px-3 py-1.5 rounded-xl transition-all ${period === p ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
              {p === 'month' ? '6 mois' : 'Détail'}
            </button>
          ))}
        </div>
      </div>

      {/* CARTES RÉSUMÉ */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: 'Chiffre d\'affaires', value: totals.ca, icon: '💰', color: 'from-emerald-500 to-teal-600', suffix: ' FCFA' },
          { label: 'Coût des achats', value: totals.achats, icon: '🛒', color: 'from-blue-500 to-blue-700', suffix: ' FCFA' },
          { label: 'Dépenses fixes', value: totals.depenses, icon: '💸', color: 'from-rose-500 to-red-600', suffix: ' FCFA' },
          { label: 'Bénéfice net', value: totals.benefice, icon: '📈', color: 'from-amber-500 to-orange-500', suffix: ' FCFA' },
          { label: 'Marge brute moy.', value: margeMoyenne, icon: '📐', color: 'from-purple-500 to-violet-600', suffix: '%' },
          { label: 'Pertes (stock)', value: totals.pertes, icon: '⚠️', color: 'from-slate-500 to-slate-700', suffix: ' FCFA' },
        ].map(card => (
          <div key={card.label} className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${card.color} p-4 shadow-md`}>
            <span className="text-xl">{card.icon}</span>
            <p className="text-sm font-black text-white mt-2">
              {card.value.toLocaleString('fr-FR')}{card.suffix}
            </p>
            <p className="text-[10px] text-white/80 mt-0.5">{card.label}</p>
          </div>
        ))}
      </div>

      {/* GRAPHIQUES */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <h3 className="text-sm font-black text-slate-800 mb-4">📈 Évolution — CA vs Bénéfice</h3>
          <Bar values={DATA.ca} color="bg-emerald-400" max={maxCA} label="Chiffre d'affaires (FCFA)" />
          <div className="mt-4">
            <Bar values={DATA.benefice} color="bg-amber-400" max={maxCA} label="Bénéfice net (FCFA)" />
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <h3 className="text-sm font-black text-slate-800 mb-4">📐 Marge brute par mois (%)</h3>
          <div className="flex items-end gap-1.5 h-32">
            {DATA.marge.map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[9px] font-bold text-slate-600">{v}%</span>
                <div className="w-full rounded-t-md bg-purple-400" style={{ height: `${v}%` }} />
                <span className="text-[9px] text-slate-400">{MONTHS[i]}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between text-xs">
            <span className="text-slate-500">Marge moyenne</span>
            <span className="font-black text-purple-600">{margeMoyenne}%</span>
          </div>
        </div>
      </div>

      {/* PERTES */}
      {products && (
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <h3 className="text-sm font-black text-slate-800 mb-3">⚠️ Pertes — Stocks expirés ou abîmés</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {products.filter(p => p.stock <= (p.threshold || 5)).slice(0, 6).map(p => (
              <div key={p.id} className="bg-red-50 border border-red-100 rounded-xl p-3">
                <p className="text-[11px] font-bold text-slate-700 truncate">{p.name.split('(')[0]}</p>
                <p className="text-xs text-red-600 font-black mt-1">Stock critique : {p.stock} unités</p>
                <p className="text-[10px] text-slate-500 mt-0.5">
                  Perte estimée : {(p.stock * (p.price_cfa || 0) * 0.3).toLocaleString('fr-FR')} FCFA
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* DÉPENSES MANUELLES */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-black text-slate-800">💸 Registre des Dépenses</h3>
            <p className="text-[11px] text-slate-500 mt-0.5">Total : <strong className="text-red-600">{totalExpensesManuel.toLocaleString('fr-FR')} FCFA</strong></p>
          </div>
          <button onClick={() => setShowAddExpense(!showAddExpense)}
            className="bg-rose-500 hover:bg-rose-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl transition-all">
            ➕ Ajouter
          </button>
        </div>

        {showAddExpense && (
          <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 mb-4 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input type="text" placeholder="Libellé de la dépense *"
                value={newExpense.label} onChange={e => setNewExpense({ ...newExpense, label: e.target.value })}
                className="bg-white border border-rose-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-rose-400" />
              <input type="number" min="0" placeholder="Montant (FCFA) *"
                value={newExpense.amount} onChange={e => setNewExpense({ ...newExpense, amount: e.target.value })}
                className="bg-white border border-rose-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-rose-400" />
              <select value={newExpense.category} onChange={e => setNewExpense({ ...newExpense, category: e.target.value })}
                className="bg-white border border-rose-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-rose-400">
                {EXPENSE_CATS.map(c => <option key={c}>{c}</option>)}
              </select>
              <input type="date" value={newExpense.date} onChange={e => setNewExpense({ ...newExpense, date: e.target.value })}
                className="bg-white border border-rose-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-rose-400" />
            </div>
            <div className="flex gap-2">
              <button onClick={handleAddExpense}
                className="flex-1 bg-rose-500 hover:bg-rose-600 text-white text-[11px] font-bold py-2.5 rounded-xl transition-all">
                ✅ Enregistrer
              </button>
              <button onClick={() => setShowAddExpense(false)}
                className="flex-1 bg-slate-200 text-slate-700 text-[11px] font-bold py-2.5 rounded-xl hover:bg-slate-300 transition-all">
                Annuler
              </button>
            </div>
          </div>
        )}

        <div className="space-y-2">
          {expenses.map(exp => (
            <div key={exp.id} className="flex items-center justify-between bg-slate-50 border border-slate-100 rounded-xl p-3 group">
              <div className="flex items-center gap-3">
                <span className="text-base">💸</span>
                <div>
                  <p className="text-xs font-black text-slate-800">{exp.label}</p>
                  <p className="text-[10px] text-slate-500">{exp.category} · {new Date(exp.date).toLocaleDateString('fr-FR')}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-black text-red-600">{exp.amount.toLocaleString('fr-FR')} FCFA</span>
                <button onClick={() => handleDeleteExpense(exp.id)}
                  className="w-7 h-7 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 text-red-500 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-all">
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
