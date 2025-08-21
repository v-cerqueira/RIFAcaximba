import { Module } from '@nestjs/common';
import { RafflesService } from './raffles.service';
import { RafflesController } from './raffles.controller';
import { PrismaService } from '../../common/prisma/prisma.service';

@Module({
  providers: [RafflesService, PrismaService],
  controllers: [RafflesController],
  exports: [RafflesService],
})
export class RafflesModule {}
