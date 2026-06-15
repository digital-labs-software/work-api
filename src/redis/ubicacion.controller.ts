import { Controller, Post, Get, Body, Param, Query } from '@nestjs/common';
import { UbicacionService } from './ubicacion.service';

@Controller('ubicacion')
export class UbicacionController {
    constructor(private readonly service: UbicacionService) { }

    @Post()
    async recibirUbicacion(@Body() body: any) {
        const {
            userId,
            lat,
            lng,
            foto_url,
            tituloProfesional,
        } = body;

        return this.service.guardarUbicacion(
            userId,
            lat,
            lng,
            foto_url ?? null,
            tituloProfesional ?? null,
        );
    }

    @Get(':userId')
    async obtenerUbicacion(@Param('userId') userId: string) {
        return this.service.obtenerUbicacion(userId);
    }
    @Get()
    async listar() {
        return this.service.listarTodos();
    }
    // Endpoint híbrido
    @Get('hibrido/:userId')
    async obtenerHibrido(@Param('userId') userId: string) {
        return this.service.obtenerHibrido(userId);
    }
    @Get('cercanos')
    async obtenerCercanos(
        @Query('lat') lat: number,
        @Query('lng') lng: number,
        @Query('radio') radio = 5, // km
    ) {
        return this.service.obtenerCercanos(Number(lat), Number(lng), Number(radio));
    }

}
