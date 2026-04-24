import { IsUUID, IsNumber, IsString, Min, Max } from 'class-validator';

export class CreatePickupDto {
  @IsUUID()
  seller_id: string;

  @IsNumber()
  @Min(-90)
  @Max(90)
  lat: number;

  @IsNumber()
  @Min(-180)
  @Max(180)
  lng: number;

  @IsString()
  address: string;
}
