import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const supabaseService = {
  async recordSale(sale) {
    const { data, error } = await supabase
      .from('sales')
      .insert([{
        product_id: sale.productId,
        quantity: sale.quantity,
        client_id: sale.clientId,
        payment_method: sale.paymentMethod,
        total: sale.total,
        created_at: sale.timestamp,
      }])
      .select();
    if (error) throw error;
    return data[0];
  },

  async updateStock(productId, quantitySold) {
    const { data, error } = await supabase
      .from('products')
      .select('stock')
      .eq('name', productId)
      .single();
    if (error) throw error;
    const newStock = data.stock - quantitySold;
    const { error: updateError } = await supabase
      .from('products')
      .update({ stock: newStock })
      .eq('name', productId);
    if (updateError) throw updateError;
    return newStock;
  },

  async addClient(client) {
    const { data, error } = await supabase
      .from('clients')
      .insert([{
        name: client.name,
        phone: client.phone,
        total_debt: 0,
        created_at: new Date().toISOString(),
      }])
      .select();
    if (error) throw error;
    return data[0];
  },

  async deleteClient(clientId) {
    const { error } = await supabase
      .from('clients')
      .delete()
      .eq('id', clientId);
    if (error) throw error;
    return true;
  },

  async getProducts() {
    const { data, error } = await supabase
      .from('products')
      .select('*');
    if (error) throw error;
    return data;
  },

  async getClients() {
    const { data, error } = await supabase
      .from('clients')
      .select('*');
    if (error) throw error;
    return data;
  },
};
