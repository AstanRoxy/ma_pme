import React, { useState } from 'react';

const CHANNELS = [
  { id: 'whatsapp', label: 'WhatsApp', icon: '📱', color: 'emerald' },
  { id: 'facebook', label: 'Facebook', icon: '📘', color: 'blue' },
  { id: 'sms', label: 'SMS', icon: '💬', color: 'purple' },
];

const OBJECTIVES = [
  { id: 'promo', label: 'Promotion', icon: '🔥', desc: 'Offre spéciale / Réduction' },
  { id: 'attract', label: 'Attirer', icon: '🎯', desc: 'Nouveaux clients' },
  { id: 'loyal', label: 'Fidéliser', icon: '⭐', desc: 'Récompenser les habitués' },
];

const PRODUCTS_OFFER = [
  'Huile + Riz',
  'Savon + Sucre',
  'Riz + Lait',
  'Pack Épicerie Complète',
  'Café + Thé',
];

function generateCampaign(channel, objective, product) {
  const offers = {
    promo: {
      whatsapp: {
        text: `🔥 Promotion Spéciale !\n\n📦 Aujourd'hui seulement :\n${product || 'Huile + Riz'} = -10%\n\n🕕 Passez nous voir avant 18h.\n📍 Chez FÈRÈ-SÔ, votre commerce de confiance.\n\n✅ Disponible en magasin\n\n#Promo #FÈRÈSÔ #MaliCommerce`,
        schedule: 'Aujourd\'hui entre 12h et 14h',
        audience: 'Tous vos clients WhatsApp',
        estimate: '85% de taux d\'ouverture estimé',
      },
      facebook: {
        text: `🛒 OFFRE EXCEPTIONNELLE !\n\n✨ ${product || 'Huile + Riz'} à prix réduit aujourd\'hui !\n\n💰 Économisez 10% sur votre panier\n🏪 En magasin uniquement\n⏰ Offre valable jusqu\'à 18h\n\nTagguez un(e) ami(e) qui en a besoin ! 👇\n\n#Promotion #Commerce #Mali #FÈRÈSÔ`,
        schedule: 'Aujourd\'hui à 13h (heure de pointe)',
        audience: 'Fans de la page + amis d\'amis',
        estimate: '2-3× la portée habituelle',
      },
      sms: {
        text: `FERE-SO: Promo aujourd'hui! ${product || 'Huile+Riz'} -10%. Valable avant 18h. Venez vite! Stop: STOP`,
        schedule: 'Envoi immédiat recommandé',
        audience: 'Tous vos numéros enregistrés',
        estimate: '98% de taux de réception',
      }
    },
    attract: {
      whatsapp: {
        text: `👋 Bonjour !\n\nVous cherchez des produits de qualité à bon prix ?\n\n🏪 Découvrez FÈRÈ-SÔ !\n✅ ${product || 'Riz, Huile, Savon'} et bien plus\n💰 Prix compétitifs garantis\n📍 Venez nous rendre visite\n\n🎁 Premier achat : -5% avec ce message\n\n#Nouveau #Commerce #Mali`,
        schedule: 'Vendredi soir ou samedi matin',
        audience: 'Nouvelles zones de chalandise',
        estimate: '15-20 nouveaux clients potentiels',
      },
      facebook: {
        text: `🌟 Nouveau à FÈRÈ-SÔ !\n\nNous avons tout ce dont vous avez besoin :\n📦 ${product || 'Épicerie complète'}\n💼 Service rapide et fiable\n💰 Meilleurs prix du quartier\n\n📲 Contactez-nous pour commander !\n\n#Découvrez #Nouveau #Commerce #Mali`,
        schedule: 'Mercredi à 18h',
        audience: 'Personnes dans un rayon de 5km',
        estimate: '400-600 personnes atteintes',
      },
      sms: {
        text: `FERE-SO: Nouveau commerce! Epicerie complete, prix competitifs. Venez nous voir ou appelez. Premier achat: -5%! Stop: STOP`,
        schedule: 'Samedi matin 9h',
        audience: 'Liste de prospects',
        estimate: '30% de conversion espérée',
      }
    },
    loyal: {
      whatsapp: {
        text: `⭐ Merci pour votre fidélité !\n\nChère(e) client(e) précieux(se),\n\nVous faites partie de nos meilleurs clients.\nEn guise de remerciement :\n\n🎁 -15% sur votre prochain achat\n✅ Valable toute la semaine\n💌 Montrez ce message en caisse\n\nMerci de nous faire confiance ! 🙏\nÉquipe FÈRÈ-SÔ`,
        schedule: 'Jeudi matin — jour de retour fréquent',
        audience: 'Clients achetant régulièrement',
        estimate: '92% de taux d\'ouverture',
      },
      facebook: {
        text: `💚 À nos clients fidèles !\n\nVous êtes notre force. Merci !\n\n🎁 Offre exclusive fidélité :\n${product || 'Votre produit préféré'} à -15%\nCette semaine seulement\n\nPartagez si vous aimez nos services ! ❤️\n\n#Fidélité #MerciÀVous #FÈRÈSÔ`,
        schedule: 'Jeudi 17h — heure de retour du travail',
        audience: 'Clients ayant aimé ou commenté',
        estimate: '70% de taux d\'engagement',
      },
      sms: {
        text: `FERE-SO: Merci fidelite! -15% sur votre prochain achat cette semaine. Montrez ce SMS en caisse. Merci! Stop: STOP`,
        schedule: 'Jeudi matin',
        audience: 'Clients réguliers (achat mensuel)',
        estimate: '85% de taux de récupération',
      }
    }
  };

  return offers[objective]?.[channel] || {
    text: 'Sélectionnez un canal et un objectif pour générer votre campagne.',
    schedule: '—',
    audience: '—',
    estimate: '—',
  };
}

