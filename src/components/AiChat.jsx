import React, { useState, useRef, useEffect } from 'react';

// Moteur de réponses IA simulées
function generateAIResponse(input, products, clients) {
  const text = input.toLowerCase().trim();

  // --- GESTION DU STOCK ---
  if (/ajoute?|reçu|approvisionnement|commande/.test(text)) {
    const qtyMatch = text.match(/(\d+)/);
    const qty = qtyMatch ? parseInt(qtyMatch[1]) : 10;

    const productMatch = products.find(p =>
      text.includes(p.name.toLowerCase().split(' ')[0].toLowerCase()) ||
      text.includes(p.name.toLowerCase().split('(')[0].trim().toLowerCase())
    );
    const prodName = productMatch ? productMatch.name : 'produit';

    if (productMatch) {
      productMatch.stock += qty;
    }
    return {
      text: `✅ **Stock mis à jour !**\n\n+${qty} unités de **${prodName}** ajoutées.\n📦 Nouveau stock : **${productMatch ? productMatch.stock : qty} unités**.\n\n*Enregistrement synchronisé avec la base de données.*`,
      type: 'success',
    };
  }

  // --- VENTE ENREGISTRÉE ---
  if (/vendu?|vente|encaissé?|j'ai vendu/.test(text)) {
    const qtyMatch = text.match(/(\d+)/);
    const qty = qtyMatch ? parseInt(qtyMatch[1]) : 1;
    const productMatch = products.find(p =>
      text.includes(p.name.toLowerCase().split(' ')[0].toLowerCase()) ||
      text.includes(p.name.toLowerCase().split('(')[0].trim().toLowerCase())
    );
    const prodName = productMatch ? productMatch.name : 'article';
    const prix = productMatch ? productMatch.price_cfa * qty : 0;

    return {
      text: `💰 **Vente enregistrée !**\n\n${qty}x **${prodName}** → **${prix.toLocaleString('fr-FR')} FCFA**\n\n📊 Chiffre d'affaires mis à jour.\n📦 Stock diminué de ${qty} unité${qty > 1 ? 's' : ''}.\n\n*Agent Finance a calculé la marge automatiquement.*`,
      type: 'success',
    };
  }

  // --- MEILLEURS CLIENTS ---
  if (/client|meilleur|fidèle|top/.test(text) && /client|acheteur|fidèle/.test(text)) {
    const ranked = [...clients]
      .sort((a, b) => b.total_debt - a.total_debt)
      .slice(0, 3);
    const list = ranked.map((c, i) => `${i + 1}. **${c.name}** — ${c.total_debt.toLocaleString()} FCFA d'encours`).join('\n');
    return {
      text: `👑 **Vos meilleurs clients :**\n\n${list}\n\n⭐ **Fatoumata Traoré** et **Sekou Touré** sont vos clients les plus réguliers (pas de dette).\n\n💡 Conseil IA : Envoyez-leur une offre fidélité cette semaine.`,
      type: 'info',
    };
  }

  // --- ANALYSE DES VENTES BASSE ---
  if (/baisse?|diminue?|moins|pourquoi/.test(text) && /vente|chiffre|revenus?/.test(text)) {
    return {
      text: `📉 **Analyse IA des baisses de ventes :**\n\n• **Cause principale** : Moins de transactions le lundi et mardi (-23%)\n• **Produits touchés** : Sucre en Poudre et Farine de Blé\n• **Facteur externe** : Baisse de fréquentation en début de semaine\n\n💡 **Recommandation IA** :\nLancez une promotion WhatsApp le dimanche soir pour booster le début de semaine.\n\n📅 Prochaine action recommandée : **Aujourd'hui avant 18h**.`,
      type: 'warning',
    };
  }

  // --- RECOMMANDATIONS DE COMMANDE ---
  if (/command|commander|réapprovisionner|acheter|manque/.test(text)) {
    const critical = products.filter(p => p.stock <= p.threshold);
    const list = critical.map(p => `• **${p.name}** — ${p.stock} restants (seuil: ${p.threshold})`).join('\n');
    return {
      text: `🛒 **Recommandations de Commande IA :**\n\n${list || '• Tous les stocks sont stables ✅'}\n\n📈 **Priorité absolue** :\nCommandez l'**Huile de Palme** avant jeudi — épuisement estimé dans 2 jours.\n\n💰 Budget recommandé : **45 000 FCFA** pour couvrir 2 semaines.`,
      type: 'info',
    };
  }

  // --- PRÉVISIONS ---
  if (/prévision|forecast|semaine|prochain/.test(text)) {
    return {
      text: `📅 **Prévisions IA pour cette semaine :**\n\n• 🌾 Sac de Riz → **28 ventes** estimées\n• 🛢️ Huile de Palme → **15 ventes** estimées\n• 🍬 Sucre en Poudre → **9 ventes** estimées\n• 🧼 Savon de Marseille → **12 ventes** estimées\n\n⚡ **Action recommandée** :\nRéapprovisionnement suggéré **mercredi matin** pour éviter toute rupture en fin de semaine.`,
      type: 'forecast',
    };
  }

  // --- RENTABILITÉ ---
  if (/rentable?|marge|bénéfice|profit/.test(text)) {
    const sorted = [...products].sort((a, b) => b.price_cfa - a.price_cfa);
    const top3 = sorted.slice(0, 3).map((p, i) => `${i + 1}. **${p.name.split('(')[0].trim()}** — ${p.price_cfa.toLocaleString()} FCFA/unité`).join('\n');
    return {
      text: `💰 **Analyse de Rentabilité IA :**\n\n${top3}\n\n🏆 **Conclusion** :\nLe **Sac de Riz 25kg** est votre produit le plus rentable en volume d'affaires.\nL'**Huile de Palme** génère la meilleure rotation (vendu tous les 2 jours).\n\n📊 Marge globale estimée ce mois : **+22%**`,
      type: 'info',
    };
  }

  // --- BONJOUR / AIDE ---
  if (/bonjour|salut|aide|help|que peux/.test(text)) {
    return {
      text: `👋 **Bonjour ! Je suis votre Copilote IA FÈRÈ-SÔ.**\n\nVoici ce que je peux faire pour vous :\n\n• *"Ajoute 20 sacs de riz"* → Met à jour le stock\n• *"J'ai vendu 3 huiles"* → Enregistre la vente\n• *"Quels sont mes meilleurs clients ?"* → Classement\n• *"Pourquoi mes ventes baissent ?"* → Analyse\n• *"Que dois-je commander ?"* → Recommandations\n• *"Prévisions de la semaine"* → Forecast IA\n• *"Quels sont mes produits rentables ?"* → Analyse\n\nPosez-moi n'importe quelle question sur votre commerce ! 🚀`,
      type: 'info',
    };
  }

  // --- DÉFAUT ---
  return {
    text: `🤔 J'ai analysé votre demande.\n\nJe comprends que vous parlez de : **"${input}"**\n\nPour mieux vous aider, essayez des formulations comme :\n• *"Ajoute 10 sacs de riz"*\n• *"J'ai vendu 3 huiles"*\n• *"Quels produits dois-je commander ?"*\n• *"Analyse mes ventes"*`,
    type: 'neutral',
  };
}

