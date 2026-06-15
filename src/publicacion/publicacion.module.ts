import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PublicacionEntity } from './publicacion.entity';
import { PublicacionService } from './publicacion.service';
import { PublicacionController } from './publicacion.controller';
import { NotificationGateway } from 'src/notificaciones/notification.gateway';
import { UbicacionModule } from 'src/redis/ubicacion.module';
import { EmpleadorEntity } from 'src/empleadores/empleador.entity';
import { TrabajadorEntity } from 'src/trabajadores/trabajador.entity';
import { OficioEntity } from 'src/oficios/oficio.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([PublicacionEntity, EmpleadorEntity, TrabajadorEntity,OficioEntity]),
    UbicacionModule,
  ],
  providers: [PublicacionService, NotificationGateway],
  controllers: [PublicacionController],
  exports: [PublicacionService],
})
export class PublicacionModule {}