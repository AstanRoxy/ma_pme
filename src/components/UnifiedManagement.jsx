import React, { useState } from 'react';
import { supabaseService } from '../lib/supabaseClient';

const CATEGORIES = ['Alimentaire', 'Hygiène', 'Boissons', 'Épices', 'Céréales', 'Huiles', 'Laitier', 'Autre'];

function ProductForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || {
    name: '', category: 'Alimentaire', stock: 1,
    price_buy: 0, price_cfa: 0, threshold: 5, expiry: '',
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  return (
    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 space-y-3">
      <h4 className="text-sm font-black text-slate-800">{initial ? '✏️ Modifier le produit' : '➕ Nouveau produit'}</h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">Désignation *</label>
          <input value={form.name} onChange={e => set('name', e.target.value)}
            placeholder="Ex : Sac de Riz (25kg)"
            className="w-full bg-white border border-emerald-200 rounded-xl px-3 py-2 text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:border-emerald-400" />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">Catégorie</label>
          <select value={form.category} onChange={e => set('category', e.target.value)}
            className="w-full bg-white border border-emerald-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-emerald-400">
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">Quantité en stock *</label>
          <input type="number" min="0" value={form.stock} onChange={e => set('stock', parseInt(e.target.value) || 0)}
            className="w-full bg-white border border-emerald-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-emerald-400" />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">Seuil d'alerte</label>
          <input type="number" min="0" value={form.threshold} onChange={e => set('threshold', parseInt(e.target.value) || 0)}
            className="w-full bg-white border border-emerald-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-emerald-400" />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">Prix d'achat (FCFA)</label>
          <input type="number" min="0" value={form.price_buy} onChange={e => set('price_buy', parseInt(e.target.value) || 0)}
            className="w-full bg-white border border-emerald-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-emerald-400" />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">Prix de vente (FCFA) *</label>
          <input type="number" min="0" value={form.price_cfa} onChange={e => set('price_cfa', parseInt(e.target.value) || 0)}
            className="w-full bg-white border border-emerald-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-emerald-400" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-[11px] font-bold text-slate-600 mb-1">Date d'expiration (optionnel)</label>
          <input type="date" value={form.expiry || ''} onChange={e => set('expiry', e.target.value)}
            className="w-full bg-white border border-emerald-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-emerald-400" />
        </div>
      </div>
      <div className="flex gap-2 pt-1">
        <button onClick={() => { if (!form.name || !form.price_cfa) { alert('Nom et prix de vente obligatoires.'); return; } onSave(form); }}
          className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-bold py-2.5 rounded-xl transition-all">
          ✅ {initial ? 'Enregistrer' : 'Ajouter le produit'}
        </button>
        <button onClick={onCancel}
          className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 text-[11px] font-bold py-2.5 rounded-xl transition-all">
          Annuler
        </button>
      </div>
    </div>
  );
}

