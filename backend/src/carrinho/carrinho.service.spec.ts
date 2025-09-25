import { Test, TestingModule } from '@nestjs/testing';
import { CarrinhoService } from './carrinho.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException } from '@nestjs/common';
import { Decimal } from '@prisma/client/runtime/library';

describe('CarrinhoService', () => {
  let service: CarrinhoService;
  let prismaService: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CarrinhoService, PrismaService],
    }).compile();

    service = module.get<CarrinhoService>(CarrinhoService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  describe('getCarrinho', () => {
    it('deve retornar o carrinho do usuário', async () => {
      const usuarioId = 'usuario-id';
      const mockCarrinho = {
        id_carrinho: 'carrinho-id',
        usuarioId,
        itens: [],
        criado_em: new Date(),
        atualizado_em: new Date(),
      };

      jest.spyOn(prismaService.carrinho, 'findUnique').mockResolvedValue(mockCarrinho);

      const result = await service.getCarrinho(usuarioId);
      expect(result).toEqual(mockCarrinho);
      expect(prismaService.carrinho.findUnique).toHaveBeenCalledWith({
        where: { usuarioId },
        include: { itens: true },
      });
    });

    it('deve lançar NotFoundException se o carrinho não for encontrado', async () => {
      const usuarioId = 'usuario-id';

      jest.spyOn(prismaService.carrinho, 'findUnique').mockResolvedValue(null);

      await expect(service.getCarrinho(usuarioId)).rejects.toThrowError(
        new NotFoundException(`Carrinho do usuário ${usuarioId} não encontrado`)
      );
    });
  });

  describe('addItem', () => {
    it('deve adicionar um item ao carrinho', async () => {
      const usuarioId = 'usuario-id';
      const addItemDto = { produtoId: 'produto-id', quantidade: 2, preco_unitario: 100 };
      const mockCarrinho = { usuarioId: 'usuario-id', id_carrinho: 'carrinho-id', criado_em: new Date(), atualizado_em: new Date() };
      const mockItem = { id: 'item-id', quantidade: 2, carrinhoId: 'carrinho-id', produtoId: 'produto-id', preco_unitario: new Decimal(100) };

      jest.spyOn(prismaService.carrinho, 'findUnique').mockResolvedValue(mockCarrinho);
      jest.spyOn(prismaService.carrinhoItem, 'findFirst').mockResolvedValue(null);
      jest.spyOn(prismaService.carrinhoItem, 'create').mockResolvedValue(mockItem);

      const result = await service.addItem(usuarioId, addItemDto);
      expect(result).toEqual(mockItem);
      expect(prismaService.carrinhoItem.create).toHaveBeenCalledWith({
        data: {
          carrinho: { connect: { id_carrinho: mockCarrinho.id_carrinho } },
          produto: { connect: { id_produto: addItemDto.produtoId } },
          quantidade: addItemDto.quantidade,
          preco_unitario: addItemDto.preco_unitario,
        },
      });
    });

    it('deve atualizar o item se já existir', async () => {
      const usuarioId = 'usuario-id';
      const addItemDto = { produtoId: 'produto-id', quantidade: 2, preco_unitario: 100 };
    
      const mockCarrinho = {
        id_carrinho: 'carrinho-id',
        usuarioId: 'usuario-id',
        criado_em: new Date(),
        atualizado_em: new Date(),
      };
    
      const mockItem = {
        id: 'item-id',
        quantidade: 3,
        carrinhoId: 'carrinho-id',
        produtoId: 'produto-id',
        preco_unitario: new Decimal(100),
      };
    
      jest.spyOn(prismaService.carrinho, 'findUnique').mockResolvedValue(mockCarrinho);
      jest.spyOn(prismaService.carrinhoItem, 'findFirst').mockResolvedValue(mockItem);
      jest.spyOn(prismaService.carrinhoItem, 'update').mockResolvedValue({
        ...mockItem,
        quantidade: mockItem.quantidade + addItemDto.quantidade,
      });
    
      const result = await service.addItem(usuarioId, addItemDto);
      expect(result.quantidade).toBe(5);
    
      // Usando objectContaining para garantir que o update foi chamado corretamente
      expect(prismaService.carrinhoItem.update).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { id: mockItem.id },
          data: expect.objectContaining({
            quantidade: 5,  // Verifica apenas a quantidade
          }),
        })
      );
    });
    

  });

  describe('updateItem', () => {
    it('deve atualizar a quantidade do item', async () => {
      const usuarioId = 'usuario-id';
      const produtoId = 'produto-id';
      const quantidade = 5;
      const mockCarrinho = { id_carrinho: 'carrinho-id', usuarioId: 'usuarioId', criado_em: new Date(), atualizado_em: new Date() };
      const mockItem = { id: 'item-id', produtoId, quantidade: 2, carrinhoId: 'carrinhoID', preco_unitario: new Decimal(100) };

      jest.spyOn(prismaService.carrinho, 'findUnique').mockResolvedValue(mockCarrinho);
      jest.spyOn(prismaService.carrinhoItem, 'findFirst').mockResolvedValue(mockItem);
      jest.spyOn(prismaService.carrinhoItem, 'update').mockResolvedValue({
        ...mockItem,
        quantidade,
      });

      const result = await service.updateItem(usuarioId, produtoId, quantidade);
      expect(result.quantidade).toBe(5);
      expect(prismaService.carrinhoItem.update).toHaveBeenCalledWith({
        where: { id: mockItem.id },
        data: { quantidade },
      });
    });

    it('deve lançar NotFoundException se o item não for encontrado', async () => {
      const usuarioId = 'usuario-id';
      const produtoId = 'produto-id';
      const quantidade = 5;
      const mockCarrinho = { id_carrinho: 'carrinho-id', usuarioId: usuarioId, criado_em: new Date(), atualizado_em: new Date() };

      jest.spyOn(prismaService.carrinho, 'findUnique').mockResolvedValue(mockCarrinho);
      jest.spyOn(prismaService.carrinhoItem, 'findFirst').mockResolvedValue(null);

      await expect(service.updateItem(usuarioId, produtoId, quantidade)).rejects.toThrowError(
        `Item com produto ${produtoId} não encontrado no carrinho`
      );
    });
  });

  describe('removeItem', () => {
    it('deve remover o item do carrinho', async () => {
      const usuarioId = 'usuario-id';
      const produtoId = 'produto-id';
      const mockCarrinho = { id_carrinho: 'carrinho-id', usuarioId: 'usuarioId', criado_em: new Date(), atualizado_em: new Date() };
      const mockItem = { id: 'item-id', carrinhoId: 'carrinhoId', produtoId: produtoId, quantidade: 25, preco_unitario: new Decimal(100) };

      jest.spyOn(prismaService.carrinho, 'findUnique').mockResolvedValue(mockCarrinho);
      jest.spyOn(prismaService.carrinhoItem, 'findFirst').mockResolvedValue(mockItem);
      jest.spyOn(prismaService.carrinhoItem, 'delete').mockResolvedValue(mockItem);

      const result = await service.removeItem(usuarioId, produtoId);
      expect(result).toEqual(mockItem);
      expect(prismaService.carrinhoItem.delete).toHaveBeenCalledWith({
        where: { id: mockItem.id },
      });
    });

    it('deve lançar NotFoundException se o item não for encontrado', async () => {
      const usuarioId = 'usuario-id';
      const produtoId = 'produto-id';
      const mockCarrinho = { id_carrinho: 'carrinho-id', usuarioId: usuarioId, criado_em: new Date(), atualizado_em: new Date() };

      jest.spyOn(prismaService.carrinho, 'findUnique').mockResolvedValue(mockCarrinho);
      jest.spyOn(prismaService.carrinhoItem, 'findFirst').mockResolvedValue(null);

      await expect(service.removeItem(usuarioId, produtoId)).rejects.toThrowError(
        `Item com produto ${produtoId} não encontrado no carrinho`
      );
    });
  });
});
