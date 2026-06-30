import React, { useState, useEffect } from 'react';

const LANGUAGES = [
  { code: 'fr', label: 'Français', flag: '🇫🇷', desc: 'Langue principale' },
  { code: 'bm', label: 'Bambara', flag: '🇲🇱', desc: 'Langue nationale du Mali' },
  { code: 'en', label: 'English', flag: '🇬🇧', desc: 'International' },
];

const CURRENCIES = ['FCFA (XOF)', 'USD ($)', 'EUR (€)', 'GNF (FG)'];
const THEMES = [
  { id: 'emerald', label: 'Vert Émeraude', color: 'bg-emerald-500' },
  { id: 'blue', label: 'Bleu Ocean', color: 'bg-blue-500' },
  { id: 'purple', label: 'Violet Royal', color: 'bg-purple-500' },
  { id: 'amber', label: 'Ambre Doré', color: 'bg-amber-500' },
];

export default function ParametresSection() {
  const [lang, setLang] = useState(() => localStorage.getItem('fere_lang') || 'fr');
  const [currency, setCurrency] = useState(() => localStorage.getItem('fere_currency') || 'FCFA (XOF)');
  const [theme, setTheme] = useState(() => localStorage.getItem('fere_theme') || 'emerald');
  const [storeName, setStoreName] = useState(() => localStorage.getItem('fere_store') || 'Ma Boutique');
  const [storePhone, setStorePhone] = useState(() => localStorage.getItem('fere_phone') || '');
  const [storeAddress, setStoreAddress] = useState(() => localStorage.getItem('fere_address') || '');
  const [notifStock, setNotifStock] = useState(true);
  const [notifVentes, setNotifVentes] = useState(true);
  const [notifClients, setNotifClients] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem('fere_lang', lang);
    localStorage.setItem('fere_currency', currency);
    localStorage.setItem('fere_theme', theme);
    localStorage.setItem('fere_store', storeName);
    localStorage.setItem('fere_phone', storePhone);
    localStorage.setItem('fere_address', storeAddress);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    if (confirm('Réinitialiser tous les paramètres par défaut ?')) {
      setLang('fr'); setCurrency('FCFA (XOF)'); setTheme('emerald');
      setStoreName('Ma Boutique'); setStorePhone(''); setStoreAddress('');
      localStorage.clear();
    }
  };

  const T = {
    fr: {
      title: 'Paramètres',
      sub: 'Personnalisez votre application',
      store: 'Informations de la boutique',
      name: 'Nom de la boutique',
      phone: 'Téléphone',
      address: 'Adresse',
      language: 'Langue de l\'interface',
      currency: 'Devise',
      appearance: 'Apparence',
      notifications: 'Notifications intelligentes',
      notifStock: 'Alertes rupture de stock',
      notifVentes: 'Alertes baisse des ventes',
      notifClients: 'Rappels clients inactifs',
      save: '✅ Enregistrer les paramètres',
      reset: '🔄 Réinitialiser',
      savedMsg: '✅ Paramètres enregistrés avec succès !',
    },
    bm: {
      title: 'Labɛn cogoya',
      sub: 'I ka baara labɛn',
      store: 'Wologuélen daɲɛgafe',
      name: 'Wologuélen tɔgɔ',
      phone: 'Téléphone',
      address: 'Yɔrɔ',
      language: 'Kan',
      currency: 'Wari cogoya',
      appearance: 'Jigɛ',
      notifications: 'Kunnafoni',
      notifStock: 'Marché kɛnɛma kunnafoni',
      notifVentes: 'Sɔrɔ dɔgɔyara kunnafoni',
      notifClients: 'Jatigi kunnafoni',
      save: '✅ A magatɔ',
      reset: '🔄 Segin dɔlɔn',
      savedMsg: '✅ Labɛn magatɔra !',
    },
    en: {
      title: 'Settings',
      sub: 'Customize your application',
      store: 'Store information',
      name: 'Store name',
      phone: 'Phone',
      address: 'Address',
      language: 'Interface language',
      currency: 'Currency',
      appearance: 'Appearance',
      notifications: 'Smart notifications',
      notifStock: 'Low stock alerts',
      notifVentes: 'Sales drop alerts',
      notifClients: 'Inactive client reminders',
      save: '✅ Save settings',
      reset: '🔄 Reset',
      savedMsg: '✅ Settings saved successfully!',
    },
  };

  const t = T[lang] || T.fr;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">⚙️ {t.title}</h2>
          <p className="text-xs text-slate-500 mt-1">{t.sub}</p>
        </div>
        {saved && (
          <div className="bg-emerald-100 border border-emerald-300 text-emerald-700 text-xs font-bold px-4 py-2 rounded-xl animate-pulse">
            {t.savedMsg}
          </div>
        )}
      </div>

      {/* INFOS BOUTIQUE */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
        <h3 className="text-sm font-black text-slate-800">🏪 {t.store}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">{t.name}</label>
            <input value={storeName} onChange={e => setStoreName(e.target.value)}
              placeholder="Ex : Boutique Awa"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-emerald-400" />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">{t.phone}</label>
            <input value={storePhone} onChange={e => setStorePhone(e.target.value)}
              placeholder="+22370000000"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-emerald-400" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-[11px] font-bold text-slate-600 mb-1">{t.address}</label>
            <input value={storeAddress} onChange={e => setStoreAddress(e.target.value)}
              placeholder="Ex : Bamako Coura, Bamako, Mali"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-emerald-400" />
          </div>
        </div>
      </div>

      {/* LANGUE */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
        <h3 className="text-sm font-black text-slate-800">🌍 {t.language}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {LANGUAGES.map(l => (
            <button key={l.code} onClick={() => setLang(l.code)}
              className={`flex items-center gap-3 p-4 rounded-2xl border-2 text-left transition-all ${
                lang === l.code
                  ? 'border-emerald-400 bg-emerald-50'
                  : 'border-slate-100 bg-slate-50 hover:border-slate-200'
              }`}>
              <span className="text-3xl">{l.flag}</span>
              <div>
                <p className="text-sm font-black text-slate-800">{l.label}</p>
                <p className="text-[11px] text-slate-500">{l.desc}</p>
              </div>
              {lang === l.code && <span className="ml-auto text-emerald-500 font-black">✓</span>}
            </button>
          ))}
        </div>
        {lang === 'bm' && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-[11px] text-amber-700 font-medium">
            🌿 Bambara : Le Bambara sera appliqué à toute l'interface et aux commandes vocales.
          </div>
        )}
      </div>

      {/* DEVISE */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
        <h3 className="text-sm font-black text-slate-800">💱 {t.currency}</h3>
        <div className="flex flex-wrap gap-2">
          {CURRENCIES.map(c => (
            <button key={c} onClick={() => setCurrency(c)}
              className={`px-4 py-2 rounded-xl text-sm font-bold border-2 transition-all ${
                currency === c
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                  : 'border-slate-100 bg-slate-50 text-slate-600 hover:border-slate-200'
              }`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* APPARENCE */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
        <h3 className="text-sm font-black text-slate-800">🎨 {t.appearance}</h3>
        <div className="flex flex-wrap gap-3">
          {THEMES.map(th => (
            <button key={th.id} onClick={() => setTheme(th.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 transition-all ${
                theme === th.id ? 'border-emerald-400 bg-slate-50' : 'border-slate-100 bg-slate-50 hover:border-slate-200'
              }`}>
              <span className={`w-4 h-4 rounded-full ${th.color}`} />
              <span className="text-sm font-bold text-slate-700">{th.label}</span>
              {theme === th.id && <span className="text-emerald-500 font-black text-xs">✓</span>}
            </button>
          ))}
        </div>
      </div>

      {/* NOTIFICATIONS */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
        <h3 className="text-sm font-black text-slate-800">🔔 {t.notifications}</h3>
        <div className="space-y-3">
          {[
            { key: 'stock', label: t.notifStock, value: notifStock, set: setNotifStock, color: 'red' },
            { key: 'ventes', label: t.notifVentes, value: notifVentes, set: setNotifVentes, color: 'amber' },
            { key: 'clients', label: t.notifClients, value: notifClients, set: setNotifClients, color: 'blue' },
          ].map(n => (
            <div key={n.key} className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <span className={`w-2 h-2 rounded-full bg-${n.color}-500`} />
                <p className="text-sm text-slate-700 font-medium">{n.label}</p>
              </div>
              <button
                onClick={() => n.set(!n.value)}
                className={`relative w-11 h-6 rounded-full transition-all ${n.value ? 'bg-emerald-500' : 'bg-slate-200'}`}
              >
                <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${n.value ? 'left-5.5' : 'left-0.5'}`}
                  style={{ left: n.value ? '22px' : '2px' }} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ACTIONS */}
      <div className="flex gap-3">
        <button onClick={handleSave}
          className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black py-4 rounded-xl transition-all shadow-md text-sm">
          {t.save}
        </button>
        <button onClick={handleReset}
          className="px-6 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-4 rounded-xl transition-all text-sm border border-slate-200">
          {t.reset}
        </button>
      </div>

      {/* VERSION */}
      <div className="text-center">
        <p className="text-[11px] text-slate-400">FÈRÈ-SÔ Copilote IA · Version 2.0 · Bamako, Mali</p>
        <p className="text-[10px] text-slate-300 mt-1">Conçu pour les commerçants d'Afrique de l'Ouest</p>
      </div>
    </div>
  );
}
