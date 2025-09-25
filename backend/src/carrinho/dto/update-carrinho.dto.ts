import { PartialType } from '@nestjs/swagger';
import { AddCarrinhoItemDto } from './create-carrinho.dto';

export class UpdateCarrinhoDto extends PartialType(AddCarrinhoItemDto) {}
