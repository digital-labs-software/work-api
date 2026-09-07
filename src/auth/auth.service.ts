// auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UsuariosService } from '../usuarios/usuarios.service';
import { JwtService } from '@nestjs/jwt';
import { OAuth2Client } from 'google-auth-library';
import { MailerService } from '@nestjs-modules/mailer';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PasswordReset } from 'src/usuarios/entities/password-reset.entity';
import {
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';

@Injectable()
export class AuthService {
  private googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);


  constructor(
    private usuariosService: UsuariosService,
    private jwtService: JwtService,
    @InjectRepository(PasswordReset)
    private readonly resetRepository: Repository<PasswordReset>,
    private mailerService: MailerService


  ) { }

  async validarUsuario(email: string, password: string) {
    const user = await this.usuariosService.buscarPorEmailLogin(email);

    if (!user) {
      throw new UnauthorizedException('Correo no registrado');
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      throw new UnauthorizedException('Contraseña incorrecta');
    }

    return user;
  }

  async login(user: any) {
    const us = await this.usuariosService.buscarPorEmailLogin(user.email);

    const rolId = us.roles?.[0]?.id;

    const payload = {
      sub: us.id,
      email: us.email,
      dni: us.dni,
      rol: rolId,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: us,
      rol: rolId,
    };
  }
  async solicitarRecuperacion(email: string) {
    const usuario =
      await this.usuariosService.buscarPorEmail(email);

    if (!usuario) {
      throw new NotFoundException(
        'Correo no registrado',
      );
    }

    const codigo = Math.floor(
      100000 + Math.random() * 900000,
    ).toString();

    const expiraEn = new Date();
    expiraEn.setMinutes(
      expiraEn.getMinutes() + 10,
    );

    await this.resetRepository.update(
      {
        email,
        usado: false,
      },
      {
        usado: true,
      },
    );

    const reset =
      this.resetRepository.create({
        email,
        codigo,
        expiraEn,
        usado: false,
      });

    await this.resetRepository.save(reset);

    await this.mailerService.sendMail({
      to: email,
      subject: 'Recuperación de contraseña',
      html: `
        <h2>Recuperación de contraseña</h2>
        <p>Tu código es:</p>
        <h1>${codigo}</h1>
        <p>Este código expira en 10 minutos.</p>
      `,
    });

    return {
      message: 'Código enviado al correo',
    };
  }
  async verificarCodigo(
    email: string,
    codigo: string,
  ) {
    const registro =
      await this.resetRepository.findOne({
        where: {
          email,
          codigo,
          usado: false,
        },
        order: {
          id: 'DESC',
        },
      });
  
    if (!registro) {
      throw new BadRequestException(
        'Código incorrecto',
      );
    }
  
    if (registro.expiraEn < new Date()) {
      throw new BadRequestException(
        'Código expirado',
      );
    }
  
    return {
      valido: true,
    };
  }
  async restablecerPassword(
    email: string,
    codigo: string,
    password: string,
  ) {
    const registro =
      await this.resetRepository.findOne({
        where: {
          email,
          codigo,
          usado: false,
        },
        order: {
          id: 'DESC',
        },
      });
  
    if (!registro) {
      throw new BadRequestException(
        'Código inválido',
      );
    }
  
    if (registro.expiraEn < new Date()) {
      throw new BadRequestException(
        'Código expirado',
      );
    }
  
    const passwordHash =
      await bcrypt.hash(password, 10);
  
    await this.usuariosService.actualizarPassword(
      email,
      passwordHash,
    );
  
    registro.usado = true;
  
    await this.resetRepository.save(
      registro,
    );
  
    return {
      message:
        'Contraseña actualizada correctamente',
    };
  }
  async loginGoogle(idToken: string) {
    const ticket = await this.googleClient.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
  
    const payload = ticket.getPayload();
  
    if (!payload) {
      throw new UnauthorizedException('Token inválido');
    }
  
    const email = payload.email;
    const nombre = payload.given_name;
    const apellido = payload.family_name;
    const foto = payload.picture;
  
    let usuario = await this.usuariosService.buscarPorEmail(email);
  
    if (!usuario) {
      usuario = await this.usuariosService.crearUsuarioGoogle({
        nombre,
        apellido,
        email,
        foto,
      });
    }
  
    return this.login(usuario);
  }


  // async loginConGoogle(idToken: string) {
  //   try {
  //     // 1️⃣ Intentar validar token con Google
  //     const ticket = await this.googleClient.verifyIdToken({
  //       idToken,
  //       audience: process.env.GOOGLE_CLIENT_ID,
  //     });

  //     const payload = ticket.getPayload();
  //     if (!payload) throw new UnauthorizedException('Token inválido');

  //     const { email, name, picture } = payload;

  //     // 2️⃣ Buscar o crear usuario
  //     let user = await this.usuariosService.buscarPorEmail(email);
  //     if (!user) {
  //       user = await this.usuariosService.crearUsuario({
  //         email,
  //         nombre: name,
  //         // foto: picture,
  //         googleAuth: true,
  //       });
  //     }

  //     // 3️⃣ Generar JWT interno
  //     const jwtPayload = { sub: user.id, email: user.email };
  //     const token = this.jwtService.sign(jwtPayload);

  //     return {
  //       access_token: token,
  //       user,
  //     };

  //   } catch (err) {
  //     console.warn('⚠️ Token no válido de Google, probando como token local...');
  //     const jwt = require('jsonwebtoken');

  //     try {
  //       // 4️⃣ Verificar token generado localmente (modo prueba)
  //       const payload = jwt.verify(idToken, process.env.JWT_SECRET || 'clave-secreta');

  //       const { email, name } = payload;

  //       let user = await this.usuariosService.buscarPorEmail(email);
  //       if (!user) {
  //         user = await this.usuariosService.crearUsuario({
  //           email,
  //           nombre: name,
  //           googleAuth: true,
  //         });
  //       }

  //       const jwtPayload = { sub: user.id, email: user.email };
  //       const token = this.jwtService.sign(jwtPayload);

  //       return {
  //         access_token: token,
  //         user,
  //         modo: 'local', // para saber que fue modo prueba
  //       };

  //     } catch (e) {
  //       console.error('❌ Token inválido:', e.message);
  //       throw new UnauthorizedException('Error al validar token (ni Google ni local)');
  //     }
  //   }
  // }

}
