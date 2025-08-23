import { Injectable } from '@nestjs/common';
import { SupabaseService } from '../../common/supabase/supabase.service';

@Injectable()
export class RafflesService {
  constructor(private supabase: SupabaseService) {}

  async create(createRaffleDto: any) {
    // Para rifas, vamos usar uma abordagem simplificada
    // já que não temos tabela de rifas separada
    return {
      id: Date.now().toString(),
      ...createRaffleDto,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  async findAll() {
    // Retornar rifa padrão
    return [{
      id: '1',
      title: 'Rifa Padrão',
      description: 'Rifa para o Corpo Coreográfico da Banda Musical do Caximba',
      price: 5.00,
      totalTickets: 1000,
      soldTickets: 0,
      status: 'ACTIVE',
      createdAt: new Date(),
      updatedAt: new Date(),
    }];
  }

  async findOne(id: string) {
    // Retornar rifa padrão
    return {
      id: '1',
      title: 'Rifa Padrão',
      description: 'Rifa para o Corpo Coreográfico da Banda Musical do Caximba',
      price: 5.00,
      totalTickets: 1000,
      soldTickets: 0,
      status: 'ACTIVE',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  async update(id: string, updateRaffleDto: any) {
    // Para rifas, vamos usar uma abordagem simplificada
    return {
      id,
      ...updateRaffleDto,
      updatedAt: new Date(),
    };
  }

  async remove(id: string) {
    // Para rifas, vamos usar uma abordagem simplificada
    return { success: true };
  }

  async generateUniqueNumbers(quantity: number): Promise<string[]> {
    const numbers: string[] = [];
    const usedNumbers = new Set<string>();

    while (numbers.length < quantity) {
      const num = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
      if (!usedNumbers.has(num)) {
        numbers.push(num);
        usedNumbers.add(num);
      }
    }

    return numbers;
  }

  async findOrCreateUser(userData: {
    name: string;
    email: string;
    password: string;
    phone: string;
  }) {
    try {
      let user = await this.supabase.findUserByEmail(userData.email);

      if (!user) {
        user = await this.supabase.createUser({
          ...userData,
          role: 'USER',
        });
      }

      return user;
    } catch (error) {
      // Se der erro, retornar usuário temporário
      return {
        id: Date.now().toString(),
        ...userData,
        role: 'USER',
        createdAt: new Date(),
      };
    }
  }

  async getStats() {
    try {
      const stats = await this.supabase.getSalesStats();
      return {
        totalRaffles: stats.totalSales,
        totalRevenue: stats.totalRevenue,
        activeRaffles: stats.paidSales,
        inactiveRaffles: stats.pendingSales,
      };
    } catch (error) {
      return {
        totalRaffles: 0,
        totalRevenue: 0,
        activeRaffles: 0,
        inactiveRaffles: 0,
      };
    }
  }
}
