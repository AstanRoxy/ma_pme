import React, { useState, useEffect } from 'react';
import { supabaseService } from '../lib/supabaseClient';

const DEMO_SALES = [
  { id: 'demo1', productId: 'Sac de Riz (25kg)', quantity: 2, clientId: 'Ibrahim Maïga', paymentMethod: 'cash', total: 35000, timestamp: new Date(Date.now() - 5 * 60000).toISOString() },
  { id: 'demo2', productId: 'Huile de Palme (Bouteille 1L)', quantity: 3, clientId: 'Oumou Coulibaly', paymentMethod: 'mobile', total: 3600, timestamp: new Date(Date.now() - 20 * 60000).toISOString() },
  { id: 'demo3', productId: 'Sucre en Poudre (1kg)', quantity: 5, clientId: 'Client anonyme', paymentMethod: 'cash', total: 3750, timestamp: new Date(Date.now() - 45 * 60000).toISOString() },
  { id: 'demo4', productId: 'Café soluble (Sachet)', quantity: 2, clientId: 'Fatoumata Traoré', paymentMethod: 'cash', total: 3000, timestamp: new Date(Date.now() - 90 * 60000).toISOString() },
];

function formatTime(iso) {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (diff < 1) return 'À l\'instant';
  if (diff < 60) return `Il y a ${diff} min`;
  const h = Math.floor(diff / 60);
  return `Il y a ${h}h`;
}

