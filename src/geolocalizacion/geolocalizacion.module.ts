import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { GeolocalizacionController } from './geolocalizacion.controller';
import { GeolocalizacionService } from './geolocalizacion.service';
import { Ubicacion, UbicacionSchema } from './schemas/ubicacion.schema';
import { GeolocalizacionGateway } from './geolocalizacion.gateway';
import { RedisModule } from '../redis/redis.module';
@Module({
  imports: [MongooseModule.forFeature([{ name: Ubicacion.name, schema: UbicacionSchema }])
  ],
  controllers: [GeolocalizacionController],
  providers: [GeolocalizacionService, GeolocalizacionGateway],
})
export class GeolocalizacionModule { }
