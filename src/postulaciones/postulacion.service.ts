import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { PostulacionEntity } from './postulacion.entity';
import { CreatePostulacionDto } from './dto/create-postulacion.dto';
import { UpdatePostulacionDto } from './dto/update-postulacion.dto';

import { PublicacionEntity } from 'src/publicacion/publicacion.entity';
import { NotificationGateway } from 'src/notificaciones/notification.gateway';
import { TrabajadorEntity } from 'src/trabajadores/trabajador.entity';

@Injectable()
export class PostulacionService {
  constructor(
    @InjectRepository(PostulacionEntity)
    private postulacionRepo: Repository<PostulacionEntity>,

    @InjectRepository(TrabajadorEntity)
    private trabajadorRepo: Repository<TrabajadorEntity>,

    @InjectRepository(PublicacionEntity)
    private publicacionRepo: Repository<PublicacionEntity>,

    private readonly notificationGateway: NotificationGateway,
  ) { }

  async create(trabajadorUsuarioId: number, dto: CreatePostulacionDto) {
    const trabajador = await this.trabajadorRepo.findOne({
      where: { usuarioId: trabajadorUsuarioId },
      relations: ['usuario'],
    });

    if (!trabajador) {
      throw new BadRequestException('Solo trabajadores pueden postular');
    }

    const publicacion = await this.publicacionRepo.findOne({
      where: { id: dto.publicacionId },
      relations: ['empleador', 'empleador.usuario'],
    });

    if (!publicacion) {
      throw new NotFoundException('Publicación no encontrada');
    }

    const existe = await this.postulacionRepo.findOne({
      where: {
        trabajador: { id: trabajador.id },
        publicacion: { id: dto.publicacionId },
      },
    });

    if (existe) {
      throw new BadRequestException('Ya postulaste a esta publicación');
    }

    const postulacion = this.postulacionRepo.create({
      trabajador,
      publicacion,
    });

    this.notificationGateway.notifyUser(publicacion.empleador.usuario.id, {
      tipo: 'POSTULACION',
      mensaje: `👷 Nuevo postulante a tu publicación`,
      publicacionId: publicacion.id,
      trabajadorId: trabajador.usuario.id,
    });

    return this.postulacionRepo.save(postulacion);
  }

  async findByPublicacion(publicacionId: number) {
    return this.postulacionRepo.find({
      where: { publicacion: { id: publicacionId } },
      relations: ['trabajador', 'trabajador.usuario', 'publicacion'],
      order: { fechaPostulacion: 'DESC' },
    });
  }

  async updateEstado(postulacionId: number, dto: UpdatePostulacionDto) {
    const postulacion = await this.postulacionRepo.findOne({
      where: { id: postulacionId },
      relations: ['publicacion', 'publicacion.empleador', 'publicacion.empleador.usuario'],
    });

    if (!postulacion) {
      throw new NotFoundException('Postulación no encontrada');
    }

    postulacion.estado = dto.estado;
    return this.postulacionRepo.save(postulacion);
  }
  async yaPostulo(
    usuarioId: number,
    publicacionId: number,
  ) {
    const existe = await this.postulacionRepo.findOne({
      where: {
        trabajador: {
          usuario: {
            id: usuarioId,
          },
        },
        publicacion: {
          id: publicacionId,
        },
      },
    });

    return {
      yaPostulo: !!existe,
    };
  }
  async findByUsuario(usuarioId: number) {
    return this.postulacionRepo.find({
      where: {
        trabajador: {
          usuario: {
            id: usuarioId,
          },
        },
      },
      relations: [
        'publicacion',
        'publicacion.empleador',
      ],
      order: {
        fechaPostulacion: 'DESC',
      },
    });
  }
}