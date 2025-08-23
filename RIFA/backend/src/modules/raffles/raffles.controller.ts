import { Controller, Get, Post, Body, Param, Delete, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { RafflesService } from './raffles.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('raffles')
@Controller('raffles')
export class RafflesController {
  constructor(private readonly rafflesService: RafflesService) {}

  @Post()
  @ApiOperation({ summary: 'Criar nova rifa' })
  @ApiResponse({ status: 201, description: 'Rifa criada com sucesso' })
  async create(@Body() createRaffleDto: {
    name: string;
    email: string;
    password: string;
    phone: string;
    title: string;
    description?: string;
    price: number;
    totalTickets: number;
    imageUrl?: string;
  }) {
    try {
      // 1. Criar usuário ou buscar existente
      const user = await this.rafflesService.findOrCreateUser({
        name: createRaffleDto.name,
        email: createRaffleDto.email,
        password: createRaffleDto.password,
        phone: createRaffleDto.phone,
      });

      // 2. Criar registro da rifa
      const raffle = await this.rafflesService.create({
        userId: user._id.toString(),
        title: createRaffleDto.title,
        description: createRaffleDto.description,
        price: createRaffleDto.price,
        totalTickets: createRaffleDto.totalTickets,
        imageUrl: createRaffleDto.imageUrl,
      });

      return {
        success: true,
        message: 'Rifa criada com sucesso!',
        data: {
          raffleId: raffle._id.toString(),
          title: raffle.title || 'Rifa',
          price: raffle.price || 0,
          totalTickets: raffle.totalTickets || 0,
          user: {
            name: user.name,
            email: user.email,
          }
        }
      };

    } catch (error) {
      return {
        success: false,
        message: 'Erro ao criar rifa',
        error: error.message
      };
    }
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Listar todas as rifas (admin)' })
  @ApiResponse({ status: 200, description: 'Lista de rifas retornada com sucesso' })
  findAll() {
    return this.rafflesService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Buscar rifa específica' })
  @ApiResponse({ status: 200, description: 'Rifa encontrada com sucesso' })
  findOne(@Param('id') id: string) {
    return this.rafflesService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Deletar rifa' })
  @ApiResponse({ status: 200, description: 'Rifa deletada com sucesso' })
  remove(@Param('id') id: string) {
    return this.rafflesService.remove(id);
  }

  @UseGuards(JwtAuthGuard)
  @Get('stats/summary')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obter estatísticas das rifas' })
  @ApiResponse({ status: 200, description: 'Estatísticas retornadas com sucesso' })
  getStats() {
    return this.rafflesService.getStats();
  }
}