export default function MarketingCenter({ products }) {
  const [channel, setChannel] = useState('whatsapp');
  const [objective, setObjective] = useState('promo');
  const [selectedProduct, setSelectedProduct] = useState('Huile + Riz');
  const [campaign, setCampaign] = useState(null);
  const [copied, setCopied] = useState(false);

  const availableProducts = products && products.length > 0
    ? products.slice(0, 8).map((product) => product.name)
    : PRODUCTS_OFFER;

  useEffect(() => {
    if ((!selectedProduct || selectedProduct === 'Huile + Riz') && availableProducts.length > 0) {
      setSelectedProduct(availableProducts[0]);
    }
  }, [availableProducts]);

  const handleGenerate = () => {
    const result = generateCampaign(channel, objective, selectedProduct);
    setCampaign(result);
    setCopied(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(campaign.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSend = async () => {
    if (channel === 'whatsapp') {
      window.open(`https://wa.me/?text=${encodeURIComponent(campaign.text)}`, '_blank');
    } else if (channel === 'facebook') {
      // Facebook API - nécessite une configuration avec Facebook Graph API
      const fbShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent('https://facebook.com/fereso')}&quote=${encodeURIComponent(campaign.text)}`;
      window.open(fbShareUrl, '_blank', 'width=600,height=400');
    } else if (channel === 'sms') {
      // SMS via API - nécessite un service comme Twilio
      // Pour la démo, on utilise l'API SMS native du navigateur si disponible
      if ('sms' in navigator) {
        try {
          await navigator.sms.send({
            body: campaign.text,
          });
          alert('✅ SMS envoyé avec succès !');
        } catch (error) {
          console.error('Erreur lors de l\'envoi SMS:', error);
          alert('❌ Erreur lors de l\'envoi SMS. Vérifiez les permissions.');
        }
      } else {
        // Fallback: ouvrir l'application SMS native
        const smsUrl = `sms:?body=${encodeURIComponent(campaign.text)}`;
        window.open(smsUrl, '_blank');
      }
    }
  };

  const activeChannel = CHANNELS.find(c => c.id === channel);
  const channelButtonStyles = {
    whatsapp: 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300',
    facebook: 'bg-blue-950/60 border-blue-500/50 text-blue-300',
    sms: 'bg-purple-950/60 border-purple-500/50 text-purple-300',
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl">📢</span>
          <h2 className="text-xl font-black text-white">Centre Marketing IA</h2>
        </div>
        <p className="text-xs text-slate-400">Créez des campagnes marketing professionnelles en quelques secondes grâce à l'IA.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* PANNEAU DE CONFIGURATION */}
        <div className="space-y-5">
          {/* ÉTAPE 1 : CANAL */}
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-5 space-y-3">
            <h3 className="text-xs font-black text-slate-300 uppercase tracking-wider">Étape 1 — Choisir le canal</h3>
            <div className="grid grid-cols-3 gap-2">
              {CHANNELS.map(ch => (
                <button
                  key={ch.id}
                  onClick={() => setChannel(ch.id)}
                  className={`flex flex-col items-center gap-1.5 py-3 rounded-xl border text-xs font-bold transition-all ${
                    channel === ch.id
                      ? `bg-${ch.color}-950/60 border-${ch.color}-500/50 text-${ch.color}-300`
                      : 'bg-slate-800/50 border-slate-700/30 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <span className="text-xl">{ch.icon}</span>
                  {ch.label}
                </button>
              ))}
            </div>
          </div>

          {/* ÉTAPE 2 : OBJECTIF */}
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-5 space-y-3">
            <h3 className="text-xs font-black text-slate-300 uppercase tracking-wider">Étape 2 — Choisir l'objectif</h3>
            <div className="space-y-2">
              {OBJECTIVES.map(obj => (
                <button
                  key={obj.id}
                  onClick={() => setObjective(obj.id)}
                  className={`w-full flex items-center gap-3 py-3 px-4 rounded-xl border text-xs font-bold transition-all text-left ${
                    objective === obj.id
                      ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300'
                      : 'bg-slate-800/50 border-slate-700/30 text-slate-400 hover:border-slate-600 hover:text-slate-200'
                  }`}
                >
                  <span className="text-base">{obj.icon}</span>
                  <div>
                    <p className="font-black">{obj.label}</p>
                    <p className="text-[10px] opacity-70">{obj.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* ÉTAPE 3 : PRODUIT */}
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-5 space-y-3">
            <h3 className="text-xs font-black text-slate-300 uppercase tracking-wider">Étape 3 — Produit mis en avant</h3>
            <div className="flex flex-wrap gap-2">
              {availableProducts.map(p => (
                <button
                  key={p}
                  onClick={() => setSelectedProduct(p)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-all ${
                    selectedProduct === p
                      ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                      : 'bg-slate-800/50 border-slate-700/30 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* BOUTON GÉNÉRER */}
          <button
            onClick={handleGenerate}
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black py-4 rounded-2xl text-sm transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] hover:scale-[1.01]"
          >
            🚀 Générer la Campagne IA
          </button>
        </div>

        {/* RÉSULTAT DE LA CAMPAGNE */}
        <div className="space-y-4">
          {campaign ? (
            <>
              {/* MESSAGE GÉNÉRÉ */}
              <div className="bg-slate-900/60 border border-emerald-500/20 rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                    <span>{activeChannel?.icon}</span>
                    Message {activeChannel?.label}
                  </h3>
                  <button
                    onClick={handleCopy}
                    className={`text-[11px] font-bold px-3 py-1.5 rounded-xl border transition-all ${
                      copied
                        ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                        : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-emerald-500/30'
                    }`}
                  >
                    {copied ? '✅ Copié !' : '📋 Copier'}
                  </button>
                </div>
                <div className="bg-slate-950/80 rounded-xl p-4 font-mono text-xs text-slate-200 leading-relaxed whitespace-pre-line border border-slate-800/50">
                  {campaign.text}
                </div>
              </div>

              {/* MÉTA-DONNÉES */}
              <div className="grid grid-cols-1 gap-3">
                {[
                  { label: '📅 Meilleur horaire', value: campaign.schedule },
                  { label: '👥 Public cible', value: campaign.audience },
                  { label: '📊 Estimation IA', value: campaign.estimate },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-slate-900/60 border border-slate-700/50 rounded-xl px-4 py-3 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400 font-semibold">{label}</span>
                    <span className="text-[11px] text-white font-bold text-right max-w-[60%]">{value}</span>
                  </div>
                ))}
              </div>

              {/* BOUTON ENVOYER */}
              <button
                onClick={handleSend}
                className="w-full bg-emerald-500 hover:bg-emerald-600 border border-emerald-600 text-white font-bold py-3 rounded-xl text-xs transition-all flex items-center justify-center gap-2"
              >
                <span>{activeChannel?.icon}</span>
                Envoyer via {activeChannel?.label}
              </button>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 border-2 border-dashed border-slate-700/50 rounded-2xl">
              <div className="text-5xl mb-4">📢</div>
              <h3 className="text-sm font-black text-slate-300 mb-2">Votre campagne apparaîtra ici</h3>
              <p className="text-xs text-slate-500 max-w-xs">
                Choisissez un canal, un objectif et un produit, puis cliquez sur "Générer la Campagne IA"
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
