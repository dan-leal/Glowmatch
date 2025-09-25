import { Test, TestingModule } from '@nestjs/testing';
import { UsuarioService } from './usuario.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { TipoUsuario } from '@prisma/client';

describe('UsuarioService', () => {
  let service: UsuarioService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsuarioService,
        {
          provide: PrismaService,
          useValue: {
            usuario: {
              create: jest.fn(),
              findMany: jest.fn(),
              findUnique: jest.fn(),
              update: jest.fn(),
              delete: jest.fn(),
            },
            carrinho: {
              create: jest.fn(),
            },
            produto: {
              deleteMany: jest.fn(),
            },
          },
        },
      ],
    }).compile();

    service = module.get<UsuarioService>(UsuarioService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('deve ser definido', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('deve criar um usuário', async () => {
      const dto = {
        nome: 'Teste',
        nome_usuario: 'teste1',
        email: 'teste@email.com',
        senha: '123456',
        tipo_usuario: TipoUsuario.COMPRADOR
      };
      const hashedPassword = await bcrypt.hash(dto.senha, 10);
      const usuarioCriado = {
        id_usuario: '1',
        ...dto,
        senha: hashedPassword,
        criado_em: new Date(),
        atualizado_em: new Date(),
      };

      jest.spyOn(prisma.usuario, 'create').mockResolvedValue(usuarioCriado);
      jest.spyOn(prisma.carrinho, 'create').mockResolvedValue({
        id_carrinho: '1',
        usuarioId: '1',
        criado_em: new Date(),
        atualizado_em: new Date(),
      });

      const result = await service.create(dto);
      expect(result).toEqual(usuarioCriado);
      expect(prisma.usuario.create).toHaveBeenCalled();
      expect(prisma.carrinho.create).toHaveBeenCalledWith({
        data: { usuarioId: usuarioCriado.id_usuario },
      });
    });
  });

  describe('findUnique', () => {
    it('deve lançar erro ao buscar um usuário inexistente', async () => {
      jest.spyOn(prisma.usuario, 'findUnique').mockResolvedValue(null);
      await expect(service.findOne('1')).rejects.toThrow(
        new NotFoundException(`Usuário com id 1 não encontrado`),
      );
    });
  });
});
