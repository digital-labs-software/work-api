import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PerfilProfesional } from './entities/perfil-profesional.entity';
import { PerfilProfesionalService } from './perfil-profesional.service';
import { PerfilProfesionalController } from './perfil-profesional.controller';
import { TrabajadorEntity } from 'src/trabajadores/trabajador.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([PerfilProfesional, TrabajadorEntity,])
  ],
  controllers: [PerfilProfesionalController],
  providers: [PerfilProfesionalService],
})
export class PerfilProfesionalModule {}
