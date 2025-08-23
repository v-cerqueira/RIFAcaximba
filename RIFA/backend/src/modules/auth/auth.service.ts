import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usersService.findByUsername(email);
    if (user && await bcrypt.compare(password, user.password)) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(email: string, password: string) {
    const user = await this.validateUser(email, password);
    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const payload = { email: user.email, sub: user._id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  }

  async createAdmin(email: string, password: string, name: string, phone: string) {
    const hashedPassword = await bcrypt.hash(password, 10);
    return this.usersService.createAdmin({
      email,
      password: hashedPassword,
      name,
      phone,
    });
  }

  async ensureDefaultAdmin() {
    try {
      // Lista de usuários administrativos reais
      const adminUsers = [
        {
          email: 'user_caximba01@rifa.com',
          password: 'Caximba@7421',
          name: 'Usuário Caximba 01',
          phone: '(41) 99999-9999'
        },
        {
          email: 'coreo_team02@rifa.com',
          password: 'Coreo#1958',
          name: 'Equipe Coreográfica 02',
          phone: '(41) 99999-9999'
        },
        {
          email: 'banda_cultural03@rifa.com',
          password: 'Banda*6834',
          name: 'Banda Cultural 03',
          phone: '(41) 99999-9999'
        },
        {
          email: 'dance_project04@rifa.com',
          password: 'Dance!9276',
          name: 'Projeto de Dança 04',
          phone: '(41) 99999-9999'
        }
      ]

      for (const adminUser of adminUsers) {
        const existingUser = await this.usersService.findByUsername(adminUser.email)
        if (!existingUser) {
          await this.createAdmin(
            adminUser.email,
            adminUser.password,
            adminUser.name,
            adminUser.phone
          )
          console.log(`Usuário admin criado: ${adminUser.email}`)
        }
      }
      
      console.log('Todos os usuários administrativos foram verificados/criados')
    } catch (error) {
      console.error('Erro ao criar usuários admin:', error)
    }
  }
}
