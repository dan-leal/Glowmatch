/* eslint-disable prettier/prettier */
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseInterceptors,
  UploadedFiles,
  Query,
  Patch,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  BadRequestException,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiConsumes,
  ApiBody,
  ApiQuery,
} from '@nestjs/swagger';
import { ProdutoService } from './produto.service';
import { CreateProdutoDto } from './dto/create-produto.dto';
import { UpdateProdutoDto } from './dto/update-produto.dto';
import { GoogleDriveService } from 'src/google-drive/google-drive.service';
import { FilesInterceptor } from '@nestjs/platform-express';
import { Categoria, SubCategoria } from '@prisma/client';

@ApiTags('Produtos')
@Controller('produtos')
export class ProdutoController {
  constructor(
    private readonly produtoService: ProdutoService,
    private readonly googleDriveService: GoogleDriveService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Criar um novo produto com fotos' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Dados do produto e fotos',
    schema: {
      type: 'object',
      properties: {
        nome: { type: 'string', example: 'Base Líquida' },
        descricao: { type: 'string', example: 'Base para pele oleosa' },
        preco: { type: 'number', example: 99.9 },
        preco_desconto: { type: 'number', example: 79.9 },
        estoque: { type: 'integer', example: 50 },
        categoria: {
          type: 'string',
          enum: [
            'ROSTO',
            'LABIOS',
            'OLHOS',
            'SOBRANCELHAS',
            'ACESSORIOS',
            'LANCAMENTOS',
            'PROMOCOES',
          ],
          example: 'ROSTO',
        },
        subcategoria: {
          type: 'string',
          enum: [
            'BATOM_LIQUIDO',
            'MASCARA_CILIOS',
            'BASE_LIQUIDA',
            'HIDRATANTE_FACIAL',
            'KIT_MAQUIAGEM',
          ],
          example: 'BASE_LIQUIDA',
        },
        vendedorId: { type: 'string', example: 'uuid do vendedor' },
        mst: { type: 'integer', example: 5, nullable: true },
        subtom: { type: 'string', example: 'quente', nullable: true },
        masculino: { type: 'boolean', example: false, nullable: true },
        barba: { type: 'boolean', example: false, nullable: true },
        rgb: { type: 'string', example: '#ff5733', nullable: true },
        fotos: {
          type: 'array',
          items: { type: 'string', format: 'binary' },
        },
      },
      required: [
        'nome',
        'preco',
        'preco_desconto',
        'estoque',
        'categoria',
        'vendedorId',
      ],
    },
  })
  @UseInterceptors(FilesInterceptor('fotos'))
  async create(
    @UploadedFiles() arquivos: Express.Multer.File[],
    @Body() createProdutoDto: CreateProdutoDto,
  ) {
    const fotos = await Promise.all(
      arquivos.map(async (arquivo) => {
        const uploadResponse =
          await this.googleDriveService.uploadFile(arquivo);

        const url = `https://drive.google.com/uc?id=${uploadResponse.id}`;
        return { titulo: uploadResponse.name, url };
      }),
    );

    return this.produtoService.create({ ...createProdutoDto, fotos });
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os produtos' })
  @ApiQuery({ name: 'categoria', required: false, enum: Categoria, description: 'Filtro por categoria' })
  @ApiQuery({ name: 'subcategoria', required: false, enum: SubCategoria, description: 'Filtro por subcategoria' })
  @ApiQuery({ name: 'mst', required: false, type: 'integer', description: 'Filtro pelo Monk Skin Tone (1 a 10)' })
  @ApiQuery({ name: 'subtom', required: false, type: 'string', description: 'Filtro por subtom (quente, frio, neutro)' })
  @ApiQuery({ name: 'masculino', required: false, type: 'boolean', description: 'Filtro para produtos masculinos' })
  @ApiQuery({ name: 'barba', required: false, type: 'boolean', description: 'Filtro para produtos de barba' })
  findAll(
    @Query('categoria') categoria?: Categoria,
    @Query('subcategoria') subcategoria?: SubCategoria,
    @Query('mst') mst?: number,
    @Query('subtom') subtom?: string,
    @Query('masculino') masculino?: boolean,
    @Query('barba') barba?: boolean,
  ) {
    return this.produtoService.findAll({ categoria, subcategoria, mst, subtom, masculino, barba });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obter um produto pelo id' })
  findOne(@Param('id') id: string) {
    return this.produtoService.findOne(id);
  }

  @Get('vendedor/:id')
  @ApiOperation({ summary: 'Listar todos os produtos de um vendedor' })
  getProdutosDoVendedor(@Param('id') id_vendedor: string) {
    return this.produtoService.findProdutoByIdVendedor(id_vendedor);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover um produto pelo id' })
  remove(@Param('id') id: string) {
    return this.produtoService.remove(id);
  }

  @Patch(':id')
  @UseInterceptors(FilesInterceptor('fotos'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Atualização de produto com possíveis novas imagens',
    schema: {
      type: 'object',
      properties: {
        nome: { type: 'string' },
        preco: { type: 'number' },
        preco_desconto: { type: 'number', nullable: true },
        estoque: { type: 'number' },
        ativo: { type: 'boolean' },
        mst: { type: 'number', nullable: true },
        subtom: { type: 'string', nullable: true },
        rgb: { type: 'string', nullable: true },
        fotos: {
          type: 'array',
          items: { type: 'string', format: 'binary' },
        },
      },
    },
  })
  async updateProduto(
    @Param('id') id_produto: string,
    @Body() updateProdutoDto: UpdateProdutoDto,
    @UploadedFiles() arquivos: Express.Multer.File[],
  ) {
    let fotos: { titulo: string; url: string }[] | undefined = undefined;

    if (arquivos?.length > 0) {
      fotos = await Promise.all(
        arquivos.map(async (arquivo) => {
          const uploadResponse = await this.googleDriveService.uploadFile(arquivo);
          return { titulo: uploadResponse.name, url: `https://drive.google.com/uc?id=${uploadResponse.id}` };
        })
      );
    }

    return this.produtoService.updateProduto(id_produto, {
      ...updateProdutoDto,
      fotos,
    });
  }

}
