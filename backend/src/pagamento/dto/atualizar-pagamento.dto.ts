import { PartialType } from '@nestjs/swagger';
import { CriarPagamentoDto } from './criar-pagamento.dto';

export class AtualizarPagamentoDto extends PartialType(CriarPagamentoDto) {}