export default function UnifiedManagement({ products, clients, sendWhatsAppReminder, onProductsChange }) {
  const [activeTab, setActiveTab] = useState('inventory');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [localProducts, setLocalProducts] = useState(products);
  const [searchProd, setSearchProd] = useState('');

  const updateProducts = (newList) => {
    setLocalProducts(newList);
    if (onProductsChange) onProductsChange(newList);
  };

  const handleAddProduct = async (form) => {
    const newProduct = {
      id: `prod_${Date.now()}`,
      name: form.name,
      category: form.category,
      stock: form.stock,
      price_buy: form.price_buy,
      price_cfa: form.price_cfa,
      threshold: form.threshold,
      expiry: form.expiry || null,
    };
    updateProducts([...localProducts, newProduct]);
    setShowAddForm(false);
    alert('✅ Produit ajouté avec succès !');
  };

  const handleEditProduct = async (form) => {
    const updated = localProducts.map(p => p.id === editingProduct.id ? { ...p, ...form } : p);
    updateProducts(updated);
    setEditingProduct(null);
    alert('✅ Produit modifié avec succès !');
  };

  const handleDeleteProduct = (id) => {
    if (confirm('Supprimer ce produit du catalogue ?')) {
      updateProducts(localProducts.filter(p => p.id !== id));
    }
  };

  const displayProducts = localProducts.length > 0 ? localProducts : products;
  const filteredProducts = displayProducts.filter(p =>
    p.name.toLowerCase().includes(searchProd.toLowerCase()) ||
    (p.category || '').toLowerCase().includes(searchProd.toLowerCase())
  );
  const criticalProducts = displayProducts.filter(p => p.stock <= (p.threshold || 5));

  const isExpiringSoon = (expiry) => {
    if (!expiry) return false;
    const days = Math.ceil((new Date(expiry) - new Date()) / (1000 * 60 * 60 * 24));
    return days <= 7 && days >= 0;
  };
  const isExpired = (expiry) => {
    if (!expiry) return false;
    return new Date(expiry) < new Date();
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">

      {/* EN-TÊTE AVEC ONGLETS */}
      <div className="border-b border-gray-100 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50/50">
        <div>
          <h3 className="text-sm font-bold text-gray-800">Console de Supervision Métier</h3>
          <p className="text-[11px] text-gray-400">Registre synchronisé · {displayProducts.length} produits · {clients.length} clients</p>
        </div>
        <div className="flex bg-gray-100 p-1 rounded-xl self-start sm:self-auto flex-wrap gap-1">
          {[
            { id: 'inventory', label: '📦 Inventaire' },
            { id: 'products', label: '⚙️ Produits' },
            { id: 'debts', label: '👥 Dettes' },
          ].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === tab.id ? 'bg-white text-emerald-700 shadow-xs' : 'text-gray-500 hover:text-gray-900'
              }`}>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ALERTES IA STOCK */}
      {criticalProducts.length > 0 && (
        <div className="mx-4 mt-4 bg-red-50 border border-red-200 rounded-xl p-3 flex items-start gap-2">
          <span className="text-red-500 text-base mt-0.5">⚠️</span>
          <div>
            <p className="text-xs font-black text-red-700">Alerte IA — Rupture imminente :</p>
            <p className="text-[11px] text-red-600 mt-0.5">
              {criticalProducts.map(p => p.name.split('(')[0].trim()).join(', ')} — Commandez immédiatement.
            </p>
          </div>
        </div>
      )}

      {/* ONGLET : INVENTAIRE (lecture seule, vue rapide) */}
      {activeTab === 'inventory' && (
        <div className="overflow-x-auto mt-2">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-xs text-gray-400 uppercase font-bold bg-gray-50/20">
                <th className="py-3 px-6">Désignation du Produit</th>
                <th className="py-3 px-4 text-center">Stock</th>
                <th className="py-3 px-4 text-center hidden md:table-cell">Catégorie</th>
                <th className="py-3 px-4 text-right">Prix Vente</th>
                <th className="py-3 px-6 text-right">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {displayProducts.map((product) => {
                const isCritical = product.stock <= (product.threshold || 5);
                const expiringS = isExpiringSoon(product.expiry);
                const expired = isExpired(product.expiry);
                return (
                  <tr key={product.id} className="hover:bg-gray-50/30 transition-colors">
                    <td className="py-3.5 px-6 font-medium text-gray-900">
                      {product.name}
                      {expired && <span className="ml-2 text-[10px] bg-red-100 text-red-600 font-bold px-1.5 py-0.5 rounded">Expiré</span>}
                      {expiringS && !expired && <span className="ml-2 text-[10px] bg-amber-100 text-amber-600 font-bold px-1.5 py-0.5 rounded">Expire bientôt</span>}
                    </td>
                    <td className="py-3.5 px-4 text-center font-bold text-gray-700">{product.stock}</td>
                    <td className="py-3.5 px-4 text-center hidden md:table-cell">
                      <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded-full">
                        {product.category || 'Alimentaire'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right font-semibold text-emerald-600">
                      {Number(product.price_cfa).toLocaleString()} FCFA
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        isCritical ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                      }`}>
                        {isCritical && <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />}
                        {!isCritical && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                        {isCritical ? 'Rupture Proche' : 'Stock Stable'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* ONGLET : GESTION PRODUITS (CRUD) */}
      {activeTab === 'products' && (
        <div className="p-4 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <input
              type="text"
              placeholder="🔍 Rechercher un produit..."
              value={searchProd}
              onChange={e => setSearchProd(e.target.value)}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-700 focus:outline-none focus:border-emerald-400"
            />
            <button
              onClick={() => { setShowAddForm(!showAddForm); setEditingProduct(null); }}
              className="flex-shrink-0 bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-bold px-4 py-2 rounded-xl transition-all"
            >
              ➕ Ajouter
            </button>
          </div>

          {showAddForm && !editingProduct && (
            <ProductForm onSave={handleAddProduct} onCancel={() => setShowAddForm(false)} />
          )}

          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {filteredProducts.map(product => {
              const isCritical = product.stock <= (product.threshold || 5);
              const margin = product.price_buy > 0
                ? Math.round(((product.price_cfa - product.price_buy) / product.price_cfa) * 100)
                : null;
              return (
                <div key={product.id}>
                  {editingProduct?.id === product.id ? (
                    <ProductForm initial={editingProduct} onSave={handleEditProduct} onCancel={() => setEditingProduct(null)} />
                  ) : (
                    <div className="bg-white border border-slate-100 rounded-xl p-4 hover:border-emerald-200 transition-all shadow-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="text-xs font-black text-slate-800">{product.name}</p>
                            <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-1.5 py-0.5 rounded-full">
                              {product.category || 'Alimentaire'}
                            </span>
                            {isCritical && (
                              <span className="text-[10px] bg-red-100 text-red-600 font-bold px-1.5 py-0.5 rounded-full animate-pulse">
                                ⚠️ Stock faible
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-4 mt-2 flex-wrap">
                            <span className="text-[11px] text-slate-500">📦 Stock : <strong className="text-slate-700">{product.stock}</strong></span>
                            <span className="text-[11px] text-slate-500">💵 Vente : <strong className="text-emerald-600">{Number(product.price_cfa).toLocaleString()} FCFA</strong></span>
                            {product.price_buy > 0 && (
                              <span className="text-[11px] text-slate-500">🛒 Achat : <strong className="text-slate-700">{Number(product.price_buy).toLocaleString()} FCFA</strong></span>
                            )}
                            {margin !== null && (
                              <span className={`text-[11px] font-bold ${margin > 20 ? 'text-emerald-600' : 'text-amber-600'}`}>
                                Marge : {margin}%
                              </span>
                            )}
                            {product.expiry && (
                              <span className={`text-[11px] ${isExpired(product.expiry) ? 'text-red-600 font-bold' : isExpiringSoon(product.expiry) ? 'text-amber-600 font-bold' : 'text-slate-500'}`}>
                                📅 Expire : {new Date(product.expiry).toLocaleDateString('fr-FR')}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-1.5 flex-shrink-0">
                          <button
                            onClick={() => { setEditingProduct(product); setShowAddForm(false); }}
                            className="w-8 h-8 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-600 flex items-center justify-center text-xs transition-all"
                            title="Modifier"
                          >✏️</button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 flex items-center justify-center text-xs transition-all"
                            title="Supprimer"
                          >🗑️</button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ONGLET : DETTES CLIENTS */}
      {activeTab === 'debts' && (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-xs text-gray-400 uppercase font-bold bg-gray-50/20">
                <th className="py-3 px-6">Identité Client</th>
                <th className="py-3 px-4">Contact</th>
                <th className="py-3 px-4 text-right">Encours</th>
                <th className="py-3 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {clients.map((client) => (
                <tr key={client.id} className="hover:bg-gray-50/30 transition-colors">
                  <td className="py-3.5 px-6 font-medium text-gray-900">{client.name}</td>
                  <td className="py-3.5 px-4 text-gray-500 font-mono text-xs">{client.phone || 'Non renseigné'}</td>
                  <td className="py-3.5 px-4 text-right font-bold text-red-600">
                    {Number(client.total_debt).toLocaleString()} FCFA
                  </td>
                  <td className="py-3.5 px-6 text-right">
                    {Number(client.total_debt) > 0 ? (
                      <button
                        onClick={() => sendWhatsAppReminder(client.phone, client.name, client.total_debt)}
                        className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl shadow-xs transition-all cursor-pointer"
                      >
                        📱 Relancer Client
                      </button>
                    ) : (
                      <span className="text-xs text-gray-400 font-medium">Aucun encours</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
