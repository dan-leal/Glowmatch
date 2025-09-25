import { Controller, Post, Get, Patch, Delete, Param, Body } from "@nestjs/common";
import { AvaliacaoService } from "./avaliacao.service";
import { CreateAvaliacaoDto } from "./dto/create-avaliacao.dto";
import { UpdateAvaliacaoDto } from "./dto/update-avaliacao.dto";

@Controller("avaliacoes")
export class AvaliacaoController {
  constructor(private readonly avaliacaoService: AvaliacaoService) {}

  @Post()
  async criar(@Body() data: CreateAvaliacaoDto) {
    return this.avaliacaoService.criar(data);
  }

  @Get(":produtoId")
  async listarPorProduto(@Param("produtoId") produtoId: string) {
    return this.avaliacaoService.listarPorProduto(produtoId);
  }

  @Patch(":id_avaliacao")
  async atualizar(
    @Param("id_avaliacao") id_avaliacao: string,
    @Body() data: UpdateAvaliacaoDto
  ) {
    return this.avaliacaoService.atualizar(id_avaliacao, data);
  }

  @Delete(":id_avaliacao")
  async deletar(
    @Param("id_avaliacao") id_avaliacao: string,
    @Body() body: { usuarioId: string } // Obtém o usuário que está solicitando a deleção
  ) {
    return this.avaliacaoService.deletar(id_avaliacao, body.usuarioId);
  }
}
