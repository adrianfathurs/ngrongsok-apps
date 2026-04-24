import { IsUUID, IsOptional } from 'class-validator';

export class FindAssignmentDto {
  @IsOptional()
  @IsUUID()
  courier_id?: string;

  @IsOptional()
  @IsUUID()
  pickup_request_id?: string;
}
