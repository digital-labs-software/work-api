import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { ResenasService } from './resenas.service';
import { CreateResenaDto } from './dto/create-resena.dto';
import { UpdateResenaDto } from './dto/update-resena.dto';

@Controller('resenas')
export class ResenasController {
    constructor(private readonly resenasService: ResenasService) { }

    @Post()
    crear(@Body() dto: CreateResenaDto) {
        return this.resenasService.crear(dto);
    }

    @Get()
    findAll() {
        return this.resenasService.findAll();
    }

    @Get('trabajador/:trabajadorId')
    findByTrabajador(@Param('trabajadorId') trabajadorId: number) {
        return this.resenasService.findByTrabajador(Number(trabajadorId));
    }

    @Get('empleador/:empleadorId')
    findByEmpleador(@Param('empleadorId') empleadorId: number) {
        return this.resenasService.findByEmpleador(Number(empleadorId));
    }
    @Patch(':id')
    actualizar(
        @Param('id') id: number,
        @Body() dto: UpdateResenaDto,
    ) {
        return this.resenasService.actualizar(Number(id), dto);
    }
}