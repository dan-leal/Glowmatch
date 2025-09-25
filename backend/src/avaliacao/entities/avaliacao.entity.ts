import { ApiProperty } from '@nestjs/swagger';

export class Avaliacao {
  @ApiProperty({ description: 'ID da avaliação', example: 'uuid' })
  id_avaliacao: string;

  @ApiProperty({ description: 'Nota da avaliação', example: 5 })
  nota: number;

  @ApiProperty({ description: 'Comentário sobre o produto', example: 'Ótima qualidade!' })
  comentario?: string;

  @ApiProperty({ description: 'ID do produto', example: 'uuid_produto' })
  produtoId: string;

  @ApiProperty({ description: 'ID do usuário', example: 'uuid_usuario' })
  usuarioId: string;

  @ApiProperty({ description: 'Data de criação', example: '2025-03-13T14:00:00Z' })
  criado_em: Date;

  @ApiProperty({ description: 'Data de atualização', example: '2025-03-14T14:00:00Z' })
  atualizado_em: Date;
}
