import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { MensajesService } from './mensajes.service';
import { MensajesController } from './mensajes.controller';

import { Mensaje } from './mensaje.entity';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { Conversacion } from 'src/conversaciones/conversacion.entity';
import { ConversacionUsuario } from 'src/conversaciones/conversacion-usuario.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Mensaje,
      Usuario,
      Conversacion,
      ConversacionUsuario,
    ]),
  ],
  providers: [MensajesService],
  controllers: [MensajesController],
  exports: [MensajesService],
})
export class MensajesModule {}