import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { EmpleadorService } from './empleador.service';
import { CreateEmpleadorDto } from './dto/create-empleador.dto';
import { UpdateEmpleadorDto } from './dto/update-empleador.dto';

@Controller('empleadores')
export class EmpleadorController {
  constructor(private readonly empleadorService: EmpleadorService) {}

  @Post()
  create(@Body() dto: CreateEmpleadorDto) {
    return this.empleadorService.create(dto);
  }

  @Get()
  findAll() {
    return this.empleadorService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.empleadorService.findOne(Number(id));
  }

  @Get('usuario/:usuarioId')
  findByUsuario(@Param('usuarioId') usuarioId: number) {
    return this.empleadorService.findByUsuario(Number(usuarioId));
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() dto: UpdateEmpleadorDto) {
    return this.empleadorService.update(Number(id), dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.empleadorService.remove(Number(id));
  }
}