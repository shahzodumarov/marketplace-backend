import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, MinLength } from 'class-validator';

export class AdminLoginDto {
  @ApiProperty({ example: 'admin' })
  @IsString() @IsNotEmpty()
  username: string;

  @ApiProperty({ example: 'password123' })
  @IsString() @MinLength(6)
  password: string;
}

export class SellerLoginDto {
  @ApiProperty({ example: 'seller@example.com' })
  @IsString() @IsNotEmpty()
  email: string;

  @ApiProperty({ example: 'password123' })
  @IsString() @MinLength(6)
  password: string;
}

export class CustomerLoginDto {
  @ApiProperty({ example: '+998901234567' })
  @IsString() @IsNotEmpty()
  phone_number: string;

  @ApiProperty({ example: 'password123' })
  @IsString() @MinLength(6)
  password: string;
}
