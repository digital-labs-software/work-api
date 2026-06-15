import {
    Injectable,
    NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Mensaje } from './mensaje.entity';
import { CreateMensajeDto } from './dto/create-mensaje.dto';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { Conversacion } from 'src/conversaciones/conversacion.entity';
import { ConversacionUsuario } from 'src/conversaciones/conversacion-usuario.entity';

@Injectable()
export class MensajesService {
    constructor(
        @InjectRepository(Mensaje)
        private readonly mensajeRepo: Repository<Mensaje>,

        @InjectRepository(Usuario)
        private readonly usuarioRepo: Repository<Usuario>,

        @InjectRepository(Conversacion)
        private readonly conversacionRepo: Repository<Conversacion>,

        @InjectRepository(ConversacionUsuario)
        private readonly convUsuarioRepo: Repository<ConversacionUsuario>,
    ) { }

    async enviar(dto: CreateMensajeDto) {
        const usuario = await this.usuarioRepo.findOne({
            where: { id: dto.usuarioId },
        });

        if (!usuario) {
            throw new NotFoundException('Usuario no encontrado');
        }

        const conversacion = await this.conversacionRepo.findOne({
            where: { id: dto.conversacionId },
            relations: ['participantes', 'participantes.usuario'],
        });

        if (!conversacion) {
            throw new NotFoundException('Conversación no encontrada');
        }

        const mensaje = this.mensajeRepo.create({
            usuario,
            conversacion,
            mensaje: dto.mensaje,
            tipo_mensaje: dto.tipoMensaje as any,
        });

        await this.mensajeRepo.save(mensaje);

        conversacion.ultimo_mensaje = dto.mensaje;
        conversacion.ultimo_usuario = usuario;
        conversacion.ultimo_mensaje_en = new Date();

        await this.conversacionRepo.save(conversacion);

        for (const participante of conversacion.participantes) {
            if (participante.usuario.id !== usuario.id) {
                participante.no_leidos += 1;
                await this.convUsuarioRepo.save(participante);
            }
        }

        return mensaje;
    }

    async listarPorConversacion(
        conversacionId: number,
      ) {
      
        return this.mensajeRepo.find({
          where: {
            conversacion: {
              id: conversacionId,
            },
          },
      
          relations: [
            'usuario',
          ],
      
          order: {
            creado_en: 'DESC',
          },
      
          take: 20,
        });
      }

    async marcarComoLeido(
        conversacionId: number,
        usuarioId: number,
      ) {
      
        // buscar relación usuario-conversación
        const relacion =
          await this.convUsuarioRepo.findOne({
            where: {
              conversacion: {
                id: conversacionId,
              },
              usuario: {
                id: usuarioId,
              },
            },
            relations: [
              'usuario',
              'conversacion',
            ],
          });
      
        if (!relacion) {
          throw new NotFoundException(
            'Participante no encontrado',
          );
        }
      
        // resetear no leídos
        relacion.no_leidos = 0;
      
        await this.convUsuarioRepo.save(relacion);
      
        // marcar mensajes como leídos
        await this.mensajeRepo.update(
          {
            conversacion: {
              id: conversacionId,
            },
          },
          {
            leido: true,
          },
        );
      
        return {
          message: 'Mensajes marcados como leídos',
        };
      }
    
}
