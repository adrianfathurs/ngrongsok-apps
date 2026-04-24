import { Module } from '@nestjs/common';
import { CollectorPriceController } from './collector-price.controller';
import { CollectorPriceService } from './collector-price.service';
import { SupabaseModule } from '../../supabase/supabase.module';

@Module({
  imports: [SupabaseModule],
  controllers: [CollectorPriceController],
  providers: [CollectorPriceService],
  exports: [CollectorPriceService],
})
export class CollectorPriceModule {}
