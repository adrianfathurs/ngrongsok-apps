import { IsUUID, IsOptional } from 'class-validator';

export class FindPickupDto {
  @IsOptional()
  @IsUUID()
  seller_id?: string;

  @IsOptional()
  @IsUUID()
  id?: string;
}
