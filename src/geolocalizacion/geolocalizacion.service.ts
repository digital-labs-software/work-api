import { Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Ubicacion } from './schemas/ubicacion.schema';
import { CreateUbicacionDto } from './dto/create-ubicacion.dto';
import { UpdateUbicacionDto } from './dto/update-ubicacion.dto';
import { RedisService } from 'src/redis/redis.service';
import { RedisClientType } from 'redis';

@Injectable()
export class GeolocalizacionService {
  constructor(@InjectModel(Ubicacion.name) private model: Model<Ubicacion>,

) {}

  async create(dto: CreateUbicacionDto) {
    const { longitude, latitude, ...rest } = dto;
    const newUbicacion = new this.model({
      ...rest,
      location: { type: 'Point', coordinates: [longitude, latitude] },
    });
    return newUbicacion.save();
  }

  async update(id: string, dto: UpdateUbicacionDto) {
    const { longitude, latitude, ...rest } = dto;
    const updateData: any = { ...rest };
    if (longitude && latitude) {
      updateData.location = { type: 'Point', coordinates: [longitude, latitude] };
    }
    return this.model.findByIdAndUpdate(id, updateData, { new: true });
  }

  async findActivos() {
    return this.model.find({ activo: true });
  }

  async findCercanos(lat: number, lng: number, radioKm: number) {
    return this.model.find({
      location: {
        $nearSphere: {
          $geometry: { type: 'Point', coordinates: [lng, lat] },
          $maxDistance: radioKm * 1000,
        },
      },
    });
  }

  // async testRedis() {
  //   await this.redis.saveLocation("test1", -12.04318, -77.02824);
  //   return this.redis.getLocation("test1");
  // }


}
