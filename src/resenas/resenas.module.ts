import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ResenaEntity } from './resena.entity';
import { ResenasService } from './resenas.service';
import { ResenasController } from './resenas.controller';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { TrabajadorEntity } from 'src/trabajadores/trabajador.entity';
import { EmpleadorEntity } from 'src/empleadores/empleador.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ResenaEntity,
      Usuario,
      TrabajadorEntity,
      EmpleadorEntity,
    ]),
  ],
  controllers: [ResenasController],
  providers: [ResenasService],
})
export class ResenasModule {}