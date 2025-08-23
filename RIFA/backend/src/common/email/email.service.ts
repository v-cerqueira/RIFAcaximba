import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private transporter: nodemailer.Transporter;

  constructor() {
    // Configurar o transporter do nodemailer
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT) || 587,
      secure: false, // true para 465, false para outras portas
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async sendRaffleApprovalEmail(
    customerEmail: string,
    customerName: string,
    raffleTitle: string,
    ticketCodes: string[],
    totalAmount: number,
    quantity: number,
    approvalDate: Date
  ): Promise<boolean> {
    try {
      const emailContent = this.generateRaffleApprovalEmail(
        customerName,
        raffleTitle,
        ticketCodes,
        totalAmount,
        quantity,
        approvalDate
      );

      const mailOptions = {
        from: `"Banda do Caximba" <${process.env.SMTP_USER}>`,
        to: customerEmail,
        subject: `🎵 Sua rifa foi aprovada! - ${raffleTitle}`,
        html: emailContent,
      };

      const result = await this.transporter.sendMail(mailOptions);
      this.logger.log(`Email de aprovação enviado para ${customerEmail}: ${result.messageId}`);
      return true;
    } catch (error) {
      this.logger.error(`Erro ao enviar email de aprovação para ${customerEmail}: ${error.message}`);
      return false;
    }
  }

  private generateRaffleApprovalEmail(
    customerName: string,
    raffleTitle: string,
    ticketCodes: string[],
    totalAmount: number,
    quantity: number,
    approvalDate: Date
  ): string {
    const formattedDate = approvalDate.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const ticketCodesHtml = ticketCodes
      .map(code => `<div style="background-color: #f0f9ff; border: 2px solid #047616; border-radius: 8px; padding: 12px; margin: 8px 0; text-align: center; font-family: monospace; font-size: 18px; font-weight: bold; color: #047616;">${code}</div>`)
      .join('');

    return `
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Rifa Aprovada - Banda do Caximba</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #047616, #3E844C); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .ticket-section { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #047616; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
          .highlight { color: #047616; font-weight: bold; }
          .amount { font-size: 24px; color: #047616; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎵 Banda do Caximba</h1>
            <h2>Sua rifa foi aprovada!</h2>
          </div>
          
          <div class="content">
            <p>Olá <strong>${customerName}</strong>,</p>
            
            <p>Excelente notícia! Sua compra de rifas foi <span class="highlight">aprovada com sucesso</span>! 🎉</p>
            
            <div class="ticket-section">
              <h3>📋 Detalhes da Compra</h3>
              <p><strong>Rifa:</strong> ${raffleTitle}</p>
              <p><strong>Quantidade:</strong> ${quantity} rifa${quantity > 1 ? 's' : ''}</p>
              <p><strong>Valor Total:</strong> <span class="amount">R$ ${totalAmount.toFixed(2).replace('.', ',')}</span></p>
              <p><strong>Data de Aprovação:</strong> ${formattedDate}</p>
            </div>
            
            <div class="ticket-section">
              <h3>🎫 Seus Códigos das Rifas</h3>
              <p>Guarde estes códigos com segurança. Eles são únicos e representam suas rifas:</p>
              ${ticketCodesHtml}
              <p style="font-size: 14px; color: #666; margin-top: 15px;">
                <strong>⚠️ Importante:</strong> Estes códigos são únicos e intransferíveis. 
                Guarde-os em local seguro para o sorteio.
              </p>
            </div>
            
            <div class="ticket-section">
              <h3>🎊 Próximos Passos</h3>
              <ul>
                <li>✅ Sua compra foi processada e aprovada</li>
                <li>🎫 Os códigos das rifas foram gerados</li>
                <li>📅 Aguarde o sorteio oficial</li>
                <li>🏆 Boa sorte no sorteio!</li>
              </ul>
            </div>
            
            <p style="margin-top: 25px;">
              Obrigado por apoiar a <strong>Banda do Caximba</strong>! 
              Sua contribuição é muito importante para nossa comunidade.
            </p>
            
            <p style="margin-top: 20px;">
              Em caso de dúvidas, entre em contato conosco através do email: 
              <a href="mailto:contato@bandadocaximba.com" style="color: #047616;">contato@bandadocaximba.com</a>
            </p>
          </div>
          
          <div class="footer">
            <p>🎵 Banda do Caximba - Fazendo música, construindo sonhos</p>
            <p>Este email foi enviado automaticamente. Não responda a esta mensagem.</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  async testConnection(): Promise<boolean> {
    try {
      await this.transporter.verify();
      this.logger.log('Conexão com servidor de email verificada com sucesso');
      return true;
    } catch (error) {
      this.logger.error(`Erro na conexão com servidor de email: ${error.message}`);
      return false;
    }
  }
}
