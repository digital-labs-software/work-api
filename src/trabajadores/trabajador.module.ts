import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TrabajadorEntity } from './trabajador.entity';
import { TrabajadorService } from './trabajador.service';
import { TrabajadorController } from './trabajador.controller';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { OficioEntity } from 'src/oficios/oficio.entity';
import { TrabajadorOficioEntity } from 'src/trabajador-oficios/trabajador-oficio.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TrabajadorEntity
      , Usuario
      , OficioEntity
      ,TrabajadorEntity,
       TrabajadorOficioEntity
      ])],
  providers: [TrabajadorService],
  controllers: [TrabajadorController],
  exports: [TrabajadorService],
})
export class TrabajadorModule {}