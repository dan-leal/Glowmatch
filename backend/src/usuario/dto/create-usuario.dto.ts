import { ApiProperty } from '@nestjs/swagger';
import { TipoUsuario } from '@prisma/client';
import { IsEmail, IsEnum, IsString } from 'class-validator';

export class CreateUsuarioDto {
  @ApiProperty({ description: 'Nome do usuário', example: 'Cristian Garcia' })
  @IsString()
  nome: string;

  @ApiProperty({ description: 'Nome de usuário único', example: 'cristian_g' })
  @IsString()
  nome_usuario: string;

  @ApiProperty({ description: 'Email do usuário', example: 'user@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'Senha do usuário', example: 'senha123' })
  @IsString()
  senha: string;

  @ApiProperty({
    description: 'Tipo de usuário',
    enum: TipoUsuario,
  })
  @IsEnum(TipoUsuario)
  tipo_usuario: TipoUsuario;
}
