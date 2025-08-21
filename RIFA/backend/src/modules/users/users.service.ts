import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findByUsername(username: string) {
    return this.prisma.admin.findUnique({
      where: { username },
    });
  }

  async createAdmin(data: { username: string; password: string; name: string }) {
    return this.prisma.admin.create({
      data,
    });
  }

  async findAll() {
    return this.prisma.user.findMany({
      include: {
        raffles: true,
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      include: {
        raffles: true,
      },
    });
  }
}
