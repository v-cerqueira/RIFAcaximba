import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class PaymentsService {
  constructor(private prisma: PrismaService) {}

  async create(createPaymentDto: {
    raffleId: string;
    amount: number;
    method: string;
  }) {
    return this.prisma.payment.create({
      data: createPaymentDto,
      include: {
        raffle: true,
      },
    });
  }

  async findAll() {
    return this.prisma.payment.findMany({
      include: {
        raffle: {
          include: {
            user: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.payment.findUnique({
      where: { id },
      include: {
        raffle: {
          include: {
            user: true,
          },
        },
      },
    });
  }

  async update(id: string, updatePaymentDto: any) {
    return this.prisma.payment.update({
      where: { id },
      data: updatePaymentDto,
      include: {
        raffle: true,
      },
    });
  }

  async remove(id: string) {
    return this.prisma.payment.delete({
      where: { id },
    });
  }

  async processWebhook(webhookData: any) {
    // Process webhook from InfinitePay
    // This would include validation and updating payment status
    console.log('Processing webhook:', webhookData);
    
    // Update payment status based on webhook data
    if (webhookData.status === 'confirmed') {
      // Update raffle status to paid
      await this.prisma.raffle.update({
        where: { id: webhookData.raffleId },
        data: { status: 'paid' },
      });
    }
    
    return { success: true };
  }
}
