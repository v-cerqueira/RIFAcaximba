import { Controller, Post, Body, UseGuards, Get, Request } from '@nestjs/common'
import { AuthService } from './auth.service'
import { UsersService } from '../users/users.service'
import { LocalAuthGuard } from './guards/local-auth.guard'
import { JwtAuthGuard } from './guards/jwt-auth.guard'
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger'

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private usersService: UsersService,
  ) {}

  @Post('login')
  @ApiOperation({ summary: 'Fazer login' })
  @ApiResponse({ status: 200, description: 'Login realizado com sucesso' })
  @ApiResponse({ status: 401, description: 'Credenciais inválidas' })
  async login(@Body() loginDto: { email: string; password: string }) {
    return this.authService.login(loginDto.email, loginDto.password)
  }

  @Post('register')
  @ApiOperation({ summary: 'Registrar usuário admin' })
  @ApiResponse({ status: 201, description: 'Usuário criado com sucesso' })
  async createAdmin(@Body() createAdminDto: { name: string; email: string; password: string; phone: string }) {
    return this.authService.createAdmin(
      createAdminDto.email,
      createAdminDto.password,
      createAdminDto.name,
      createAdminDto.phone,
    )
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  @ApiOperation({ summary: 'Obter perfil do usuário' })
  @ApiResponse({ status: 200, description: 'Perfil retornado com sucesso' })
  getProfile(@Request() req) {
    return req.user
  }
}
