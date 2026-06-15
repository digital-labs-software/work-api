import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Put,
  Delete,
  ParseIntPipe,
  Patch,
} from '@nestjs/common';

import { PublicacionService } from './publicacion.service';
import { CreatePublicacionDto } from './dto/create-publicacion.dto';
import { UpdatePublicacionDto } from './dto/update-publicacion.dto';
import { NotificarPublicacionDto } from './dto/notificar-publicacion.dto';
import { BuscarPublicacionesCercanasDto } from './dto/buscar-publicaciones-cercanas';
import { UpdateEstadoPublicacionDto } from './dto/update-estado-publicacion.dto';

@Controller('publicacion')
export class PublicacionController {
  constructor(
    private readonly publicacionService: PublicacionService,
  ) { }

  // 🔹 Crear Publicación
  @Post()
  create(@Body() data: CreatePublicacionDto) {
    return this.publicacionService.create(data);
  }

  // 🔹 Listar todas las publicaciones
  @Get()
  findAll() {
    return this.publicacionService.findAll();
  }

  // 🔹 Listar publicaciones por usuario (ANTES que :id)
  @Get('usuario/:usuarioId')
  findByUsuario(
    @Param('usuarioId', ParseIntPipe) usuarioId: number,
  ) {
    return this.publicacionService.findByUsuario(usuarioId);
  }

  @Post('cercanas')
  findCercanas(
    @Body() dto: BuscarPublicacionesCercanasDto,
  ) {
    return this.publicacionService.findCercanas(
      Number(dto.lat),
      Number(dto.lng),
      Number(dto.radioKm ?? 3),
      dto.oficioIds ?? [],
      dto.categoriaIds ?? [],
    );
  }
  // 🔹 Notificar trabajadores cercanos
  @Post('notificar')
  notificar(@Body() dto: NotificarPublicacionDto) {
    return this.publicacionService.notificarCercanos(
      dto.empresaId,
      dto.publicacionId,
      dto.lat,
      dto.lng,
      dto.radio,
    );
  }
  // 🔹 Obtener una publicación por ID
  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.publicacionService.findOne(id);
  }

  // 🔹 Actualizar publicación
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdatePublicacionDto,
  ) {
    return this.publicacionService.update(id, data);
  }

  // 🔹 Eliminar publicación
  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.publicacionService.remove(id);
  }

  @Patch(':id/estado')
  updateEstado(
    @Param('id') id: number,
    @Body() dto: UpdateEstadoPublicacionDto,
  ) {
    return this.publicacionService.updateEstado(
      Number(id),
      dto,
    );
  }



}