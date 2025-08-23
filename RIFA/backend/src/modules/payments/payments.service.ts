import { Injectable, Logger } from '@nestjs/common';
import { SupabaseService } from '../../common/supabase/supabase.service';
import { InfinitePayService, WebhookData } from './infinite-pay.service';
import { EmailService } from '../../common/email/email.service';

@Injectable()
export class PaymentsService {
  private readonly logger = new Logger(PaymentsService.name);
  private readonly loggedErrors = new Set<string>(); // Cache para evitar logs duplicados
  
  constructor(
    private supabase: SupabaseService,
    private infinitePayService: InfinitePayService,
    private emailService: EmailService
  ) {
    // Limpar cache de erros a cada 5 minutos para evitar crescimento indefinido
    setInterval(() => {
      this.loggedErrors.clear();
    }, 5 * 60 * 1000);
  }

  private mapPaymentMethod(method: string) {
    const methodMap = {
      'pix': 'PIX',
      'credit_card': 'CREDIT_CARD',
      'debit_card': 'DEBIT_CARD',
      'bank_transfer': 'BANK_TRANSFER',
    };
    return methodMap[method] || 'PIX';
  }

  async create(createPaymentDto: {
    userId: string;
    raffleId: string;
    amount: number;
    method: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    quantity: number;
  }) {
    try {
      // Se userId é 'temp-user-id', criar/buscar usuário pelo email
      let userId = createPaymentDto.userId;
      if (userId === 'temp-user-id') {
        try {
          let user = await this.supabase.findUserByEmail(createPaymentDto.customerEmail);

          if (!user) {
            user = await this.supabase.createUser({
              email: createPaymentDto.customerEmail,
              name: createPaymentDto.customerName,
              password: 'temp-password', // Password temporária
              role: 'USER',
            });
            userId = user.id.toString();
          } else {
            userId = user.id.toString();
          }
        } catch (error) {
          // Se der erro, usar ID temporário
          userId = Date.now().toString();
        }
      }

      // Se raffleId é 'temp-raffle-id', usar rifa padrão
      let raffleId = createPaymentDto.raffleId;
      if (raffleId === 'temp-raffle-id') {
        raffleId = '1'; // ID da rifa padrão
      }

      // Criar o pagamento no Supabase
      const paymentData = {
        customer_name: createPaymentDto.customerName,
        customer_email: createPaymentDto.customerEmail,
        customer_phone: createPaymentDto.customerPhone,
        raffle_title: 'Rifa Padrão',
        quantity: createPaymentDto.quantity,
        total_amount: createPaymentDto.amount,
        ticket_numbers: [], // Será preenchido depois
        payment_status: 'pending',
        payment_method: this.mapPaymentMethod(createPaymentDto.method),
        order_nsu: Date.now().toString(),
        payment_id: null, // Será preenchido quando o pagamento for processado
        payment_data: null, // Dados do pagamento da plataforma
        approval_notes: null, // Notas de aprovação do admin
        approved_by: null, // Quem aprovou
        approval_date: null, // Data da aprovação
        created_at: new Date(),
        updated_at: new Date(),
      };

      const payment = await this.supabase.createSale(paymentData);

      // Criar link de pagamento na InfinitePay
      const paymentLink = await this.infinitePayService.createPaymentLink({
        redirect_url: `http://localhost:3000/pagamento`,
        webhook_url: `${process.env.BACKEND_URL}/api/payments/webhooks/infinite-pay`,
        order_nsu: payment.id.toString(),
        customer: {
          name: createPaymentDto.customerName,
          email: createPaymentDto.customerEmail,
          phone_number: createPaymentDto.customerPhone,
        },
        items: [
          {
            quantity: createPaymentDto.quantity,
            price: Math.round((createPaymentDto.amount / createPaymentDto.quantity) * 100), // Preço unitário em centavos
            description: `Rifa: Padrão`,
          },
        ],
      });

      // Atualizar o pagamento com o slug da InfinitePay
      await this.supabase.updateSale(payment.id.toString(), { 
        payment_slug: paymentLink.url.split('/').pop(),
        updated_at: new Date()
      });

      return {
        ...payment,
        paymentUrl: paymentLink.url,
      };
    } catch (error) {
      this.logger.error(`Error creating payment: ${error.message}`);
      throw error;
    }
  }

  async findAll() {
    try {
      return await this.supabase.findSales({});
    } catch (error) {
      this.logger.error(`Error in findAll: ${error.message}`);
      console.error('Full error:', error);
      return [];
    }
  }

  async findOne(id: string) {
    return this.supabase.findSaleById(id);
  }

