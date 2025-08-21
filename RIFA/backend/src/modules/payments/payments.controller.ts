import { Controller, Get, Post, Body, Param, Delete, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('payments')
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Listar todos os pagamentos (admin)' })
  @ApiResponse({ status: 200, description: 'Lista de pagamentos retornada com sucesso' })
  findAll() {
    return this.paymentsService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Buscar pagamento específico' })
  @ApiResponse({ status: 200, description: 'Pagamento encontrado com sucesso' })
  findOne(@Param('id') id: string) {
    return this.paymentsService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Deletar pagamento' })
  @ApiResponse({ status: 200, description: 'Pagamento deletado com sucesso' })
  remove(@Param('id') id: string) {
    return this.paymentsService.remove(id);
  }

  @Post('webhooks/infinite-pay')
  @ApiOperation({ summary: 'Webhook da InfinitePay' })
  @ApiResponse({ status: 200, description: 'Webhook processado com sucesso' })
  async handleWebhook(@Body() webhookData: any) {
    try {
      const result = await this.paymentsService.processWebhook(webhookData);
      return result;
    } catch (error) {
      console.error('Webhook error:', error);
      return { success: false, error: error.message };
    }
  }
}
