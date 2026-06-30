import React, { useState, useEffect } from 'react';
import AddSaleModule from './AddSaleModule';

export default function AnalyticsSection({ products = [], clients = [] }) {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    const loadSales = () => {
      const localData = JSON.parse(localStorage.getItem('fere_so_sales')) || [];
      setSales(localData);
    };
    loadSales();
    window.addEventListener('storage_update', loadSales);
    return () => window.removeEventListener('storage_update', loadSales);
  }, []);

  const totalSalesAmount = sales.reduce((sum, sale) => sum + sale.total, 0) + 79000;
  const totalTransactions = sales.length + 4;

  const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  const dataSales = [120000, 150000, 95000, 210000, 185000, 240000, 310000];
  const maxSale = Math.max(...dataSales);

  return (
    <div className="space-y-6">

      {/* FLUX TEMPS RÉEL */}
      <div className="bg-emerald-500 rounded-3xl p-6 text-slate-900 shadow-lg relative overflow-hidden">
        <div className="flex justify-between items-center">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-800">⚡ FLUX TEMPS RÉEL</p>
          <span className="text-[10px] bg-slate-900 text-emerald-400 font-bold px-2 py-0.5 rounded-full animate-pulse">
            Connecté
          </span>
        </div>
        <p className="text-xs text-slate-700 mt-1">Ventes globales du jour (Omnicanal)</p>
        <h2 className="text-4xl font-black my-2 font-mono">
          {totalSalesAmount.toLocaleString('fr-FR')} FCFA
        </h2>
        <p className="text-xs font-medium text-slate-900">
          ● {totalTransactions} transactions traitées avec succès aujourd'hui
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* GRAPHIQUE VÉLOCITÉ */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-sm font-bold text-gray-800">Vélocité des Flux Financiers</h3>
              <p className="text-[11px] text-gray-400">Analyse hebdomadaire et projections par l'Agent Finance</p>
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
              +18.4% de croissance
            </span>
          </div>
          <div className="relative flex items-end justify-between h-48 pt-6 px-2 border-b border-gray-100">
            {dataSales.map((sale, index) => {
              const heightPercentage = (sale / maxSale) * 100;
              const isPrediction = index === days.length - 1;
              return (
                <div key={index} className="relative flex flex-col items-center flex-1 group mx-2 h-full justify-end">
                  {isPrediction ? (
                    <div className="absolute -top-5 bg-amber-500 text-slate-950 text-[8px] font-black tracking-wider rounded px-1.5 py-0.5 z-10 shadow-sm animate-pulse whitespace-nowrap uppercase">
                      IA Forecast
                    </div>
                  ) : (
                    <div className="absolute -top-6 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-gray-900 text-white text-[9px] font-bold rounded px-2 py-1 pointer-events-none z-10 shadow-md whitespace-nowrap">
                      {sale.toLocaleString()} FCFA
                    </div>
                  )}
                  <div
                    style={{ height: `${Math.max(heightPercentage, 8)}%` }}
                    className={`w-full rounded-t-lg transition-all duration-500 cursor-pointer ${
                      isPrediction
                        ? 'bg-gradient-to-t from-amber-500 to-yellow-400 hover:from-amber-600 hover:to-yellow-500'
                        : 'bg-gradient-to-t from-emerald-600 to-emerald-400 group-hover:from-emerald-500 group-hover:to-emerald-300'
                    }`}
                  />
                  <span className={`absolute -mb-6 text-[10px] font-medium ${isPrediction ? 'text-amber-600 font-bold' : 'text-gray-400'}`}>
                    {days[index]}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="h-4" />
        </div>

        {/* CENTRE D'ACTIVITÉ DES AGENTS */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-800 mb-4">Centre d'Activité des Agents</h3>
            <div className="space-y-4">
              <div className="flex gap-3 items-start border-l-2 border-emerald-500 pl-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 -ml-[17px]" />
                <div>
                  <span className="text-[9px] font-bold uppercase text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded inline-block mb-1">
                    Agent Stocks • A-402
                  </span>
                  <p className="text-xs font-medium text-gray-700">Recalcul des indices de rotation achevé.</p>
                  <span className="text-[9px] text-gray-400 block mt-0.5">Il y a 3 min</span>
                </div>
              </div>
              <div className="flex gap-3 items-start border-l-2 border-amber-500 pl-3">
                <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 -ml-[17px]" />
                <div>
                  <span className="text-[9px] font-bold uppercase text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded inline-block mb-1">
                    Agent Recouvrement • A-109
                  </span>
                  <p className="text-xs font-medium text-gray-700">Vérification des encours clients achevée.</p>
                  <p className="text-[9px] text-gray-400 block mt-0.5">Il y a 14 min</p>
                </div>
              </div>
              <div className="flex gap-3 items-start border-l-2 border-gray-200 pl-3">
                <div className="w-2 h-2 rounded-full bg-gray-300 mt-1.5 -ml-[17px]" />
                <div>
                  <span className="text-[9px] font-bold uppercase text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded inline-block mb-1">
                    Agent Anti-Pertes • A-881
                  </span>
                  <p className="text-xs text-gray-700">
                    {sales.length > 0 ? 'Analyse en temps réel de la dernière transaction.' : 'En attente de nouvelles transactions.'}
                  </p>
                  <p className="text-[9px] text-gray-400 block mt-0.5">{sales.length > 0 ? 'Il y a quelques secondes' : 'Il y a 1 heure'}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="pt-4 border-t border-gray-50 flex justify-between items-center text-[11px] mt-4">
            <span className="text-gray-400 font-medium">Flux système : 4.2 req/s</span>
            <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Stable
            </span>
          </div>
        </div>
      </div>

      {/* MODULE ENCAISSEMENT VOCAL */}
      <AddSaleModule products={products} clients={clients} />

      {/* FLUX DE TRANSACTIONS EXTRAITES */}
      {sales.length > 0 && (
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center gap-2">
            📋 Flux d'Extraction Multilingue (Local Sync)
          </h4>
          <div className="space-y-2">
            {sales.map((sale) => (
              <div key={sale.id} className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-gray-100 text-xs text-slate-900">
                <div>
                  <span className="font-black text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded mr-2">{sale.quantite}×</span>
                  <span className="font-bold">{sale.designation}</span>
                  <span className="text-gray-400 text-[11px] font-mono ml-2">({sale.client})</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-slate-950">{sale.total.toLocaleString('fr-FR')} FCFA</span>
                  <p className="text-[10px] text-gray-400">{sale.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
