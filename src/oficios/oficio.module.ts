import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OficioEntity } from './oficio.entity';
import { OficioService } from './oficio.service';
import { OficioController } from './oficio.controller';

@Module({
  imports: [TypeOrmModule.forFeature([OficioEntity])],
  providers: [OficioService],
  controllers: [OficioController],
  exports: [OficioService],
})
export class OficioModule {}