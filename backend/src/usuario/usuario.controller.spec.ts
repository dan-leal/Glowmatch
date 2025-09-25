import { Test, TestingModule } from '@nestjs/testing';
import { UsuarioController } from "./usuario.controller"
import { UsuarioService } from "./usuario.service";
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { NotFoundException } from '@nestjs/common';
import { TipoUsuario } from '@prisma/client';


describe('UsuarioController', () => {
    let controller: UsuarioController;
    let service: UsuarioService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [UsuarioController],
            providers: [
                {
                    provide: UsuarioService,
                    useValue: {
                        create: jest.fn(),
                        findAll: jest.fn(),
                        findOne: jest.fn(),
                        update: jest.fn(),
                        remove: jest.fn(),
                    },
                }
            ],
        }).compile();

        controller = module.get<UsuarioController>(UsuarioController);
        service = module.get<UsuarioService>(UsuarioService);
    });

    it('deve ser definido', () => {
        expect(controller).toBeDefined();
    });

    describe('create', () => {
        it('deve criar um usuário', async () => {
            const dto: CreateUsuarioDto = {
                nome: 'Teste',
                nome_usuario: 'teste',
                tipo_usuario: TipoUsuario.COMPRADOR,
                email: 'teste@email.com',
                senha: 'Senha123'
            };
            const usuarioCriado = {
                id_usuario: '1',
                ...dto,
                criado_em: new Date(),
                atualizado_em: new Date(),
            };

            jest.spyOn(service, 'create').mockResolvedValue(usuarioCriado);

            expect(await controller.create(dto)).toBe(usuarioCriado);
            expect(service.create).toBeCalledWith(dto);
        });
    });

    describe('findOne', () => {
        it('deve buscar um usuário por ID', async () => {
            const usuario = {
                id_usuario: '1',
                nome: 'Teste',
                nome_usuario: 'teste',
                tipo_usuario: TipoUsuario.COMPRADOR,
                email: 'teste@email.com',
                senha: 'Senha123',
                criado_em: new Date(),
                atualizado_em: new Date(),
            };

            jest.spyOn(service, 'findOne').mockResolvedValue(usuario);
        });

        it('deve lançar erro ao buscar um usuário inexistente', async () => {
            jest.spyOn(service, 'findOne').mockRejectedValue(new NotFoundException());

            await expect(controller.findOne('1')).rejects.toThrow(NotFoundException);
        });
    });
});