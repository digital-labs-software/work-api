import {
    Body,
    Controller,
    Get,
    Param,
    ParseIntPipe,
    Post,
} from '@nestjs/common';

import { ConversacionesService } from './conversaciones.service';

@Controller('conversaciones')
export class ConversacionesController {
    constructor(
        private readonly conversacionesService: ConversacionesService,
    ) { }

    @Post()
    crear(
        @Body()
        body: {
            usuario1Id: number;
            usuario2Id: number;
        },
    ) {
        return this.conversacionesService.crear(
            body.usuario1Id,
            body.usuario2Id,
        );
    }

    @Get('usuario/:usuarioId')
    listar(
        @Param('usuarioId', ParseIntPipe)
        usuarioId: number,
    ) {
        return this.conversacionesService.listarMisConversaciones(
            usuarioId,
        );
    }
    @Get(':id')
    obtener(
        @Param('id', ParseIntPipe) id: number,
    ) {
        return this.conversacionesService.obtenerPorId(id);
    }
}