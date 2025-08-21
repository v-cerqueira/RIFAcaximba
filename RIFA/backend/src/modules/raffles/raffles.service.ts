import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class RafflesService {
  constructor(private prisma: PrismaService) {}

  async create(createRaffleDto: {
    userId: string;
    numbers: string[];
    quantity: number;
    totalValue: number;
    status: string;
  }) {
    return this.prisma.raffle.create({
      data: createRaffleDto,
      include: {
        user: true,
      },
    });
  }

  async findAll() {
    return this.prisma.raffle.findMany({
      include: {
        user: true,
        payment: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.raffle.findUnique({
      where: { id },
      include: {
        user: true,
        payment: true,
      },
    });
  }

  async update(id: string, updateRaffleDto: any) {
    return this.prisma.raffle.update({
      where: { id },
      data: updateRaffleDto,
      include: {
        user: true,
        payment: true,
      },
    });
  }

  async remove(id: string) {
    return this.prisma.raffle.delete({
      where: { id },
    });
  }

  async generateUniqueNumbers(quantity: number): Promise<string[]> {
    const numbers: string[] = [];
    const usedNumbers = new Set<string>();

    // Get all existing numbers from database
    const existingRaffles = await this.prisma.raffle.findMany({
      select: { numbers: true },
    });

    existingRaffles.forEach(raffle => {
      raffle.numbers.forEach(num => usedNumbers.add(num));
    });

    // Generate new unique numbers
    while (numbers.length < quantity) {
      const num = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
      if (!usedNumbers.has(num)) {
        numbers.push(num);
        usedNumbers.add(num);
      }
    }

    return numbers;
  }

  async findOrCreateUser(userData: {
    name: string;
    email: string;
    phone: string;
  }) {
    let user = await this.prisma.user.findUnique({
      where: { email: userData.email },
    });

    if (!user) {
      user = await this.prisma.user.create({
        data: userData,
      });
    }

    return user;
  }

  async getStats() {
    const [totalRaffles, totalRevenue, paidRaffles, pendingRaffles] = await Promise.all([
      this.prisma.raffle.count(),
      this.prisma.raffle.aggregate({
        _sum: { totalValue: true },
      }),
      this.prisma.raffle.count({
        where: { status: 'paid' },
      }),
      this.prisma.raffle.count({
        where: { status: 'pending' },
      }),
    ]);

    return {
      totalRaffles,
      totalRevenue: totalRevenue._sum.totalValue || 0,
      paidRaffles,
      pendingRaffles,
    };
  }
}
