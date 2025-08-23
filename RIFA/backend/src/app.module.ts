import { Module, OnModuleInit } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { AuthModule } from './modules/auth/auth.module'
import { UsersModule } from './modules/users/users.module'
import { RafflesModule } from './modules/raffles/raffles.module'
import { PaymentsModule } from './modules/payments/payments.module'
import { SupabaseModule } from './common/supabase/supabase.module'
import { AuthService } from './modules/auth/auth.service'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    SupabaseModule,
    AuthModule,
    UsersModule,
    RafflesModule,
    PaymentsModule,
  ],
})
export class AppModule implements OnModuleInit {
  constructor(private authService: AuthService) {}

  async onModuleInit() {
    // Criar usuário admin padrão se não existir
    await this.authService.ensureDefaultAdmin()
  }
}
