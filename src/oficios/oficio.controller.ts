import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { OficioService } from './oficio.service';
import { CreateOficioDto } from './dto/create-oficio.dto';
import { UpdateOficioDto } from './dto/update-oficio.dto';

@Controller('oficios')
export class OficioController {
  constructor(private readonly oficioService: OficioService) {}

  @Post()
  create(@Body() dto: CreateOficioDto) {
    return this.oficioService.create(dto);
  }

  @Get()
  findAll() {
    return this.oficioService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.oficioService.findOne(Number(id));
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() dto: UpdateOficioDto) {
    return this.oficioService.update(Number(id), dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.oficioService.remove(Number(id));
  }
}