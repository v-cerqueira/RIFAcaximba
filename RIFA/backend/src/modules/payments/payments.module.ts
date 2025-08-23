import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';
import { InfinitePayService } from './infinite-pay.service';
import { SupabaseModule } from '../../common/supabase/supabase.module';
import { EmailModule } from '../../common/email/email.module';

@Module({
  imports: [ConfigModule, SupabaseModule, EmailModule],
  controllers: [PaymentsController],
  providers: [PaymentsService, InfinitePayService],
})
export class PaymentsModule {}
