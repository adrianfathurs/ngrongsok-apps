import { IsString, IsEmail, IsEnum, MinLength, IsOptional } from 'class-validator';

export class SignupDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  phone?: string;

  @IsEnum(['superadmin', 'seller', 'collector', 'courier', 'factory'])
  role: 'superadmin' | 'seller' | 'collector' | 'courier' | 'factory';
}