function printReceipt(sale, products) {
  const product = products.find(p => p.name === sale.productId) || { name: sale.productId, price_cfa: 0 };
  const unitPrice = sale.total / sale.quantity;
  const win = window.open('', '_blank', 'width=400,height=600');
  win.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Reçu FÈRÈ-SÔ</title>
      <style>
        body { font-family: 'Courier New', monospace; font-size: 13px; padding: 20px; max-width: 380px; margin: 0 auto; }
        h1 { text-align: center; font-size: 18px; border-bottom: 2px solid #000; padding-bottom: 10px; }
        .row { display: flex; justify-content: space-between; margin: 6px 0; }
        .total { border-top: 1px solid #000; margin-top: 10px; padding-top: 10px; font-weight: bold; font-size: 15px; }
        .center { text-align: center; }
        .footer { margin-top: 20px; text-align: center; font-size: 11px; color: #666; }
      </style>
    </head>
    <body>
      <h1>🌿 FÈRÈ-SÔ</h1>
      <p class="center">Copilote IA · Commerce de détail</p>
      <hr/>
      <div class="row"><span>Date :</span><span>${new Date(sale.timestamp).toLocaleDateString('fr-FR')}</span></div>
      <div class="row"><span>Heure :</span><span>${new Date(sale.timestamp).toLocaleTimeString('fr-FR')}</span></div>
      <div class="row"><span>Client :</span><span>${sale.clientId || 'Anonyme'}</span></div>
      <div class="row"><span>Paiement :</span><span>${sale.paymentMethod === 'cash' ? 'Espèces' : sale.paymentMethod === 'mobile' ? 'Mobile Money' : 'Crédit'}</span></div>
      <hr/>
      <div class="row"><span>${sale.productId}</span></div>
      <div class="row"><span>${sale.quantity} × ${unitPrice.toLocaleString('fr-FR')} FCFA</span></div>
      <div class="row total"><span>TOTAL :</span><span>${sale.total.toLocaleString('fr-FR')} FCFA</span></div>
      <div class="footer">
        <p>Merci pour votre confiance !</p>
        <p>FÈRÈ-SÔ Copilote IA v2</p>
      </div>
      <script>window.onload = () => { window.print(); }<\/script>
    </body>
    </html>
  `);
  win.document.close();
}

export default function SaleModule({ products, clients, onSaleRecorded, onVoiceCommand }) {
  const [activeTab, setActiveTab] = useState('new');
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedClient, setSelectedClient] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [isProcessing, setIsProcessing] = useState(false);
  const [voiceInput, setVoiceInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('fr-FR');
  const [sales, setSales] = useState([...DEMO_SALES]);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editQty, setEditQty] = useState(1);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('fere_so_sales_v2') || '[]');
    if (stored.length > 0) setSales([...stored, ...DEMO_SALES]);
  }, []);

  const saveSales = (newSales) => {
    const userSales = newSales.filter(s => !s.id.startsWith('demo'));
    localStorage.setItem('fere_so_sales_v2', JSON.stringify(userSales));
    setSales(newSales);
  };

  const languages = [
    { code: 'fr-FR', name: 'Français', flag: '🇫🇷' },
    { code: 'en-US', name: 'English', flag: '🇬🇧' },
    { code: 'bm-ML', name: 'Bambara', flag: '🇲🇱' },
    { code: 'mos-BF', name: 'Moore', flag: '🇧🇫' },
    { code: 'dyu-CI', name: 'Dioula', flag: '🇨🇮' },
  ];

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('La reconnaissance vocale n\'est pas supportée par ce navigateur. Utilisez Chrome ou Edge.');
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = selectedLanguage;
    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setVoiceInput(transcript);
      setIsListening(false);
      parseVoiceCommand(transcript, selectedLanguage);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const parseVoiceCommand = (text, lang) => {
    const lowerText = text.toLowerCase();
    const productKeywords = {
      'fr-FR': {
        'huile': 'Huile de Palme (Bouteille 1L)', 'riz': 'Sac de Riz (25kg)', 'sucre': 'Sucre en Poudre (1kg)',
        'savon': 'Savon de Marseille (Lot de 4)', 'lait': 'Lait en Poudre (Boîte)', 'café': 'Café soluble (Sachet)',
        'palme': 'Huile de Palme (Bouteille 1L)', 'farine': 'Farine de Blé (5kg)', 'pâtes': 'Pâtes Alimentaires (Carton)',
        'thé': 'Thé Vert (Boîte)', 'sachet': 'Café soluble (Sachet)', 'salon': 'Savon de Marseille (Lot de 4)'
      },
      'en-US': {
        'oil': 'Huile de Palme (Bouteille 1L)', 'rice': 'Sac de Riz (25kg)', 'sugar': 'Sucre en Poudre (1kg)',
        'soap': 'Savon de Marseille (Lot de 4)', 'milk': 'Lait en Poudre (Boîte)', 'coffee': 'Café soluble (Sachet)',
        'flour': 'Farine de Blé (5kg)', 'pasta': 'Pâtes Alimentaires (Carton)', 'tea': 'Thé Vert (Boîte)'
      },
      'bm-ML': {
        'minɛ': 'Huile de Palme (Bouteille 1L)', 'ɲɔgɔman': 'Sac de Riz (25kg)', 'sukɔrɔ': 'Sucre en Poudre (1kg)',
        'sabuni': 'Savon de Marseille (Lot de 4)', 'kafe': 'Café soluble (Sachet)', 'fari': 'Farine de Blé (5kg)', 'pasta': 'Pâtes Alimentaires (Carton)', 'ti': 'Thé Vert (Boîte)'
      },
      'mos-BF': {
        'huule': 'Huile de Palme (Bouteille 1L)', 'riiz': 'Sac de Riz (25kg)', 'sükre': 'Sucre en Poudre (1kg)',
        'saboni': 'Savon de Marseille (Lot de 4)', 'kafi': 'Café soluble (Sachet)', 'farin': 'Farine de Blé (5kg)', 'pasta': 'Pâtes Alimentaires (Carton)', 'tè': 'Thé Vert (Boîte)'
      },
      'dyu-CI': {
        'huil': 'Huile de Palme (Bouteille 1L)', 'riz': 'Sac de Riz (25kg)', 'sucre': 'Sucre en Poudre (1kg)',
        'savon': 'Savon de Marseille (Lot de 4)', 'café': 'Café soluble (Sachet)', 'farine': 'Farine de Blé (5kg)', 'pâtes': 'Pâtes Alimentaires (Carton)', 'thé': 'Thé Vert (Boîte)'
      },
    };
    const numbers = {
      'zero': 0, 'un': 1, 'une': 1, 'deux': 2, 'trois': 3, 'quatre': 4, 'cinq': 5, 'six': 6, 'sept': 7, 'huit': 8, 'neuf': 9, 'dix': 10,
      'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10,
      'saba': 7, 'walo': 8, 'nedo': 9, 'fama': 5, 'nè': 2, 'tɔɔrɔ': 3, 'samɛ': 4, 'kɔnɔ': 6,
      'kɔtɔ': 2, 'kɛmɛ': 3, 'nan': 4, 'dugu': 5, 'nɛ': 2
    };
    const qtyPatterns = [
      /(\d+)\s*(?:sac|sacs|unité|unités|bouteille|bouteilles|kg|litre|litres|boîte|boîtes|sachet|sachets)/i,
      /(?:j'ai vendu|vendu|acheté|prend|prendre|i sold|sold|i sold|sold)\s*(\d+)/i,
      /(\d+)\s*(?:de|d'|of)/i,
      /(zero|un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|one|two|three|four|five|six|seven|eight|nine|ten|tɔɔrɔ|kɛnɛ|kɔnɔ|saba|walo)/i
    ];
    let qty = 1;
    for (const pattern of qtyPatterns) {
      const match = lowerText.match(pattern);
      if (match) {
        const rawQty = match[1].toLowerCase();
        qty = Number(rawQty) || numbers[rawQty] || qty;
        break;
      }
    }
    let matchedProductName = '';
    const keywords = productKeywords[lang] || productKeywords['fr-FR'];
    for (const [keyword, productName] of Object.entries(keywords)) {
      if (lowerText.includes(keyword)) {
        const found = products.find(p => p.name.toLowerCase().includes(keyword) || p.name === productName);
        matchedProductName = found ? found.name : productName;
        break;
      }
    }
    let clientId = '';
    const clientPatterns = [/(?:pour|à|client|for|to|à|ni)\s+([a-zA-ZÀ-ÿ\s]+)/i, /(?:chez|à|auprès de)\s+([a-zA-ZÀ-ÿ\s]+)/i];
    for (const pattern of clientPatterns) {
      const match = lowerText.match(pattern);
      if (match) {
        const name = match[1].trim();
        const foundClient = clients.find(c => c.name.toLowerCase().includes(name.toLowerCase()));
        if (foundClient) clientId = foundClient.id;
        break;
      }
    }
    if (matchedProductName) setSelectedProduct(matchedProductName);
    setQuantity(qty);
    if (clientId) setSelectedClient(clientId);
    if (onVoiceCommand) onVoiceCommand();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedProduct || quantity < 1) {
      alert('Veuillez sélectionner un produit et entrer une quantité valide.');
      return;
    }
    setIsProcessing(true);
    const foundProduct = products.find(p => p.name === selectedProduct);
    const price = foundProduct?.price_cfa || foundProduct?.price || 0;
    const clientName = clients.find(c => c.id === selectedClient)?.name || 'Client anonyme';
    const sale = {
      id: `sale_${Date.now()}`,
      productId: selectedProduct,
      quantity,
      clientId: clientName,
      paymentMethod,
      timestamp: new Date().toISOString(),
      total: price * quantity,
    };

    try {
      await supabaseService.recordSale({ ...sale, clientId: selectedClient || null });
      if (foundProduct) {
        await supabaseService.updateStock(foundProduct.name, quantity);
      }
    } catch (error) {
      console.error('Erreur lors de l’enregistrement de la vente :', error);
    }

    const newSales = [sale, ...sales];
    saveSales(newSales);
    if (onSaleRecorded) onSaleRecorded(sale);
    setSelectedProduct('');
    setQuantity(1);
    setSelectedClient('');
    setPaymentMethod('cash');
    setVoiceInput('');
    setIsProcessing(false);
    setActiveTab('history');
  };

  const handleDelete = (id) => {
    if (id.startsWith('demo')) { alert('Impossible de supprimer une vente de démonstration.'); return; }
    if (confirm('Supprimer cette vente ?')) {
      saveSales(sales.filter(s => s.id !== id));
    }
  };

  const handleSaveEdit = (id) => {
    saveSales(sales.map(s => s.id === id ? {
      ...s,
      quantity: editQty,
      total: (s.total / s.quantity) * editQty,
    } : s));
    setEditingId(null);
  };

  const filteredSales = sales.filter(s =>
    s.productId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (s.clientId || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const foundProduct = products.find(p => p.name === selectedProduct);
  const unitPrice = foundProduct?.price_cfa || foundProduct?.price || 0;
  const totalPrice = unitPrice * quantity;

  return (
    <div className="bg-white border border-emerald-200 rounded-3xl shadow-sm overflow-hidden">
      {/* ONGLETS */}
      <div className="flex border-b border-emerald-100 bg-emerald-50/50">
        {[
          { id: 'new', label: '🛒 Nouvelle Vente' },
          { id: 'history', label: `📋 Historique (${sales.length})` },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-3 text-xs font-black uppercase tracking-wide transition-all ${
              activeTab === tab.id
                ? 'bg-white text-emerald-700 border-b-2 border-emerald-500 shadow-sm'
                : 'text-slate-500 hover:text-emerald-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ONGLET : NOUVELLE VENTE */}
      {activeTab === 'new' && (
        <div className="p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black text-slate-800">Enregistrer une Vente</h3>
              <p className="text-xs text-slate-500 mt-1">Manuel ou vocal — IA multilingue</p>
            </div>
            <span className="text-[10px] bg-emerald-100 text-emerald-700 font-bold px-3 py-1 rounded-full border border-emerald-300">
              FR • BM • MO • DJ • EN
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Produit</label>
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="w-full bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-emerald-400 focus:bg-white"
                required
              >
                <option value="">Sélectionner un produit...</option>
                {products.map((product) => (
                  <option key={product.id} value={product.name}>
                    {product.name} — {(product.price_cfa || product.price || 0).toLocaleString('fr-FR')} FCFA
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Quantité</label>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                  className="w-full bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-emerald-400 focus:bg-white"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Client (optionnel)</label>
                <select
                  value={selectedClient}
                  onChange={(e) => setSelectedClient(e.target.value)}
                  className="w-full bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-emerald-400 focus:bg-white"
                >
                  <option value="">Sans client</option>
                  {clients.map((client) => (
                    <option key={client.id} value={client.id}>{client.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Mode de paiement</label>
              <div className="flex gap-2">
                {['cash', 'mobile', 'credit'].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all ${
                      paymentMethod === method
                        ? 'bg-emerald-500 text-white border border-emerald-600'
                        : 'bg-emerald-50 text-slate-600 border border-emerald-200 hover:bg-emerald-100'
                    }`}
                  >
                    {method === 'cash' ? '💵 Espèces' : method === 'mobile' ? '📱 Mobile Money' : '💳 Crédit'}
                  </button>
                ))}
              </div>
            </div>

            {/* COMMANDE VOCALE */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700">🎙️ Commande vocale</label>
                <div className="flex items-center gap-2">
                  <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className="text-[10px] bg-white border border-emerald-200 rounded-lg px-2 py-1 text-slate-700 focus:outline-none"
                  >
                    {languages.map((lang) => (
                      <option key={lang.code} value={lang.code}>{lang.flag} {lang.name}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleVoiceInput}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-emerald-500 text-white hover:bg-emerald-600'
                    }`}
                  >
                    {isListening ? '🔴 Écoute...' : '🎙️ Parler'}
                  </button>
                </div>
              </div>
              {voiceInput && (
                <div className="bg-white border border-emerald-200 rounded-lg p-3">
                  <p className="text-[10px] text-slate-500 font-bold mb-1">Texte reconnu :</p>
                  <p className="text-sm text-slate-700 italic">« {voiceInput} »</p>
                </div>
              )}
              <p className="text-[10px] text-slate-500">Dites : "J'ai vendu 3 sacs de riz pour Ibrahim"</p>
            </div>

            {/* RÉCAPITULATIF */}
            {selectedProduct && (
              <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-4">
                <p className="text-xs font-bold text-slate-700 mb-2">Récapitulatif de la vente</p>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-black text-slate-800">{quantity}× {selectedProduct}</p>
                    <p className="text-[11px] text-slate-500">{unitPrice.toLocaleString('fr-FR')} FCFA/unité</p>
                  </div>
                  <p className="text-xl font-black text-emerald-700">{totalPrice.toLocaleString('fr-FR')} FCFA</p>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black py-4 rounded-xl transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isProcessing ? '⏳ Traitement...' : '✅ Enregistrer la vente'}
            </button>
          </form>
        </div>
      )}

      {/* ONGLET : HISTORIQUE */}
      {activeTab === 'history' && (
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-black text-slate-800">Historique des Ventes</h3>
            <span className="text-[10px] bg-emerald-100 text-emerald-700 font-bold px-3 py-1 rounded-full">
              {sales.length} ventes
            </span>
          </div>

          {/* RECHERCHE */}
          <div className="relative">
            <input
              type="text"
              placeholder="🔍 Rechercher par produit ou client..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-emerald-400 pr-10"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs">✕</button>
            )}
          </div>

          {/* LISTE DES VENTES */}
          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {filteredSales.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <p className="text-3xl mb-2">🔍</p>
                <p className="text-sm font-medium">Aucune vente trouvée</p>
              </div>
            ) : filteredSales.map(sale => (
              <div key={sale.id} className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover:border-emerald-200 transition-all">
                {editingId === sale.id ? (
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <p className="text-xs font-black text-slate-700">{sale.productId}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <label className="text-[11px] text-slate-500">Quantité :</label>
                        <input
                          type="number"
                          min="1"
                          value={editQty}
                          onChange={e => setEditQty(parseInt(e.target.value) || 1)}
                          className="w-20 border border-emerald-200 rounded-lg px-2 py-1 text-xs text-slate-700 focus:outline-none focus:border-emerald-400"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleSaveEdit(sale.id)} className="bg-emerald-500 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg hover:bg-emerald-600 transition-all">✅ Sauver</button>
                      <button onClick={() => setEditingId(null)} className="bg-slate-200 text-slate-700 text-[11px] font-bold px-3 py-1.5 rounded-lg hover:bg-slate-300 transition-all">Annuler</button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xl flex-shrink-0">
                        {sale.paymentMethod === 'cash' ? '💵' : sale.paymentMethod === 'mobile' ? '📱' : '💳'}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-black text-slate-800 truncate">{sale.quantity}× {sale.productId}</p>
                        <p className="text-[11px] text-slate-500">{sale.clientId || 'Anonyme'} · {formatTime(sale.timestamp)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <p className="text-sm font-black text-emerald-700">{sale.total.toLocaleString('fr-FR')} FCFA</p>
                      <button
                        onClick={() => printReceipt(sale, products)}
                        className="w-7 h-7 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-600 flex items-center justify-center text-xs transition-all"
                        title="Imprimer reçu"
                      >🖨️</button>
                      <button
                        onClick={() => { setEditingId(sale.id); setEditQty(sale.quantity); }}
                        className="w-7 h-7 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-600 flex items-center justify-center text-xs transition-all"
                        title="Modifier"
                      >✏️</button>
                      <button
                        onClick={() => handleDelete(sale.id)}
                        className="w-7 h-7 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 flex items-center justify-center text-xs transition-all"
                        title="Supprimer"
                      >🗑️</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
