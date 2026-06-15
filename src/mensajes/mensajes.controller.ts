import {
    Body,
    Controller,
    Get,
    Param,
    ParseIntPipe,
    Patch,
    Post,
} from '@nestjs/common';

import { MensajesService } from './mensajes.service';
import { CreateMensajeDto } from './dto/create-mensaje.dto';

@Controller('mensajes')
export class MensajesController {
    constructor(private readonly mensajesService: MensajesService) { }

    @Post()
    enviar(@Body() dto: CreateMensajeDto) {
        return this.mensajesService.enviar(dto);
    }

    @Get('conversacion/:id')
    listar(
        @Param('id', ParseIntPipe) id: number,
    ) {
        return this.mensajesService.listarPorConversacion(id);
    }

    @Patch('leer/:conversacionId/:usuarioId')
    marcarLeido(
        @Param('conversacionId', ParseIntPipe)
        conversacionId: number,

        @Param('usuarioId', ParseIntPipe)
        usuarioId: number,
    ) {
        return this.mensajesService.marcarComoLeido(
            conversacionId,
            usuarioId,
        );
    }
}