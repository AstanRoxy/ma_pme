import React, { useState, useEffect, useRef } from 'react';

// Simulated voice recognition with a full pipeline
export default function VoiceCommand({ products, clients, onVoiceCommand }) {
  const [phase, setPhase] = useState('idle'); // idle | listening | processing | done | error
  const [transcript, setTranscript] = useState('');
  const [result, setResult] = useState(null);
  const [waveActive, setWaveActive] = useState(false);
  const recognitionRef = useRef(null);

  const DEMO_COMMANDS = [
    "Ajoute 20 sacs de riz",
    "J'ai vendu 3 huiles",
    "Quelle est ma meilleure vente ?",
    "Que dois-je commander ?",
  ];

  function processCommand(text) {
    const t = text.toLowerCase();

    if (/ajoute?|reçu|approvisionnement/.test(t)) {
      const qty = (t.match(/(\d+)/) || [])[1] || '10';
      const prod = products.find(p =>
        t.includes(p.name.toLowerCase().split(' ')[0].toLowerCase()) ||
        t.includes(p.name.toLowerCase().split('(')[0].trim().toLowerCase())
      );
      return {
        status: 'success',
        icon: '📦',
        title: 'Stock mis à jour !',
        detail: `+${qty} unités de ${prod?.name || 'produit'} ajoutées au stock.`,
        badge: `Stock: ${(prod?.stock || 0) + parseInt(qty)} unités`,
      };
    }

    if (/vendu?|vente|encaissé?/.test(t)) {
      const qty = parseInt((t.match(/(\d+)/) || [])[1] || '1');
      const prod = products.find(p =>
        t.includes(p.name.toLowerCase().split(' ')[0].toLowerCase()) ||
        t.includes(p.name.toLowerCase().split('(')[0].trim().toLowerCase())
      );
      const total = (prod?.price_cfa || 500) * qty;
      return {
        status: 'success',
        icon: '💰',
        title: 'Vente enregistrée !',
        detail: `${qty}x ${prod?.name || 'article'} → ${total.toLocaleString('fr-FR')} FCFA encaissés.`,
        badge: 'Agent Finance notifié',
      };
    }

    if (/meilleure? vente|top produit|best/.test(t)) {
      const best = [...products].sort((a, b) => b.price_cfa - a.price_cfa)[0];
      return {
        status: 'info',
        icon: '⭐',
        title: 'Votre meilleure vente :',
        detail: `${best?.name} — ${best?.price_cfa?.toLocaleString()} FCFA/unité. Rotation très élevée ce mois-ci.`,
        badge: 'Produit #1 ce mois',
      };
    }

    if (/command|commander|manque|rupture/.test(t)) {
      const critical = products.filter(p => p.stock <= p.threshold);
      return {
        status: 'warning',
        icon: '🛒',
        title: 'Recommandations de commande :',
        detail: critical.length > 0
          ? `${critical.length} produit(s) critique(s) : ${critical.map(p => p.name.split('(')[0]).join(', ')}`
          : 'Tous les stocks sont stables. Prochain réapprovisionnement mercredi.',
        badge: `${critical.length} alertes actives`,
      };
    }

    return {
      status: 'info',
      icon: '🧠',
      title: 'Commande traitée',
      detail: `J'ai analysé : "${text}". Pour de meilleurs résultats, précisez la quantité et le produit.`,
      badge: 'Analyse IA',
    };
  }

  const startListening = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert('La reconnaissance vocale nécessite Google Chrome ou Microsoft Edge.');
      return;
    }

    const recognition = new SR();
    recognitionRef.current = recognition;
    recognition.lang = 'fr-FR';
    recognition.continuous = false;
    recognition.interimResults = false;

    setPhase('listening');
    setWaveActive(true);
    setTranscript('');
    setResult(null);
    recognition.start();

    recognition.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setTranscript(text);
      setPhase('processing');
      setWaveActive(false);

      setTimeout(() => {
        const res = processCommand(text);
        setResult(res);
        setPhase('done');
        if (onVoiceCommand) onVoiceCommand();

        // Text-to-speech response
        if ('speechSynthesis' in window) {
          const utter = new SpeechSynthesisUtterance(res.detail);
          utter.lang = 'fr-FR';
          utter.rate = 0.9;
          window.speechSynthesis.speak(utter);
        }
      }, 1200);
    };

    recognition.onerror = () => {
      setPhase('error');
      setWaveActive(false);
    };
    recognition.onend = () => {
      if (phase === 'listening') setWaveActive(false);
    };
  };

  const runDemo = (cmd) => {
    setPhase('listening');
    setWaveActive(true);
    setTranscript('');
    setResult(null);

    setTimeout(() => {
      setTranscript(cmd);
      setPhase('processing');
      setWaveActive(false);
    }, 800);

    setTimeout(() => {
      const res = processCommand(cmd);
      setResult(res);
      setPhase('done');
    }, 1800);
  };

  const reset = () => {
    setPhase('idle');
    setTranscript('');
    setResult(null);
    setWaveActive(false);
  };

  const statusUI = {
    success: {
      wrapper: 'bg-emerald-50 border-emerald-200',
      title: 'text-emerald-700',
      badge: 'bg-emerald-100 text-emerald-700 border-emerald-300',
    },
    warning: {
      wrapper: 'bg-amber-50 border-amber-200',
      title: 'text-amber-700',
      badge: 'bg-amber-100 text-amber-700 border-amber-300',
    },
    info: {
      wrapper: 'bg-blue-50 border-blue-200',
      title: 'text-blue-700',
      badge: 'bg-blue-100 text-blue-700 border-blue-300',
    },
    error: {
      wrapper: 'bg-red-50 border-red-200',
      title: 'text-red-700',
      badge: 'bg-red-100 text-red-700 border-red-300',
    },
  };

  return (
    <div className="bg-white border border-emerald-200 rounded-3xl p-6 space-y-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-black text-slate-800 flex items-center gap-2">🎤 Commandes Vocales IA</h3>
          <p className="text-[11px] text-slate-500 mt-0.5">Parlez naturellement — l'IA comprend et agit.</p>
        </div>
        {phase !== 'idle' && (
          <button onClick={reset} className="text-[11px] text-slate-500 hover:text-emerald-600 transition-colors">
            Réinitialiser
          </button>
        )}
      </div>

      {/* BOUTON MICRO CENTRAL */}
      <div className="flex flex-col items-center py-6 space-y-4">
        <div className="relative">
          {/* Halos pulsants quand actif */}
          {waveActive && (
            <>
              <div className="absolute inset-0 rounded-full bg-red-500/20 animate-ping scale-150" />
              <div className="absolute inset-0 rounded-full bg-red-500/10 animate-ping scale-200" style={{ animationDelay: '0.3s' }} />
            </>
          )}
          <button
            onClick={phase === 'idle' || phase === 'done' || phase === 'error' ? startListening : undefined}
            disabled={phase === 'processing'}
            className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center text-4xl shadow-2xl transition-all duration-300 ${
              phase === 'listening'
                ? 'bg-red-500 text-white scale-110 shadow-[0_0_40px_rgba(239,68,68,0.5)]'
                : phase === 'processing'
                ? 'bg-amber-500 text-white cursor-wait'
                : phase === 'done'
                ? 'bg-emerald-500 text-white hover:bg-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.4)] cursor-pointer'
                : 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white hover:scale-105 shadow-[0_0_30px_rgba(16,185,129,0.3)] cursor-pointer'
            }`}
          >
            {phase === 'processing' ? '⏳' : phase === 'done' ? '✅' : '🎤'}
          </button>
        </div>

        <div className="text-center">
          <p className={`text-sm font-black transition-all ${
            phase === 'listening' ? 'text-red-600' :
            phase === 'processing' ? 'text-amber-600' :
            phase === 'done' ? 'text-emerald-600' :
            'text-slate-700'
          }`}>
            {phase === 'idle' && 'Appuyez pour parler'}
            {phase === 'listening' && '🔴 Écoute active...'}
            {phase === 'processing' && '⏳ Traitement IA en cours...'}
            {phase === 'done' && '✅ Commande exécutée !'}
            {phase === 'error' && '❌ Erreur de reconnaissance'}
          </p>
          {phase === 'idle' && (
            <p className="text-[11px] text-slate-500 mt-1">Compatible Chrome & Edge</p>
          )}
        </div>

        {/* Onde animation */}
        {waveActive && (
          <div className="flex items-center gap-1 h-8">
            {[...Array(9)].map((_, i) => (
              <div
                key={i}
                className="w-1.5 rounded-full bg-red-400"
                style={{
                  height: `${Math.random() * 24 + 8}px`,
                  animation: 'wave 0.8s ease-in-out infinite',
                  animationDelay: `${i * 80}ms`,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* TRANSCRIPT */}
      {transcript && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-2">📢 Texte reconnu :</p>
          <p className="text-sm font-black text-slate-800 italic">« {transcript} »</p>
        </div>
      )}

      {/* RÉSULTAT */}
      {result && phase === 'done' && (
        <div className={`${statusUI[result.status].wrapper} rounded-2xl p-5 space-y-2`} style={{ animation: 'fadeIn 0.4s ease-in-out' }}>
          <div className="flex items-center gap-2">
            <span className="text-xl">{result.icon}</span>
            <h4 className={`text-sm font-black ${statusUI[result.status].title}`}>{result.title}</h4>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">{result.detail}</p>
          <span className={`inline-block text-[10px] ${statusUI[result.status].badge} font-bold px-3 py-1 rounded-lg`}>
            ✓ {result.badge}
          </span>
        </div>
      )}

      {/* COMMANDES DÉMO */}
      <div>
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-2">Commandes de démo :</p>
        <div className="grid grid-cols-2 gap-2">
          {DEMO_COMMANDS.map((cmd, i) => (
            <button
              key={i}
              onClick={() => runDemo(cmd)}
              className="text-[11px] text-left font-semibold bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 hover:border-emerald-300 text-slate-600 px-3 py-2.5 rounded-xl transition-all"
            >
              🎙️ {cmd}
            </button>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes wave {
          0%, 100% { transform: scaleY(0.5); }
          50% { transform: scaleY(1.5); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