  async update(id: string, updatePaymentDto: any) {
    return this.supabase.updateSale(id, { ...updatePaymentDto, updated_at: new Date() });
  }

  async remove(id: string) {
    return this.supabase.deleteSale(id);
  }

  async processWebhook(webhookData: WebhookData) {
    try {
      this.logger.log(`Processing webhook for order: ${webhookData.order_nsu}`);

      // Buscar o pagamento pelo order_nsu
      const payment = await this.supabase.findSaleById(webhookData.order_nsu);

      if (!payment) {
        this.logger.error(`Payment not found for order: ${webhookData.order_nsu}`);
        return { success: false, message: 'Pedido não encontrado' };
      }

      // Atualizar o pagamento com os dados da InfinitePay
      await this.supabase.updateSale(payment.id.toString(), {
        payment_status: webhookData.paid ? 'approved' : 'rejected',
        transaction_nsu: webhookData.transaction_nsu,
        payment_slug: webhookData.invoice_slug,
        receipt_url: webhookData.receipt_url,
        capture_method: webhookData.capture_method,
        installments: webhookData.installments,
        updated_at: new Date(),
      });

      // Se o pagamento foi aprovado, atualizar a rifa
      if (webhookData.paid) {
        await this.supabase.updateSale(payment.id.toString(), {
          sold_tickets: (payment.sold_tickets || 0) + 1,
          updated_at: new Date(),
        });
      }

      this.logger.log(`Webhook processed successfully for payment: ${payment.id}`);
      return { success: true, message: null };
    } catch (error) {
      this.logger.error(`Error processing webhook: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  async checkPaymentStatus(paymentId: string) {
    try {
      // Tentar buscar por ID primeiro, depois por order_nsu
      let payment;
      try {
        payment = await this.supabase.findSaleById(paymentId);
      } catch (error) {
        // Se não encontrar por ID, tentar por order_nsu
        try {
          payment = await this.supabase.findSaleByOrderNsu(paymentId);
        } catch (orderNsuError) {
          throw new Error('Pagamento não encontrado');
        }
      }

      if (!payment) {
        throw new Error('Pagamento não encontrado');
      }

      // Se o pagamento já foi processado pelo webhook, retornar os dados do banco
      if (payment.payment_status && payment.transaction_nsu && payment.payment_slug) {
        return {
          success: true,
          paid: payment.payment_status === 'approved',
          amount: payment.total_amount * 100, // Converter para centavos para manter compatibilidade
          paid_amount: payment.payment_status === 'approved' ? payment.total_amount * 100 : 0,
          installments: payment.installments || 1,
          capture_method: payment.capture_method || 'pix',
        };
      }

      // Se não foi processado, tentar buscar da InfinitePay usando order_nsu
      try {
        // Buscar por slug se existir
        if (payment.payment_slug) {
                     const status = await this.infinitePayService.checkPaymentStatus({
             order_nsu: payment.id.toString(),
             transaction_nsu: payment.id.toString(), // Usar order_nsu como fallback
             slug: payment.payment_slug,
           });
          return status;
        }
      } catch (infinitePayError) {
        this.logger.warn(`Could not check from InfinitePay: ${infinitePayError.message}`);
      }

      // Se não conseguiu verificar, retornar status pendente
      return {
        success: true,
        paid: false,
        amount: payment.total_amount * 100,
        paid_amount: 0,
        installments: 1,
        capture_method: 'pix',
      };
          } catch (error) {
        // Não logar erro se for apenas "Pagamento não encontrado" - isso é normal
        if (error.message === 'Pagamento não encontrado') {
          // Evitar logs duplicados para o mesmo pagamento
          const errorKey = `payment_not_found_${paymentId}`;
          if (!this.loggedErrors.has(errorKey)) {
            this.loggedErrors.add(errorKey);
            this.logger.debug(`Payment not found: ${paymentId}`);
          }
        } else {
          this.logger.error(`Error checking payment status: ${error.message}`);
        }
        throw error;
      }
  }

  async getStats() {
    try {
      // Usar o método que já funciona
      const allPayments = await this.findAll();
      
      const totalPayments = allPayments.length;
      const paidPayments = allPayments.filter(p => p.payment_status === 'approved').length;
      const pendingPayments = allPayments.filter(p => p.payment_status === 'pending').length;
      const totalRevenue = allPayments
        .filter(p => p.payment_status === 'approved')
        .reduce((sum, p) => sum + (Number(p.total_amount) || 0), 0);

      return {
        totalPayments,
        totalRevenue: Number(totalRevenue.toFixed(2)),
        paidPayments,
        pendingPayments,
      };
    } catch (error) {
      this.logger.error(`Error getting stats: ${error.message}`);
      console.error('Full error:', error);
      return {
        totalPayments: 0,
        totalRevenue: 0,
        paidPayments: 0,
        pendingPayments: 0,
      };
    }
  }

  async getAllPaymentsWithDetails() {
    try {
      // Usar o método que já funciona
      const payments = await this.findAll();
      
      // Retornar pagamentos sem buscar detalhes extras para evitar erros
      const paymentsWithDetails = payments.map((payment) => {
        return {
          _id: payment.id,
          customerName: payment.customer_name,
          customerEmail: payment.customer_email,
          customerPhone: payment.customer_phone,
          amount: Number(payment.total_amount),
          status: payment.payment_status?.toUpperCase() || 'PENDING',
          method: payment.payment_method,
          createdAt: payment.created_at,
          quantity: payment.quantity || 1,
        };
      });

      return paymentsWithDetails;
    } catch (error) {
      this.logger.error(`Error getting payments with details: ${error.message}`);
      console.error('Full error:', error);
      return [];
    }
  }

  private generateUniqueTicketCodes(quantity: number): string[] {
    const codes: string[] = [];
    const usedCodes = new Set<string>();
    
    while (codes.length < quantity) {
      // Gerar código único: RIFA + timestamp + random + sequencial
      const timestamp = Date.now().toString(36);
      const random = Math.random().toString(36).substring(2, 8);
      const sequential = (codes.length + 1).toString().padStart(3, '0');
      const code = `RIFA${timestamp}${random}${sequential}`.toUpperCase();
      
      if (!usedCodes.has(code)) {
        usedCodes.add(code);
        codes.push(code);
      }
    }
    
    return codes;
  }

  async updatePaymentStatus(paymentId: string, status: 'APPROVED' | 'REJECTED' | 'CANCELLED', adminUser?: string, notes?: string) {
    try {
      const payment = await this.supabase.findSaleById(paymentId);
      
      if (!payment) {
        throw new Error('Pagamento não encontrado');
      }

      // Atualizar status do pagamento
      await this.supabase.updateSale(paymentId, { 
          payment_status: status,
          updated_at: new Date(),
          admin_updated_at: new Date(),
          approval_notes: notes || null,
          approved_by: adminUser || null,
          approval_date: status === 'APPROVED' ? new Date() : null,
        });

      // Se foi aprovado, gerar códigos únicos das rifas
      if (status === 'APPROVED') {
        const quantity = payment.quantity || 1;
        const ticketCodes = this.generateUniqueTicketCodes(quantity);
        
        await this.supabase.updateSale(paymentId, {
          ticket_numbers: ticketCodes,
          sold_tickets: quantity,
          updated_at: new Date(),
        });

        this.logger.log(`Generated ${quantity} unique ticket codes for payment ${paymentId}: ${ticketCodes.join(', ')}`);

        // Enviar email de confirmação com os códigos das rifas
        try {
          const emailSent = await this.emailService.sendRaffleApprovalEmail(
            payment.customer_email,
            payment.customer_name,
            payment.raffle_title || 'Rifa Padrão',
            ticketCodes,
            Number(payment.total_amount),
            quantity,
            new Date()
          );

          if (emailSent) {
            this.logger.log(`Email de confirmação enviado com sucesso para ${payment.customer_email}`);
          } else {
            this.logger.warn(`Falha ao enviar email de confirmação para ${payment.customer_email}`);
          }
        } catch (emailError) {
          this.logger.error(`Erro ao enviar email de confirmação: ${emailError.message}`);
          // Não falhar a aprovação se o email falhar
        }
      }

      return { success: true, message: `Status atualizado para ${status}` };
    } catch (error) {
      this.logger.error(`Error updating payment status: ${error.message}`);
      throw error;
    }
  }

  async testEmailService() {
    try {
      // Testar conexão com servidor de email
      const connectionTest = await this.emailService.testConnection();
      
      if (!connectionTest) {
        throw new Error('Falha na conexão com servidor de email');
      }

      // Enviar email de teste
      const testEmailSent = await this.emailService.sendRaffleApprovalEmail(
        'teste@exemplo.com',
        'Usuário Teste',
        'Rifa de Teste',
        ['TEST001', 'TEST002'],
        10.00,
        2,
        new Date()
      );

      return {
        connectionTest: connectionTest,
        testEmailSent: testEmailSent,
        message: 'Serviço de email funcionando corretamente'
      };
    } catch (error) {
      this.logger.error(`Erro no teste do serviço de email: ${error.message}`);
      throw error;
    }
  }
}
