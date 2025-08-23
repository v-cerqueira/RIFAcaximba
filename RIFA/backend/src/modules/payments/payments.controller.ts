import { Controller, Get, Post, Body, Param, Delete, UseGuards, Patch, HttpException, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { WebhookData } from './infinite-pay.service';

@ApiTags('payments')
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post()
  @ApiOperation({ summary: 'Criar novo pagamento' })
  @ApiResponse({ status: 201, description: 'Pagamento criado com sucesso' })
  async create(@Body() createPaymentDto: {
    userId: string;
    raffleId: string;
    amount: number;
    method: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    quantity: number;
  }) {
    return this.paymentsService.create(createPaymentDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os pagamentos (admin)' })
  @ApiResponse({ status: 200, description: 'Lista de pagamentos retornada com sucesso' })
  findAll() {
    return this.paymentsService.findAll();
  }

  @Get(':id')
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
  async handleWebhook(@Body() webhookData: WebhookData) {
    try {
      const result = await this.paymentsService.processWebhook(webhookData);
      return result;
    } catch (error) {
      console.error('Webhook error:', error);
      return { success: false, error: error.message };
    }
  }

  @Get('simple-stats')
  @ApiOperation({ summary: 'Obter estatísticas simples dos pagamentos' })
  @ApiResponse({ status: 200, description: 'Estatísticas retornadas com sucesso' })
  async getSimpleStats() {
    try {
      const payments = await this.paymentsService.findAll();
      
      const totalPayments = payments.length;
      const paidPayments = payments.filter(p => p.payment_status === 'approved').length;
      const pendingPayments = payments.filter(p => p.payment_status === 'pending').length;
      const totalRevenue = payments
        .filter(p => p.payment_status === 'approved')
        .reduce((sum, p) => sum + (Number(p.total_amount) || 0), 0);

      return {
        totalPayments,
        totalRevenue: Number(totalRevenue.toFixed(2)),
        paidPayments,
        pendingPayments,
      };
    } catch (error) {
      return {
        totalPayments: 0,
        totalRevenue: 0,
        paidPayments: 0,
        pendingPayments: 0,
      };
    }
  }

  @Get('simple-list')
  @ApiOperation({ summary: 'Listar todos os pagamentos de forma simples' })
  @ApiResponse({ status: 200, description: 'Lista de pagamentos retornada com sucesso' })
  async getSimpleList() {
    try {
      const payments = await this.paymentsService.findAll();
      
      return payments.map((payment) => ({
        _id: payment.id,
        customerName: payment.customer_name,
        customerEmail: payment.customer_email,
        customerPhone: payment.customer_phone,
        amount: Number(payment.total_amount),
        status: payment.payment_status?.toUpperCase() || 'PENDING',
        method: payment.payment_method,
        createdAt: payment.created_at,
        quantity: payment.quantity || 1,
      }));
    } catch (error) {
      return [];
    }
  }

  @Get(':id/status')
  @ApiOperation({ summary: 'Verificar status do pagamento' })
  @ApiResponse({ status: 200, description: 'Status do pagamento retornado com sucesso' })
  @ApiResponse({ status: 404, description: 'Pagamento não encontrado' })
  async checkStatus(@Param('id') id: string) {
    try {
      return await this.paymentsService.checkPaymentStatus(id);
    } catch (error) {
      if (error.message === 'Pagamento não encontrado') {
        // Retornar 404 em vez de 500 para pagamentos não encontrados
        throw new HttpException('Pagamento não encontrado', HttpStatus.NOT_FOUND);
      }
      throw error;
    }
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Atualizar status do pagamento' })
  @ApiResponse({ status: 200, description: 'Status atualizado com sucesso' })
  async updateStatus(
    @Param('id') id: string,
    @Body() body: { 
      status: 'APPROVED' | 'REJECTED' | 'CANCELLED';
      notes?: string;
      adminUser?: string;
    }
  ) {
    return this.paymentsService.updatePaymentStatus(id, body.status, body.adminUser, body.notes);
  }

  @Get('export/csv')
  @ApiOperation({ summary: 'Exportar pagamentos em CSV' })
  @ApiResponse({ status: 200, description: 'CSV gerado com sucesso' })
  async exportCSV() {
    const payments = await this.paymentsService.getAllPaymentsWithDetails();
    
    // Gerar CSV
    const csvHeaders = 'Cliente,Nome,Email,Telefone,Rifas,Valor,Status,Método,Data\n';
    const csvRows = payments.map(payment => {
      const date = new Date(payment.createdAt).toLocaleDateString('pt-BR');
      return `"${payment.customerName}","${payment.customerEmail}","${payment.customerPhone}","1","R$ ${payment.amount.toFixed(2).replace('.', ',')}","${payment.status}","${payment.method}","${date}"`;
    }).join('\n');
    
    const csv = csvHeaders + csvRows;
    
    return {
      csv,
      filename: `rifas_${new Date().toISOString().split('T')[0]}.csv`
    };
  }

  @Get('test')
  @ApiOperation({ summary: 'Teste da API' })
  @ApiResponse({ status: 200, description: 'Teste realizado com sucesso' })
  async test() {
    return {
      message: 'API funcionando!',
      timestamp: new Date().toISOString(),
      status: 'ok'
    };
  }

  @Get('test-stats')
  @ApiOperation({ summary: 'Teste das estatísticas' })
  @ApiResponse({ status: 200, description: 'Teste das estatísticas' })
  async testStats() {
    try {
      // Testar diretamente com dados básicos
      const payments = await this.paymentsService.findAll();
      
      const totalPayments = payments.length;
      const paidPayments = payments.filter(p => p.payment_status === 'approved').length;
      const pendingPayments = payments.filter(p => p.payment_status === 'pending').length;
      const totalRevenue = payments
        .filter(p => p.payment_status === 'approved')
        .reduce((sum, p) => sum + (Number(p.total_amount) || 0), 0);

      return {
        success: true,
        data: {
          totalPayments,
          totalRevenue: Number(totalRevenue.toFixed(2)),
          paidPayments,
          pendingPayments,
        }
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  @UseGuards(JwtAuthGuard)
  @Post('test-email')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Testar serviço de email' })
  @ApiResponse({ status: 200, description: 'Email de teste enviado com sucesso' })
  async testEmail() {
    try {
      const testResult = await this.paymentsService.testEmailService();
      return {
        success: true,
        message: 'Serviço de email testado com sucesso',
        data: testResult
      };
    } catch (error) {
      return {
        success: false,
        message: 'Erro ao testar serviço de email',
        error: error.message
      };
    }
  }
}
