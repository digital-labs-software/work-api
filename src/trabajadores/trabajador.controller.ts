import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { TrabajadorService } from './trabajador.service';
import { CreateTrabajadorDto } from './dto/create-trabajador.dto';
import { UpdateTrabajadorDto } from './dto/update-trabajador.dto';

@Controller('trabajadores')
export class TrabajadorController {
  constructor(private readonly trabajadorService: TrabajadorService) { }

  @Post()
  create(@Body() dto: CreateTrabajadorDto) {
    return this.trabajadorService.create(dto);
  }

  @Get()
  findAll() {
    return this.trabajadorService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.trabajadorService.findOne(Number(id));
  }

  @Get('usuario/:usuarioId')
  findByUsuario(@Param('usuarioId') usuarioId: number) {
    return this.trabajadorService.findByUsuario(Number(usuarioId));
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() dto: UpdateTrabajadorDto) {
    return this.trabajadorService.update(Number(id), dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.trabajadorService.remove(Number(id));
  }
  @Patch(':id/disponibilidad')
  cambiarDisponibilidad(
    @Param('id') id: number,
    @Body('disponible') disponible: boolean,
  ) {
    return this.trabajadorService.cambiarDisponibilidad(
      Number(id),
      disponible,
    );
  }
}