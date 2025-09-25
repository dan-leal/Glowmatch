import { Controller, Post, Body } from '@nestjs/common';
import { Public } from './decorators/roles.decorator';
import { AuthService } from './auth.service';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateAuthDto } from './dto/create-auth.dto';

@ApiTags('Autenticação')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Public()
  @Post('login')
  @ApiOperation({ summary: 'Realizar login' })
  @ApiResponse({
    status: 201,
    description: 'Login realizado com sucesso.',
  })
  @ApiResponse({
    status: 401,
    description: 'Credenciais inválidas',
  })
  async login(@Body() createAuthDto: CreateAuthDto) {
    const usuario = await this.authService.validateUsuario(
      createAuthDto.email,
      createAuthDto.senha,
    );
    return this.authService.login(usuario);
  }
}
