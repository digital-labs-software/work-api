import { Controller, Get, Post, Body, Patch, Param, Query } from '@nestjs/common';
import { GeolocalizacionService } from './geolocalizacion.service';
import { CreateUbicacionDto } from './dto/create-ubicacion.dto';
import { UpdateUbicacionDto } from './dto/update-ubicacion.dto';
import { ApiTags } from '@nestjs/swagger';
import { RedisService } from 'src/redis/redis.service';
@ApiTags('Geolocalización')
@Controller('ubicaciones')
export class GeolocalizacionController {
  constructor(private readonly service: GeolocalizacionService,    
              ) {}

  @Post()
  create(@Body() dto: CreateUbicacionDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateUbicacionDto) {
    return this.service.update(id, dto);
  }

  @Get('activos')
  findActivos() {
    return this.service.findActivos();
  }

  @Get('cercanos')
  findCercanos(
    @Query('lat') lat: number,
    @Query('lng') lng: number,
    @Query('radio') radio = 5,
  ) {
    return this.service.findCercanos(lat, lng, radio);
  }
  
  // 🔥 Endpoint para probar Redis
  // @Get('test-redis')
  // async testRedis() {
  //   const data = await this.service.testRedis();
  //   return {
  //     message: 'Redis funcionando correctamente',
  //     data,
  //   };
  // }
  
  
}
