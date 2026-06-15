import {
    Injectable,
    NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Conversacion } from './conversacion.entity';
import { ConversacionUsuario } from './conversacion-usuario.entity';
import { Usuario } from 'src/usuarios/entities/usuario.entity';

@Injectable()
export class ConversacionesService {
    constructor(
        @InjectRepository(Conversacion)
        private readonly conversacionRepo: Repository<Conversacion>,

        @InjectRepository(ConversacionUsuario)
        private readonly convUsuarioRepo: Repository<ConversacionUsuario>,

        @InjectRepository(Usuario)
        private readonly usuarioRepo: Repository<Usuario>,
    ) { }

    async crear(usuario1Id: number, usuario2Id: number) {

        const existente =
            await this.buscarConversacion(
                usuario1Id,
                usuario2Id,
            );

        if (existente) {
            return existente;
        }
        const usuario1 = await this.usuarioRepo.findOne({
            where: { id: usuario1Id },
        });

        const usuario2 = await this.usuarioRepo.findOne({
            where: { id: usuario2Id },
        });

        if (!usuario1 || !usuario2) {
            throw new NotFoundException('Usuario no encontrado');
        }

        const conversacion = this.conversacionRepo.create();

        const nuevaConversacion =
            await this.conversacionRepo.save(conversacion);

        const participante1 = this.convUsuarioRepo.create({
            usuario: usuario1,
            conversacion: nuevaConversacion,
        });

        const participante2 = this.convUsuarioRepo.create({
            usuario: usuario2,
            conversacion: nuevaConversacion,
        });

        await this.convUsuarioRepo.save([
            participante1,
            participante2,
        ]);

        return nuevaConversacion;
    }

    async listarMisConversaciones(usuarioId: number) {
        const conversaciones = await this.convUsuarioRepo.find({
            where: {
                usuario: {
                    id: usuarioId,
                },
            },

            relations: [
                'conversacion',
                'conversacion.ultimo_usuario',
                'conversacion.participantes',
                'conversacion.participantes.usuario',
            ],

            order: {
                conversacion: {
                    ultimo_mensaje_en: 'DESC',
                },
            },

            take: 20,
        });

        return conversaciones.map((item) => {
            const participantes = item.conversacion.participantes.map(
                (p) => p.usuario,
            );

            const origen = participantes.find(
                (u) => u.id === usuarioId,
            );

            const destino = participantes.find(
                (u) => u.id !== usuarioId,
            );

            return {
                ...item,
                usuarioOrigen: origen
                    ? {
                        id: origen.id,
                        nombre: origen.nombre,
                        apellido: origen.apellido,
                        foto_url: origen.foto_url,
                    }
                    : null,

                usuarioDestino: destino
                    ? {
                        id: destino.id,
                        nombre: destino.nombre,
                        apellido: destino.apellido,
                        foto_url: destino.foto_url,
                    }
                    : null,
            };
        });
    }
    async obtenerPorId(id: number) {
        const conversacion = await this.conversacionRepo.findOne({
            where: { id },
            relations: [
                'participantes',
                'participantes.usuario',
                'mensajes',
                'mensajes.usuario',
            ],
        });

        if (!conversacion) {
            throw new NotFoundException(
                'Conversación no encontrada',
            );
        }

        return conversacion;
    }
    async buscarConversacion(
        usuario1Id: number,
        usuario2Id: number,
    ) {
        const conversaciones =
            await this.convUsuarioRepo.find({
                where: {
                    usuario: {
                        id: usuario1Id,
                    },
                },
                relations: ['conversacion'],
            });

        for (const item of conversaciones) {
            const existe = await this.convUsuarioRepo.findOne({
                where: {
                    conversacion: {
                        id: item.conversacion.id,
                    },
                    usuario: {
                        id: usuario2Id,
                    },
                },
            });

            if (existe) {
                return item.conversacion;
            }
        }

        return null;
    }
}