import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ConversacionesController } from './conversaciones.controller';
import { ConversacionesService } from './conversaciones.service';

import { Conversacion } from './conversacion.entity';
import { ConversacionUsuario } from './conversacion-usuario.entity';
import { Usuario } from 'src/usuarios/entities/usuario.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Conversacion,
      ConversacionUsuario,
      Usuario,
    ]),
  ],
  controllers: [ConversacionesController],
  providers: [ConversacionesService],
  exports: [ConversacionesService],
})
export class ConversacionesModule {}