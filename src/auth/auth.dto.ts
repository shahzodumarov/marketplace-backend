import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

// ─── Admin ────────────────────────────────────────────────────────────────────

export class AdminLoginDto {
  @ApiProperty({ example: 'admin' })
  @IsString()
  @IsNotEmpty()
  username: string;

  @ApiProperty({ example: 'Admin@123' })
  @IsString()
  @IsNotEmpty()
  password: string;
}

export class CreateAdminDto {
  @ApiProperty({ example: 'John Doe' })
  @IsString()
  @IsNotEmpty()
  full_name: string;

  @ApiProperty({ example: 'superadmin' })
  @IsString()
  @IsNotEmpty()
  username: string;

  @ApiProperty({ example: 'Admin@123', minLength: 6 })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiPropertyOptional({ enum: ['SUPER_ADMIN', 'MODERATOR'], default: 'MODERATOR' })
  @IsOptional()
  @IsEnum(['SUPER_ADMIN', 'MODERATOR'])
  role?: string;
}

// ─── Seller ───────────────────────────────────────────────────────────────────

export class SellerRegisterDto {
  @ApiProperty({ example: 'Dilshod Toshmatov' })
  @IsString()
  @IsNotEmpty()
  full_name: string;

  @ApiProperty({ example: 'seller@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '+998901234567' })
  @IsString()
  @IsNotEmpty()
  phone_number: string;

  @ApiProperty({ example: 'Seller@123', minLength: 6 })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ example: 'Tech Store LLC' })
  @IsString()
  @IsNotEmpty()
  company_name: string;

  @ApiProperty({ example: '123456789' })
  @IsString()
  @IsNotEmpty()
  company_stir: string;

  @ApiProperty({ example: 'Toshkent, Chilonzor tumani' })
  @IsString()
  @IsNotEmpty()
  address: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  e_imzo?: string;
}

export class SellerLoginDto {
  @ApiProperty({ example: 'seller@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Seller@123' })
  @IsString()
  @IsNotEmpty()
  password: string;
}

// ─── Customer ─────────────────────────────────────────────────────────────────

export class CustomerRegisterDto {
  @ApiProperty({ example: 'Aziz Karimov' })
  @IsString()
  @IsNotEmpty()
  full_name: string;

  @ApiProperty({ example: 'customer@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '+998901234567' })
  @IsString()
  @IsNotEmpty()
  phone_number: string;

  @ApiProperty({ example: 'Customer@123', minLength: 6 })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiPropertyOptional({ example: 'Toshkent, Yunusobod' })
  @IsOptional()
  @IsString()
  address?: string;
}

export class CustomerLoginDto {
  @ApiProperty({ example: 'customer@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Customer@123' })
  @IsString()
  @IsNotEmpty()
  password: string;
}

// ─── Common ───────────────────────────────────────────────────────────────────

export class RefreshTokenDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  refresh_token: string;
}
