import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { CalificacionesService } from './calificaciones.service';
import { CalificarEmpresaDto } from './dto/calificar-empresa.dto';
import { CalificarTrabajadorDto } from './dto/create-calificacion.dto';

@ApiTags('Calificaciones')
@Controller('calificaciones')
export class CalificacionesController {
  constructor(
    private readonly calificacionesService: CalificacionesService,
  ) {}

  @Post('trabajador')
  @ApiOperation({
    summary: 'Empresa califica a un trabajador',
  })
  calificarTrabajador(@Body() dto: CalificarTrabajadorDto) {
    return this.calificacionesService.calificarTrabajador(dto);
  }

  @Post('empresa')
  @ApiOperation({
    summary: 'Trabajador califica a una empresa',
  })
  calificarEmpresa(@Body() dto: CalificarEmpresaDto) {
    return this.calificacionesService.calificarEmpresa(dto);
  }

  @Get('trabajador/:id/promedio')
  @ApiOperation({
    summary: 'Obtener promedio de calificación de un trabajador',
  })
  promedioTrabajador(@Param('id') id: string) {
    return this.calificacionesService.promedioTrabajador(Number(id));
  }

  @Get('empresa/:id/promedio')
  @ApiOperation({
    summary: 'Obtener promedio de calificación de una empresa',
  })
  promedioEmpresa(@Param('id') id: string) {
    return this.calificacionesService.promedioEmpresa(Number(id));
  }

  @Get('trabajador/:id')
  @ApiOperation({
    summary: 'Listar calificaciones recibidas por un trabajador',
  })
  listarPorTrabajador(@Param('id') id: string) {
    return this.calificacionesService.listarPorTrabajador(Number(id));
  }

  @Get('empresa/:id')
  @ApiOperation({
    summary: 'Listar calificaciones recibidas por una empresa',
  })
  listarPorEmpresa(@Param('id') id: string) {
    return this.calificacionesService.listarPorEmpresa(Number(id));
  }
}