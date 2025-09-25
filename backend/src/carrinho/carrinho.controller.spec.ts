import { Test, TestingModule } from '@nestjs/testing';
import { CarrinhoController } from './carrinho.controller';
import { CarrinhoService } from './carrinho.service';
import { AddCarrinhoItemDto } from './dto/create-carrinho.dto';

// Mock do CarrinhoService
const mockCarrinhoService = {
  getCarrinho: jest.fn(),
  addItem: jest.fn(),
  updateItem: jest.fn(),
  removeItem: jest.fn(),
};

describe('CarrinhoController', () => {
  let controller: CarrinhoController;
  let service: CarrinhoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CarrinhoController],
      providers: [
        { provide: CarrinhoService, useValue: mockCarrinhoService },
      ],
    }).compile();

    controller = module.get<CarrinhoController>(CarrinhoController);
    service = module.get<CarrinhoService>(CarrinhoService);
  });

  it('deve ser definido', () => {
    expect(controller).toBeDefined();
  });

  describe('getCarrinho', () => {
    it('deve retornar carrinho de um usuário', async () => {
      const usuarioId = 'usuario-id';
      const mockCarrinho = [{ produtoId: 'produto-id', quantidade: 1 }];
      mockCarrinhoService.getCarrinho.mockResolvedValue(mockCarrinho);

      const result = await controller.getCarrinho(usuarioId);
      expect(result).toEqual(mockCarrinho);
      expect(mockCarrinhoService.getCarrinho).toHaveBeenCalledWith(usuarioId);
    });
  });

  describe('addItem', () => {
    it('deve adicionar item ao carrinho', async () => {
      const usuarioId = 'usuario-id';
      const addItemDto: AddCarrinhoItemDto = {
        produtoId: 'produto-id',
        quantidade: 2,
        preco_unitario: 100,  // Adicionando o preco_unitario
      };
      const mockResponse = { produtoId: 'produto-id', quantidade: 2, preco_unitario: 100 };
      mockCarrinhoService.addItem.mockResolvedValue(mockResponse);
  
      const result = await controller.addItem(usuarioId, addItemDto);
      expect(result).toEqual(mockResponse);
      expect(mockCarrinhoService.addItem).toHaveBeenCalledWith(usuarioId, addItemDto);
    });
  });
  

  describe('updateItem', () => {
    it('deve atualizar a quantidade de produtos no carrinho', async () => {
      const usuarioId = 'usuario-id';
      const produtoId = 'produto-id';
      const quantidade = 5;
      const mockResponse = { produtoId: 'produto-id', quantidade: 5 };
      mockCarrinhoService.updateItem.mockResolvedValue(mockResponse);

      const result = await controller.updateItem(usuarioId, produtoId, quantidade);
      expect(result).toEqual(mockResponse);
      expect(mockCarrinhoService.updateItem).toHaveBeenCalledWith(usuarioId, produtoId, quantidade);
    });
  });

  describe('removeItem', () => {
    it('deve remover produto do carrinho', async () => {
      const usuarioId = 'usuario-id';
      const produtoId = 'produto-id';
      const mockResponse = { produtoId: 'produto-id', quantidade: 0 };
      mockCarrinhoService.removeItem.mockResolvedValue(mockResponse);

      const result = await controller.removeItem(usuarioId, produtoId);
      expect(result).toEqual(mockResponse);
      expect(mockCarrinhoService.removeItem).toHaveBeenCalledWith(usuarioId, produtoId);
    });
  });
});
