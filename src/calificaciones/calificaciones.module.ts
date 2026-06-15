import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CalificacionesService } from './calificaciones.service';
import { CalificacionesController } from './calificaciones.controller';
import { CalificacionEntity } from './calificacion.entity';

import { TrabajadorEntity } from 'src/trabajadores/trabajador.entity';
import { EmpleadorEntity } from 'src/empleadores/empleador.entity';
import { PublicacionEntity } from 'src/publicacion/publicacion.entity';
import { PostulacionEntity } from 'src/postulaciones/postulacion.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CalificacionEntity,
      TrabajadorEntity,
      EmpleadorEntity,
      PublicacionEntity,
      PostulacionEntity,
    ]),
  ],
  controllers: [CalificacionesController],
  providers: [CalificacionesService],
  exports: [CalificacionesService],
})
export class CalificacionesModule {}