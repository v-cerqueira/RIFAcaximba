import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

export interface CreatePaymentRequest {
  handle: string;
  redirect_url: string;
  webhook_url?: string;
  order_nsu: string;
  customer?: {
    name: string;
    email: string;
    phone_number: string;
  };
  items: Array<{
    quantity: number;
    price: number;
    description: string;
  }>;
}

export interface PaymentResponse {
  url: string;
}

export interface PaymentCheckRequest {
  handle: string;
  order_nsu: string;
  transaction_nsu: string;
  slug: string;
}

export interface PaymentCheckResponse {
  success: boolean;
  paid: boolean;
  amount: number;
  paid_amount: number;
  installments: number;
  capture_method: string;
}

export interface WebhookData {
  invoice_slug: string;
  amount: number;
  paid_amount: number;
  installments: number;
  capture_method: string;
  transaction_nsu: string;
  order_nsu: string;
  receipt_url: string;
  items: any[];
  paid: boolean; // Adicionando propriedade 'paid'
}

@Injectable()
export class InfinitePayService {
  private readonly logger = new Logger(InfinitePayService.name);
  private readonly apiUrl: string;
  private readonly publicKey: string;
  private readonly privateKey: string;

  constructor(private configService: ConfigService) {
    this.apiUrl = 'https://api.infinitepay.io';
    this.publicKey = this.configService.get<string>('INFINITEPAY_PUBLIC_KEY');
    this.privateKey = this.configService.get<string>('INFINITEPAY_PRIVATE_KEY');
    
    // Debug das variáveis de ambiente
    this.logger.log(`INFINITEPAY_PUBLIC_KEY: ${this.publicKey}`);
    this.logger.log(`INFINITEPAY_PRIVATE_KEY: ${this.privateKey ? '***' + this.privateKey.slice(-4) : 'NOT_FOUND'}`);
  }

  async createPaymentLink(paymentData: Omit<CreatePaymentRequest, 'handle'>): Promise<PaymentResponse> {
    try {
      const requestData: CreatePaymentRequest = {
        ...paymentData,
        handle: this.publicKey,
      };

      this.logger.log(`Creating payment link for order: ${paymentData.order_nsu}`);
      this.logger.log(`Request data: ${JSON.stringify(requestData, null, 2)}`);

      const response = await axios.post<PaymentResponse>(
        `${this.apiUrl}/invoices/public/checkout/links`,
        requestData,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      this.logger.log(`Payment link created successfully: ${response.data.url}`);
      return response.data;
    } catch (error) {
      this.logger.error(`Error creating payment link: ${error.message}`);
      if (error.response) {
        this.logger.error(`InfinitePay error response: ${JSON.stringify(error.response.data, null, 2)}`);
        this.logger.error(`Status: ${error.response.status}`);
      }
      throw new Error(`Falha ao criar link de pagamento: ${error.message}`);
    }
  }

  async checkPaymentStatus(checkData: Omit<PaymentCheckRequest, 'handle'>): Promise<PaymentCheckResponse> {
    try {
      const requestData: PaymentCheckRequest = {
        ...checkData,
        handle: this.publicKey,
      };

      this.logger.log(`Checking payment status for transaction: ${checkData.transaction_nsu}`);

      const response = await axios.get<PaymentCheckResponse>(
        `${this.apiUrl}/invoices/public/checkout/links/${checkData.slug}/status`,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      this.logger.log(`Payment status checked successfully: ${JSON.stringify(response.data)}`);
      return response.data;
    } catch (error) {
      this.logger.error(`Error checking payment status: ${error.message}`);
      throw new Error(`Falha ao verificar status do pagamento: ${error.message}`);
    }
  }

  validateWebhookSignature(payload: string, signature: string): boolean {
    // Implementar validação da assinatura do webhook se necessário
    // Por enquanto, retornamos true para desenvolvimento
    return true;
  }
}
