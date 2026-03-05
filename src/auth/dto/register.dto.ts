import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, IsNotEmpty, MinLength, IsOptional } from 'class-validator';

export class RegisterSellerDto {
  @ApiProperty() @IsString() @IsNotEmpty()
  full_name: string;

  @ApiProperty() @IsEmail()
  email: string;

  @ApiProperty() @IsString() @IsNotEmpty()
  phone_number: string;

  @ApiProperty() @IsString() @MinLength(6)
  password: string;

  @ApiProperty() @IsString() @IsNotEmpty()
  company_name: string;

  @ApiProperty() @IsString() @IsNotEmpty()
  company_stir: string;

  @ApiProperty() @IsString() @IsNotEmpty()
  address: string;

  @ApiProperty({ required: false }) @IsOptional() @IsString()
  e_imzo?: string;
}

export class RegisterCustomerDto {
  @ApiProperty() @IsString() @IsNotEmpty()
  full_name: string;

  @ApiProperty() @IsString() @IsNotEmpty()
  phone_number: string;

  @ApiProperty() @IsString() @MinLength(6)
  password: string;

  @ApiProperty({ required: false }) @IsOptional() @IsString()
  address?: string;
}
