import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { UsuariosService } from '../usuarios/usuarios.service';
import { ApiTags } from '@nestjs/swagger';
@ApiTags('Autenticación') // 👈 Agrupa en Swagger
@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private usuariosService: UsuariosService,
  ) { }

  // --- LOGIN NORMAL ---
  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    const user = await this.authService.validarUsuario(body.email, body.password);
    return this.authService.login(user);
  }

  // --- LOGIN CON GOOGLE ---
  @Get('google')
  @UseGuards(AuthGuard('google'))
  async googleLogin() {
    // redirige a Google
  }

  @Get('google/redirect')
  @UseGuards(AuthGuard('google'))
  async googleRedirect(@Req() req) {
    const googleUser = req.user;
    let user = await this.usuariosService.buscarPorEmail(googleUser.email);

    if (!user) {
      user = await this.usuariosService.crearUsuario(googleUser);
    }

    return this.authService.login(user);
  }

  // --- RECUPERAR CONTRASEÑA ---
  @Post('solicitar-recuperacion')
  async solicitarRecuperacion(
    @Body() body: { email: string },
  ) {
    return this.authService.solicitarRecuperacion(
      body.email,
    );
  }

  @Post('verificar-codigo')
  async verificarCodigo(
    @Body()
    body: {
      email: string;
      codigo: string;
    },
  ) {
    return this.authService.verificarCodigo(
      body.email,
      body.codigo,
    );
  }

  @Post('restablecer-password')
  async restablecerPassword(
    @Body()
    body: {
      email: string;
      codigo: string;
      password: string;
    },
  ) {
    return this.authService.restablecerPassword(
      body.email,
      body.codigo,
      body.password,
    );
  }

  @Post('google/mobile')
  async loginGoogle(@Body() body: { idToken: string }) {
    return this.authService.loginGoogle(body.idToken);
  }
  // --- NUEVO: LOGIN CON GOOGLE PARA MÓVIL ---
  // @Post('google/mobile')
  // async googleMobile(@Body('idToken') idToken: string) {
  //   return this.authService.loginConGoogle(idToken);
  // }
}
