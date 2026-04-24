import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SupabaseModule } from './supabase/supabase.module';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { PickupModule } from './modules/pickup/pickup.module';
import { AssignmentModule } from './modules/assignment/assignment.module';
import { CollectorPriceModule } from './modules/collector-price/collector-price.module';
import { TransactionModule } from './modules/transaction/transaction.module';
import { ResponseInterceptor } from './common/utils/response.interceptor';
import { HttpExceptionFilter } from './common/utils/http-exception.filter';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    SupabaseModule,
    AuthModule,
    UserModule,
    PickupModule,
    AssignmentModule,
    CollectorPriceModule,
    TransactionModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseInterceptor,
    },
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
  ],
})
export class AppModule {}
