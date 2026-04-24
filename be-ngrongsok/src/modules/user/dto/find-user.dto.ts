import { IsUUID, IsOptional } from 'class-validator';

export class FindUserDto {
  @IsOptional()
  @IsUUID()
  id?: string;
}
