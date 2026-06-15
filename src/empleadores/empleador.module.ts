import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmpleadorEntity } from './empleador.entity';
import { EmpleadorService } from './empleador.service';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { EmpleadorController } from './empleador.controller';

@Module({
  imports: [TypeOrmModule.forFeature([EmpleadorEntity, Usuario])],
  providers: [EmpleadorService],
  controllers: [EmpleadorController],
  exports: [EmpleadorService],
})
export class EmpleadorModule {}