import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsuarioService } from '../usuario/usuario.service';
import * as bcrypt from 'bcryptjs';
import { UsuarioPayload } from './dto/create-auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private usuarioService: UsuarioService,
    private jwtService: JwtService,
  ) {}

  async validateUsuario(email: string, senha: string) {
    const user = await this.usuarioService.findUsuarioByEmail(email);
    if (user && (await bcrypt.compare(senha, user.senha))) {
      return user;
    }
    throw new UnauthorizedException('Credenciais inválidas');
  }

  login(user: UsuarioPayload) {
    const payload = {
      sub: user.id_usuario,
      tipo_usuario: user.tipo_usuario,
    };
    return {
      user: {
        nome_usuario: user.nome_usuario,
      },
      access_token: this.jwtService.sign(payload),
    };
  }
}
