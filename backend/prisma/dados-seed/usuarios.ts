import { v4 as uuidv4 } from 'uuid';
import { hashSync } from 'bcryptjs';
import { TipoUsuario } from '@prisma/client';

export const idVendedor = '608aa697-ebb2-4172-9aaf-25ce03fd0c75';
export const idComprador = 'de6c070b-8d84-44d1-8398-d11455764329';
export const idAdmin = 'fe50e529-27ec-4db1-b3e1-3791801a6d60';

export const usuarios = [
  {
    id_usuario: idAdmin,
    nome: 'Admin Master',
    nome_usuario: 'admin_master',
    email: 'admin@email.com',
    senha: hashSync('123456', 10),
    tipo_usuario: TipoUsuario.ADMIN,
  },
  {
    id_usuario: idComprador,
    nome: 'Carlos Silva',
    nome_usuario: 'carlos123',
    email: 'carlos@email.com',
    senha: hashSync('123456', 10),
    tipo_usuario: TipoUsuario.COMPRADOR,
  },
  {
    id_usuario: uuidv4(),
    nome: 'Ana Pereira',
    nome_usuario: 'ana_p',
    email: 'ana@email.com',
    senha: hashSync('123456', 10),
    tipo_usuario: TipoUsuario.COMPRADOR,
  },
  {
    id_usuario: idVendedor,
    nome: 'Mariana Oliveira',
    nome_usuario: 'mariana_oli',
    email: 'mariana@email.com',
    senha: hashSync('123456', 10),
    tipo_usuario: TipoUsuario.VENDEDOR,
  },
  {
    id_usuario: uuidv4(),
    nome: 'Pedro Santos',
    nome_usuario: 'pedro_s',
    email: 'pedro@email.com',
    senha: hashSync('123456', 10),
    tipo_usuario: TipoUsuario.COMPRADOR,
  },
];