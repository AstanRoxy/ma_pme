import React, { useState, useEffect } from 'react';

export default function AiCopilot({ products, clients }) {
  const [isDemoRunning, setIsDemoRunning] = useState(false);
  const [demoStep, setDemoStep] = useState(0);
  const [logs, setLogs] = useState([]);

  // Étapes de la démonstration automatique sac de riz
  const runDemoSequence = () => {
    setIsDemoRunning(true);
    setDemoStep(1);
    setLogs([]);
    
    // Étape 1 : Whisper capture de la voix
    setTimeout(() => {
      setLogs(prev => [...prev, "🎙️ [API Whisper] Transcription : 'J'ai vendu 3 sacs de riz à Oumou'"]);
      setDemoStep(2);
    }, 1500);

    // Étape 2 : GPT-4o comprend l'intention
    setTimeout(() => {
      setLogs(prev => [...prev, "🧠 [Agent Superviseur] Intention validée : Vente au comptoir détectée."]);
      setDemoStep(3);
    }, 3000);

    // Étape 3 : Agent Stock diminue la quantité
    setTimeout(() => {
      setLogs(prev => [...prev, "📦 [Agent Stock] Inventaire mis à jour : Sac de riz (-3 unités). Alerte : Seuil critique dans 4 jours !"]);
      setDemoStep(4);
    }, 4500);

    // Étape 4 : Agent Finance calcule le CA
    setTimeout(() => {
      setLogs(prev => [...prev, "💰 [Agent Finance] Flux de trésorerie incrémenté : +52 500 FCFA injectés dans Supabase."]);
      setDemoStep(5);
    }, 6000);

    // Étape 5 : Agent Marketing prépare la suite
    setTimeout(() => {
      setLogs(prev => [...prev, "📢 [Agent Marketing] Campagne de rétention ciblée générée pour les relances WhatsApp."]);
      setDemoStep(6);
      setIsDemoRunning(false);
    }, 7500);
  };

  // Exposer la démo globalement pour que le bouton du Hero puisse la déclencher
  useEffect(() => {
    window.startGlobalAIDemo = runDemoSequence;
    return () => { delete window.startGlobalAIDemo; };
  }, []);

  return (
    <div className="bg-slate-950 rounded-2xl p-6 border border-slate-800 shadow-2xl flex flex-col space-y-6">
      
      {/* Injection des images d'animation d'onde vocale dans les styles globales si non définis */}
      <style>{`
        @keyframes customWave {
          0%, 100% { transform: scaleY(0.3); }
          50% { transform: scaleY(1.3); }
        }
      `}</style>
      
      {/* SECTION INTERFACE VOCALE PREMIUM AVEC ONDE */}
      <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-800 flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[160px]">
        <h3 className="text-slate-200 font-bold text-xs tracking-wider uppercase mb-3">Superviseur Cognitif</h3>
        
        {/* L'Onde de l'IA (S'anime de manière asynchrone avec du pur CSS lors de la démo) */}
        <div className="flex items-center gap-1.5 h-10 my-2">
          {[1, 2, 3, 4, 5, 6, 7].map((bar) => (
            <span 
              key={bar} 
              className={`w-1 rounded-full bg-emerald-400 transition-all duration-300`}
              style={{ 
                height: isDemoRunning ? '32px' : '12px',
                opacity: isDemoRunning ? '1' : '0.3',
                animation: isDemoRunning ? 'customWave 1.2s ease-in-out infinite' : 'none',
                animationDelay: `${bar * 150}ms`
              }}
            />
          ))}
        </div>

        <p className="text-[11px] text-slate-400 max-w-xs mt-2">
          {isDemoRunning ? "Traitement distribué multi-agents..." : "Prêt pour l'écoute ou la démonstration automatique."}
        </p>
      </div>

      {/* PRÉVISION IA FORECAST */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-900/40 border border-slate-800/80 p-3 rounded-xl">
          <span className="text-[10px] text-slate-500 font-semibold uppercase block">IA Forecast Ventes</span>
          <span className="text-base font-bold text-white block mt-1">37 000 CFA <span className="text-emerald-400 text-xs">(+17%)</span></span>
          <span className="text-[9px] text-slate-500">Tendance estimée à 24h</span>
        </div>
        <div className="bg-slate-900/40 border border-slate-800/80 p-3 rounded-xl">
          <span className="text-[10px] text-red-400/80 font-semibold uppercase block">Alerte Rupture</span>
          <span className="text-xs font-bold text-slate-200 block mt-1">Épuisement sous 4j</span>
          <span className="text-[9px] text-red-400/60">Produit : Savon & Riz</span>
        </div>
      </div>

      {/* CONSOLE DES AGENTS EN ACTION (Style technique et épuré) */}
      <div className="space-y-3 bg-slate-900/20 p-4 rounded-xl border border-slate-900">
        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Moniteur d'Exécution Multi-Agents</h4>
        
        <div className="space-y-2.5">
          {/* Agent Stock status */}
          <div className="flex items-center justify-between text-[11px] border-b border-slate-900 pb-1.5">
            <div className="flex items-center gap-2">
              <svg className={`w-4 h-4 transition-colors ${demoStep >= 3 ? 'text-emerald-400' : 'text-slate-500'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m-8-10l8 4m-8-4v10l8 4m0-10V11" />
              </svg>
              <span className="text-slate-300 font-medium">Agent Approvisionnement & Stock</span>
            </div>
            <span className={`font-bold ${demoStep >= 4 ? 'text-emerald-400' : demoStep === 3 ? 'text-amber-400 animate-pulse' : 'text-slate-600'}`}>
              {demoStep >= 4 ? "✓ Analysé" : demoStep === 3 ? "Analyse..." : "En attente"}
            </span>
          </div>

          {/* Agent Finance status */}
          <div className="flex items-center justify-between text-[11px] border-b border-slate-900 pb-1.5">
            <div className="flex items-center gap-2">
              <svg className={`w-4 h-4 transition-colors ${demoStep >= 4 ? 'text-emerald-400' : 'text-slate-500'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-slate-300 font-medium">Agent Analyse Financière</span>
            </div>
            <span className={`font-bold ${demoStep >= 5 ? 'text-emerald-400' : demoStep === 4 ? 'text-amber-400 animate-pulse' : 'text-slate-600'}`}>
              {demoStep >= 5 ? "✓ Évalué" : demoStep === 4 ? "Calculs..." : "En attente"}
            </span>
          </div>

          {/* Agent Marketing status */}
          <div className="flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-2">
              <svg className={`w-4 h-4 transition-colors ${demoStep >= 5 ? 'text-emerald-400' : 'text-slate-500'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
              </svg>
              <span className="text-slate-300 font-medium">Agent Campagne & Marketing</span>
            </div>
            <span className={`font-bold ${demoStep >= 6 ? 'text-emerald-400' : demoStep === 5 ? 'text-amber-400 animate-pulse' : 'text-slate-600'}`}>
              {demoStep >= 6 ? "✓ Campagne Prête" : demoStep === 5 ? "Génération..." : "En attente"}
            </span>
          </div>
        </div>
      </div>

      {/* STREAM DES LOGS TEMPS RÉEL DE LA DÉMO */}
      {logs.length > 0 && (
        <div className="bg-slate-950 border border-slate-800 p-3 rounded-lg font-mono text-[10px] text-emerald-400/90 space-y-1 max-h-[110px] overflow-y-auto">
          {logs.map((log, index) => (
            <div key={index} className="truncate">{log}</div>
          ))}
        </div>
      )}

    </div>
  );
}