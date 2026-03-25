import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class CreateProfileDto {
  @ApiProperty({
    example: 'Administrador',
    description: 'Nome do perfil',
  })
  @IsString()
  @IsNotEmpty()
  name: string;
}