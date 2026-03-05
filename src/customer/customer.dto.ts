// customer.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class UpdateCustomerProfileDto {
  @ApiPropertyOptional() @IsOptional() @IsString() full_name?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() phone_number?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() image_url?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() address?: string;
}

export class AddCardDto {
  @ApiProperty({ example: '8600123456789012' })
  @IsString() @IsNotEmpty() card_number: string;

  @ApiProperty({ example: '12/27' })
  @IsString() @IsNotEmpty() expire_date: string;

  @ApiPropertyOptional({ default: false })
  @IsOptional() @IsBoolean() is_default?: boolean;
}
