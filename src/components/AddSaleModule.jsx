import React, { useState } from 'react';

function parseLocalVoice(text, products, clients) {
  const lower = text.toLowerCase();

  const productKeywords = {
    'huile': 'Huile de Palme (Bouteille 1L)',
    'palme': 'Huile de Palme (Bouteille 1L)',
    'riz': 'Sac de Riz (25kg)',
    'sac': 'Sac de Riz (25kg)',
    'sucre': 'Sucre en Poudre (1kg)',
    'savon': 'Savon de Marseille (Lot de 4)',
    'lait': 'Lait en Poudre (Boîte)',
    'café': 'Café soluble (Sachet)',
    'farine': 'Farine de Blé (5kg)',
    'pâtes': 'Pâtes Alimentaires (Carton)',
    'thé': 'Thé Vert (Boîte)',
    'oil': 'Huile de Palme (Bouteille 1L)',
    'rice': 'Sac de Riz (25kg)',
    'sugar': 'Sucre en Poudre (1kg)',
    'soap': 'Savon de Marseille (Lot de 4)',
    'milk': 'Lait en Poudre (Boîte)',
    'coffee': 'Café soluble (Sachet)',
    'minɛ': 'Huile de Palme (Bouteille 1L)',
    'ɲɔgɔman': 'Sac de Riz (25kg)',
    'sukɔrɔ': 'Sucre en Poudre (1kg)',
  };

  let productName = '';
  for (const [kw, name] of Object.entries(productKeywords)) {
    if (lower.includes(kw)) {
      if (products && products.length > 0) {
        const found = products.find(p =>
          p.name.toLowerCase().includes(kw) || p.name === name
        );
        productName = found ? found.name : name;
      } else {
        productName = name;
      }
      break;
    }
  }

  const qtyPatterns = [
    /(\d+)\s*(?:sac|sacs|unité|unités|bouteille|bouteilles|kg|litre|litres|boîte|boîtes|bag|bags|unit|units)/i,
    /(?:j'ai vendu|vendu|acheté|prend|prendre|sold|bought|take)\s*(\d+)/i,
    /(\d+)\s*(?:de|d'|of)/i,
    /(\d+)/i,
  ];
  let qty = 1;
  for (const p of qtyPatterns) {
    const m = lower.match(p);
    if (m) { qty = parseInt(m[1], 10); break; }
  }

  let clientName = '';
  const clientPatterns = [
    /(?:pour|à|for|to)\s+([a-zA-ZÀ-ÿ\s]{2,30}?)(?:\s+(?:et|et|,|$))/i,
    /(?:pour|à|for|to)\s+([a-zA-ZÀ-ÿ\s]{2,30})/i,
  ];
  for (const p of clientPatterns) {
    const m = lower.match(p);
    if (m) {
      const name = m[1].trim();
      if (clients && clients.length > 0) {
        const found = clients.find(c => c.name.toLowerCase().includes(name.toLowerCase()));
        if (found) { clientName = found.name; break; }
      }
      clientName = name;
      break;
    }
  }

  return { designation: productName, quantite: qty, client: clientName };
}

export default function AddSaleModule({ products = [], clients = [] }) {
  const [productName, setProductName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [selectedClient, setSelectedClient] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [vocalText, setVocalText] = useState('');
  const [isAiPopulated, setIsAiPopulated] = useState(false);

  const handleSubmitSale = (e) => {
    if (e) e.preventDefault();
    if (!productName || !quantity) {
      alert('Veuillez renseigner un produit et une quantité.');
      return;
    }

    const newSale = {
      id: Date.now(),
      designation: productName,
      quantite: parseInt(quantity),
      prixUnitaire: 500,
      total: 500 * parseInt(quantity),
      client: selectedClient || 'Client Anonyme',
      date: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
    };

    const existingSales = JSON.parse(localStorage.getItem('fere_so_sales')) || [];
    existingSales.unshift(newSale);
    localStorage.setItem('fere_so_sales', JSON.stringify(existingSales));
    window.dispatchEvent(new Event('storage_update'));

    alert(`🎉 Vente enregistrée !\n${quantity}× ${productName}`);
    setProductName('');
    setQuantity('');
    setSelectedClient('');
    setVocalText('');
    setIsAiPopulated(false);
  };

  const handleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('La reconnaissance vocale requiert Google Chrome ou Microsoft Edge.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'fr-FR';
    recognition.continuous = false;
    recognition.interimResults = false;

    setIsListening(true);
    recognition.start();

    recognition.onresult = (event) => {
      const speechToText = event.results[0][0].transcript;
      setVocalText(speechToText);
      setIsListening(false);

      const extracted = parseLocalVoice(speechToText, products, clients);
      setProductName(extracted.designation || '');
      setQuantity(extracted.quantite ? String(extracted.quantite) : '');
      setSelectedClient(extracted.client || '');
      setIsAiPopulated(true);
    };

    recognition.onerror = (event) => {
      console.error('Erreur vocale :', event.error);
      setIsListening(false);
    };

    recognition.onend = () => setIsListening(false);
  };

  return (
    <div className="bg-gradient-to-b from-white to-slate-50 border border-slate-200/80 rounded-3xl p-6 shadow-[0_15px_35px_rgba(0,0,0,0.05)] text-slate-900 space-y-4">
      <div className="flex justify-between items-center border-b border-slate-100 pb-3">
        <h3 className="text-sm font-black uppercase tracking-wider text-slate-700 flex items-center gap-2">
          🛒 ENREGISTRER UN NOUVEL ENCAISSEMENT (OMNICANAL)
        </h3>
        <span className="text-[10px] bg-emerald-50 text-emerald-600 font-bold px-2 py-0.5 rounded-full border border-emerald-100">
          ● Agent Vocal Local
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
        <div className="border border-dashed border-slate-200 bg-slate-50/50 p-5 rounded-2xl flex flex-col items-center justify-center text-center space-y-3">
          <button
            type="button"
            onClick={handleVoiceInput}
            className={`w-14 h-14 rounded-full flex items-center justify-center text-xl transition-all shadow-md cursor-pointer ${
              isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 font-bold'
            }`}
          >
            {isListening ? '🛑' : '🎙️'}
          </button>
          <div>
            <p className="text-xs font-black text-slate-800">Saisie Vocale Multi-Langues</p>
            <p className="text-[11px] text-slate-400 max-w-xs mt-1">
              {isListening ? 'Écoute active...' : 'Cliquez et parlez naturellement (Français, Bambara, Dioula...)'}
            </p>
          </div>
          {vocalText && (
            <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-xs font-mono text-emerald-400 shadow-inner w-full text-left">
              📢 « {vocalText} »
            </div>
          )}
          {isAiPopulated && (
            <div className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
              ✅ Données extraites automatiquement — vérifiez puis confirmez
            </div>
          )}
        </div>

        <div className="space-y-3.5 flex flex-col justify-center">
          <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Vérification des Données</p>

          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="text"
              placeholder="Produit..."
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className={`w-full bg-white border p-3 rounded-xl text-xs text-slate-900 focus:outline-none shadow-sm transition-all ${
                isAiPopulated ? 'border-emerald-500 bg-emerald-50/30 font-bold' : 'border-slate-200 focus:border-emerald-500'
              }`}
            />
            <input
              type="number"
              placeholder="Quantité..."
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className={`w-full bg-white border p-3 rounded-xl text-xs text-slate-900 focus:outline-none shadow-sm transition-all ${
                isAiPopulated ? 'border-emerald-500 bg-emerald-50/30 font-bold' : 'border-slate-200 focus:border-emerald-500'
              }`}
            />
          </div>

          <input
            type="text"
            placeholder="Client (optionnel)..."
            value={selectedClient}
            onChange={(e) => setSelectedClient(e.target.value)}
            className={`w-full bg-white border p-3 rounded-xl text-xs text-slate-900 focus:outline-none shadow-sm transition-all ${
              isAiPopulated ? 'border-emerald-500 bg-emerald-50/30 font-bold' : 'border-slate-200 focus:border-emerald-500'
            }`}
          />

          <button
            type="button"
            onClick={handleSubmitSale}
            className="w-full bg-slate-950 hover:bg-slate-900 text-white font-black py-3 rounded-xl text-xs transition-colors shadow-md cursor-pointer"
          >
            Confirmer et Enregistrer la Vente
          </button>
        </div>
      </div>
    </div>
  );
}
