import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';

import { PostulacionService } from './postulacion.service';
import { CreatePostulacionDto } from './dto/create-postulacion.dto';
import { UpdatePostulacionDto } from './dto/update-postulacion.dto';

@ApiTags('Postulaciones')
@Controller('postulaciones')
export class PostulacionController {
  constructor(
    private readonly postulacionService: PostulacionService,
  ) { }

  /**
   * 📩 Crear una nueva postulación
   * Un trabajador se postula a una publicación.
   * El ID del usuario trabajador viene por parámetro.
   */
  @Post(':trabajadorUsuarioId')
  @ApiOperation({
    summary: 'Crear postulación',
    description: 'Un trabajador se postula a una publicación',
  })
  @ApiParam({
    name: 'trabajadorUsuarioId',
    description: 'ID del usuario trabajador',
    example: 1,
  })
  @ApiBody({ type: CreatePostulacionDto })
  create(
    @Param('trabajadorUsuarioId') trabajadorUsuarioId: string,
    @Body() dto: CreatePostulacionDto,
  ) {
    return this.postulacionService.create(
      Number(trabajadorUsuarioId),
      dto,
    );
  }

  /**
   * 📋 Listar postulantes por publicación
   * La empresa visualiza todos los postulantes
   * asociados a una publicación específica.
   */
  @Get('/publicacion/:id')
  @ApiOperation({
    summary: 'Listar postulaciones por publicación',
  })
  @ApiParam({
    name: 'id',
    description: 'ID de la publicación',
    example: 1,
  })
  findByPublicacion(@Param('id') id: string) {
    return this.postulacionService.findByPublicacion(Number(id));
  }

  /**
   * ✅ Actualizar estado de postulación
   * La empresa puede aceptar o rechazar
   * una postulación específica.
   */
  @Patch('/:id')
  @ApiOperation({
    summary: 'Actualizar estado de postulación',
    description: 'Aceptar o rechazar una postulación',
  })
  @ApiParam({
    name: 'id',
    description: 'ID de la postulación',
    example: 10,
  })
  @ApiBody({ type: UpdatePostulacionDto })
  updateEstado(
    @Param('id') id: string,
    @Body() dto: UpdatePostulacionDto,
  ) {
    return this.postulacionService.updateEstado(
      Number(id),
      dto,
    );
  }
  @Get('ya-postulo/:usuarioId/:publicacionId')
  yaPostulo(
    @Param('usuarioId') usuarioId: number,
    @Param('publicacionId') publicacionId: number,
  ) {
    return this.postulacionService.yaPostulo(
      Number(usuarioId),
      Number(publicacionId),
    );
  }
  @Get('usuario/:usuarioId')
  findByUsuario(
    @Param('usuarioId') usuarioId: number,
  ) {
    return this.postulacionService.findByUsuario(
      Number(usuarioId),
    );
  }
}