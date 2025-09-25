import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export class CreateAvaliacaoDto {
  @ApiProperty({ description: 'Nota da avaliação', example: 5 })
  @IsInt()
  @Min(1)
  @Max(5)
  nota: number;

  @ApiProperty({
    description: 'Comentário do usuário sobre o produto',
    example: 'Ótima qualidade!',
    required: false,
  })
  @IsOptional()
  @IsString()
  comentario?: string;

  @ApiProperty({
    description: 'ID do produto avaliado',
    example: 'uuid_do_produto',
  })
  @IsString()
  produtoId: string;

  @ApiProperty({
    description: 'ID do usuário que fez a avaliação',
    example: 'uuid_do_usuario',
  })
  @IsString()
  usuarioId: string;
}
