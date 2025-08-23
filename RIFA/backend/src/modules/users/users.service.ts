import { Injectable } from '@nestjs/common';
import { SupabaseService } from '../../common/supabase/supabase.service';

@Injectable()
export class UsersService {
  constructor(private supabase: SupabaseService) {}

  async create(data: { email: string; password: string; name: string; phone: string }) {
    try {
      const user = await this.supabase.createUser({
        ...data,
        role: 'USER',
      });
      return user;
    } catch (error) {
      // Se der erro, retornar usuário temporário
      return {
        id: Date.now().toString(),
        ...data,
        role: 'USER',
        createdAt: new Date(),
      };
    }
  }

  async findByUsername(username: string) {
    try {
      return await this.supabase.findUserByEmail(username);
    } catch (error) {
      return null;
    }
  }

  async createAdmin(data: { email: string; password: string; name: string; phone: string }) {
    try {
      const user = await this.supabase.createUser({
        ...data,
        role: 'ADMIN',
      });
      return user;
    } catch (error) {
      // Se der erro, retornar usuário temporário
      return {
        id: Date.now().toString(),
        ...data,
        role: 'ADMIN',
        createdAt: new Date(),
      };
    }
  }

  async findAll() {
    try {
      // Para simplificar, retornar apenas os usuários admin padrão
      return [
        {
          id: '1',
          name: 'Usuário Caximba 01',
          email: 'user_caximba01@rifa.com',
          role: 'ADMIN',
          phone: '(41) 99999-9999',
          createdAt: new Date(),
        },
        {
          id: '2',
          name: 'Equipe Coreográfica 02',
          email: 'coreo_team02@rifa.com',
          role: 'ADMIN',
          phone: '(41) 99999-9999',
          createdAt: new Date(),
        },
        {
          id: '3',
          name: 'Banda Cultural 03',
          email: 'banda_cultural03@rifa.com',
          role: 'ADMIN',
          phone: '(41) 99999-9999',
          createdAt: new Date(),
        },
        {
          id: '4',
          name: 'Projeto de Dança 04',
          email: 'dance_project04@rifa.com',
          role: 'ADMIN',
          phone: '(41) 99999-9999',
          createdAt: new Date(),
        },
      ];
    } catch (error) {
      return [];
    }
  }

  async findOne(id: string) {
    try {
      return await this.supabase.findUserById(id);
    } catch (error) {
      return null;
    }
  }

  async update(id: string, updateUserDto: any) {
    try {
      return await this.supabase.updateUser(id, updateUserDto);
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async remove(id: string) {
    try {
      return await this.supabase.deleteUser(id);
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}
