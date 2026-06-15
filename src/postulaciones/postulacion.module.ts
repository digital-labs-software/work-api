import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostulacionEntity } from './postulacion.entity';
import { PostulacionService } from './postulacion.service';
import { PostulacionController } from './postulacion.controller';
import { PublicacionEntity } from 'src/publicacion/publicacion.entity';
import { NotificationGateway } from 'src/notificaciones/notification.gateway';
import { TrabajadorEntity } from 'src/trabajadores/trabajador.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([PostulacionEntity, TrabajadorEntity, PublicacionEntity]),
  ],
  providers: [PostulacionService, NotificationGateway],
  controllers: [PostulacionController],
  exports: [PostulacionService],
})
export class PostulacionModule {}