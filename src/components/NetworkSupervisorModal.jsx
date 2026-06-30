import React from 'react';

export default function NetworkSupervisorModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-[100] p-4 animate-fade-in">
      <div className="bg-[#0b1324] border border-emerald-500/30 w-full max-w-2xl rounded-2xl p-6 shadow-[0_0_50px_rgba(16,185,129,0.15)] relative">
        
        {/* En-tête */}
        <div className="flex justify-between items-center border-b border-slate-800 pb-4">
          <h3 className="text-emerald-400 font-mono font-bold flex items-center gap-2 text-sm sm:text-base">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]"></span>
            🤖 Console d'Orchestration Multi-Agents (FÈRÈ_SÔ v2.0)
          </h3>
          <button 
            onClick={onClose} 
            className="text-slate-400 hover:text-white font-bold transition-colors p-1 text-lg"
          >
            ✕
          </button>
        </div>
        
        {/* Terminal Logs */}
        <div className="mt-5 bg-slate-950 p-4 rounded-xl border border-slate-900 font-mono text-xs text-slate-300 space-y-2.5 h-64 overflow-y-auto shadow-inner">
          <p className="text-slate-500">[16:44:02] <span className="text-blue-400">[Gateway/WS]</span> Canal mobile synchronisé avec succès (App Mobile — Bamako, Mali)</p>
          <p className="text-slate-500">[16:44:15] <span className="text-purple-400">[Agent-Router]</span> Requête reçue de l'Agent Approvisionnement : Scan des seuils critiques effectué.</p>
          <p className="text-emerald-400">[16:45:20] <span className="text-emerald-500">[Sync-Engine]</span> Mutation détectée sur la collection 'sales'. Synchronisation Web-Mobile OK.</p>
          <p className="text-amber-400">[16:46:01] <span className="text-amber-500">[IA-Forecast]</span> Recalcul de l'épuisement des stocks à 4 jours (Produits : Savon & Riz).</p>
          <p className="text-slate-500">[16:48:38] <span className="text-slate-600">[Keep-Alive]</span> Ping système stable (0.4ms) — En attente de flux vocal...</p>
        </div>

        <div className="mt-5 pt-2 border-t border-slate-800/60 flex justify-between items-center text-[10px] font-mono text-slate-500">
          <span>Statut : Écosystème Connecté</span>
          <button 
            onClick={onClose} 
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-4 py-2 rounded-xl text-xs transition-all shadow-[0_0_15px_rgba(16,185,129,0.2)]"
          >
            Fermer le Moniteur
          </button>
        </div>
      </div>
    </div>
  );
}