function formatMessage(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .split('\n')
    .map((line, i) => `<span key="${i}">${line}</span>`)
    .join('<br />');
}

const QUICK_COMMANDS = [
  "Que dois-je commander ?",
  "Quels sont mes meilleurs clients ?",
  "Prévisions de la semaine",
  "Pourquoi mes ventes baissent ?",
  "Quels produits sont rentables ?",
];

export default function AiChat({ products, clients, onCopilotQuery, onVoiceCommand }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'ai',
      text: "Bonjour 👋 Je suis votre **Copilote IA FÈRÈ-SÔ**. Je comprends votre business.\n\nDites-moi ce que vous voulez faire :\n• *\"Ajoute 10 sacs de riz\"*\n• *\"J'ai vendu 3 huiles\"*\n• *\"Que dois-je commander ?\"*",
      type: 'info',
      time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (text) => {
    const msg = text || inputValue.trim();
    if (!msg) return;
    setInputValue('');

    const userMsg = {
      id: Date.now(),
      role: 'user',
      text: msg,
      time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const response = generateAIResponse(msg, products, clients);
      const aiMsg = {
        id: Date.now() + 1,
        role: 'ai',
        text: response.text,
        type: response.type,
        time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, aiMsg]);
      if (onCopilotQuery) onCopilotQuery();
      setIsTyping(false);
    }, 800 + Math.random() * 700);
  };

  const handleVoice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert('Reconnaissance vocale disponible sur Chrome/Edge'); return; }
    const recognition = new SR();
    recognition.lang = 'fr-FR';
    recognition.continuous = false;
    setIsListening(true);
    recognition.start();
    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setInputValue(transcript);
      setIsListening(false);
      if (onVoiceCommand) onVoiceCommand();
      setTimeout(() => handleSend(transcript), 300);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
  };

  const typeBubbleColor = (type) => {
    if (type === 'success') return 'border-l-4 border-emerald-500 bg-emerald-50';
    if (type === 'warning') return 'border-l-4 border-amber-500 bg-amber-50';
    if (type === 'forecast') return 'border-l-4 border-blue-500 bg-blue-50';
    return 'border-l-4 border-slate-300 bg-slate-50';
  };

  return (
    <div className="bg-white border border-emerald-200 rounded-3xl overflow-hidden flex flex-col shadow-lg" style={{ height: '600px' }}>
      {/* HEADER */}
      <div className="px-5 py-4 border-b border-emerald-200 bg-emerald-50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-base shadow-md">🧠</div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white animate-pulse" />
          </div>
          <div>
            <p className="text-sm font-black text-slate-800">Copilote IA</p>
            <p className="text-[10px] text-emerald-600">Actif • Répond en temps réel</p>
          </div>
        </div>
        <span className="text-[10px] bg-emerald-100 text-emerald-700 font-bold px-3 py-1 rounded-full border border-emerald-300">
          Multi-Agents
        </span>
      </div>

      {/* MESSAGES */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} gap-2`}
          >
            {msg.role === 'ai' && (
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-xs flex-shrink-0 mt-1">
                🧠
              </div>
            )}
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-emerald-500 text-white font-semibold rounded-tr-none'
                  : `text-slate-700 rounded-tl-none ${typeBubbleColor(msg.type)}`
              }`}
              dangerouslySetInnerHTML={{ __html: formatMessage(msg.text) }}
            />
            {msg.role === 'user' && (
              <div className="w-7 h-7 rounded-lg bg-slate-200 flex items-center justify-center text-xs flex-shrink-0 mt-1">
                👤
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-2 items-start">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-xs flex-shrink-0">🧠</div>
            <div className="bg-slate-100 border border-slate-200 rounded-2xl rounded-tl-none px-4 py-3 flex gap-1.5 items-center">
              {[0, 1, 2].map(i => (
                <div
                  key={i}
                  className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 150}ms` }}
                />
              ))}
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* QUICK COMMANDS */}
      <div className="px-4 py-2 flex gap-2 overflow-x-auto border-t border-emerald-200 bg-emerald-50">
        {QUICK_COMMANDS.slice(0, 3).map((cmd, i) => (
          <button
            key={i}
            onClick={() => handleSend(cmd)}
            className="flex-shrink-0 text-[10px] font-bold bg-white hover:bg-emerald-100 border border-emerald-200 hover:border-emerald-300 text-slate-600 hover:text-emerald-700 px-3 py-1.5 rounded-xl transition-all"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* INPUT */}
      <div className="p-3 border-t border-emerald-200 bg-white flex gap-2">
        <button
          onClick={handleVoice}
          className={`w-10 h-10 rounded-xl flex items-center justify-center text-base transition-all flex-shrink-0 ${
            isListening
              ? 'bg-red-500 text-white animate-pulse'
              : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border border-emerald-200'
          }`}
        >
          🎙️
        </button>
        <input
          type="text"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder="Ex: J'ai vendu 3 huiles..."
          className="flex-1 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5 text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:border-emerald-400 focus:bg-white"
        />
        <button
          onClick={() => handleSend()}
          className="w-10 h-10 rounded-xl bg-emerald-500 hover:bg-emerald-600 flex items-center justify-center text-white font-bold text-base transition-all flex-shrink-0"
        >
          ➤
        </button>
      </div>
    </div>
  );
}
