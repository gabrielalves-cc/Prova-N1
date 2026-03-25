import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsInt } from 'class-validator';

export class CreateAddressDto {
  @ApiProperty({ example: 'Rua A' })
  @IsString()
  @IsNotEmpty()
  street: string;

  @ApiProperty({ example: 123 })
  @IsInt()
  number: number;

  @ApiProperty({ example: 'Goiânia' })
  @IsString()
  city: string;

  @ApiProperty({ example: 'GO' })
  @IsString()
  state: string;

  @ApiProperty({ example: '74000-000' })
  @IsString()
  zipCode: string;

  @ApiProperty({ example: 'uuid-do-user' })
  @IsString()
  userId: string; // 👈 ESSENCIAL (relação 1:1)
}