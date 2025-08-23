import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { supabase, initializeSupabase } from '../../lib/supabaseClient';

@Injectable()
export class SupabaseService {
  private readonly logger = new Logger(SupabaseService.name);

  constructor(private configService: ConfigService) {}

  async onModuleInit() {
    try {
      // Inicializar o cliente Supabase
      const supabaseUrl = this.configService.get<string>('SUPABASE_URL');
      const supabaseKey = this.configService.get<string>('SUPABASE_ANON_KEY');

      if (!supabaseUrl || !supabaseKey) {
        throw new Error('SUPABASE_URL e SUPABASE_ANON_KEY são obrigatórios');
      }

      initializeSupabase(supabaseUrl, supabaseKey);
      this.logger.log('✅ Cliente Supabase inicializado');

      // Testar conexão
      const { data, error } = await supabase.from('sales').select('count').limit(1);
      if (error) {
        this.logger.error('❌ Erro ao conectar com Supabase:', error.message);
        throw error;
      }
      this.logger.log('✅ Conectado ao Supabase com sucesso!');
    } catch (error) {
      this.logger.error('❌ Falha na conexão com Supabase:', error.message);
      throw error;
    }
  }

  // Métodos para Sales
  async createSale(saleData: any) {
    const { data, error } = await supabase
      .from('sales')
      .insert(saleData)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async findSaleById(id: string) {
    const { data, error } = await supabase
      .from('sales')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        // No rows returned
        return null;
      }
      throw error;
    }
    return data;
  }

  async findSaleByOrderNsu(orderNsu: string) {
    const { data, error } = await supabase
      .from('sales')
      .select('*')
      .eq('order_nsu', orderNsu)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        // No rows returned
        return null;
      }
      throw error;
    }
    return data;
  }

  async updateSale(id: string, updateData: any) {
    const { data, error } = await supabase
      .from('sales')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async deleteSale(id: string) {
    const { error } = await supabase
      .from('sales')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return { success: true };
  }

  async findSales(filters: any = {}, options: any = {}) {
    let query = supabase.from('sales').select('*');

    // Aplicar filtros se existirem
    if (filters.payment_status) {
      query = query.eq('payment_status', filters.payment_status);
    }

    // Aplicar ordenação
    if (options.sort) {
      if (options.sort.created_at === 'desc') {
        query = query.order('created_at', { ascending: false });
      } else {
        query = query.order('created_at', { ascending: true });
      }
    }

    const { data, error } = await query;

    if (error) throw error;
    return data || [];
  }

  async updateSaleStatus(id: string, status: string) {
    const { data, error } = await supabase
      .from('sales')
      .update({ payment_status: status, updated_at: new Date() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async getAllSales() {
    const { data, error } = await supabase
      .from('sales')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  }

  async getSalesStats() {
    const { data, error } = await supabase
      .from('sales')
      .select('payment_status, total_amount');

    if (error) throw error;
    
    const totalSales = data.length;
    const totalRevenue = data.reduce((sum, sale) => sum + Number(sale.total_amount), 0);
    const paidSales = data.filter(sale => sale.payment_status === 'paid').length;
    const pendingSales = data.filter(sale => sale.payment_status === 'pending').length;

    return {
      totalSales,
      totalRevenue,
      paidSales,
      pendingSales
    };
  }

  // Métodos para Users
  async createUser(userData: any) {
    const { data, error } = await supabase
      .from('users')
      .insert(userData)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async findUserByEmail(email: string) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        // No rows returned
        return null;
      }
      throw error;
    }
    return data;
  }

  async findUserById(id: string) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        // No rows returned
        return null;
      }
      throw error;
    }
    return data;
  }

  async updateUser(id: string, updateData: any) {
    const { data, error } = await supabase
      .from('users')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async deleteUser(id: string) {
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return { success: true };
  }
}
