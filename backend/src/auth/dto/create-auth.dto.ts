import { ApiProperty } from '@nestjs/swagger';
import { TipoUsuario } from '@prisma/client';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateAuthDto {
  @ApiProperty({ description: 'Email do usuário' })
  @IsEmail({}, { message: 'O campo deve ser um email válido' })
  email: string;

  @ApiProperty({ description: 'Senha do usuário' })
  @IsString()
  @MinLength(3, { message: 'A senha deve ter pelo menos 3 caracteres' })
  senha: string;
}

export interface UsuarioPayload {
  id_usuario: string;
  email: string;
  nome: string;
  nome_usuario: string;
  tipo_usuario: TipoUsuario;
}
