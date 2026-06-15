// ubicacion.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UbicacionController } from './ubicacion.controller';
import { UbicacionService } from './ubicacion.service';
import { UbicacionGateway } from './ubicacion.gateway';
import { RedisModule } from '../redis/redis.module';

import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { PerfilProfesional } from 'src/perfil-profesional/entities/perfil-profesional.entity';

@Module({
  imports: [
    RedisModule,
    TypeOrmModule.forFeature([
      Usuario,
      PerfilProfesional,
    ]),
  ],
  controllers: [UbicacionController],
  providers: [UbicacionService, UbicacionGateway],
  exports: [UbicacionService],
})
export class UbicacionModule {}
