import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UsuariosModule } from '../usuarios/usuarios.module';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { GoogleStrategy } from './google.strategy';
import { PasswordReset } from 'src/usuarios/entities/password-reset.entity';

@Module({
  imports: [
    PassportModule,

    UsuariosModule,

    TypeOrmModule.forFeature([
      PasswordReset,
    ]),

    JwtModule.register({
      secret: process.env.JWT_SECRET || 'secreto123',
      signOptions: {
        expiresIn: '1d',
      },
    }),
  ],
  providers: [AuthService, GoogleStrategy],
  controllers: [AuthController],
})
export class AuthModule {}