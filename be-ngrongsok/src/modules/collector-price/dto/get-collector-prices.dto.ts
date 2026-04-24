import { IsOptional, IsUUID } from 'class-validator';

export class GetCollectorPricesDto {
  @IsOptional()
  @IsUUID()
  collector_id?: string;
}
