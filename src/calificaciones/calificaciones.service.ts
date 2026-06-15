import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CalificacionEntity } from './calificacion.entity';

import { TrabajadorEntity } from 'src/trabajadores/trabajador.entity';
import { EmpleadorEntity } from 'src/empleadores/empleador.entity';
import { PublicacionEntity } from 'src/publicacion/publicacion.entity';
import { PostulacionEntity } from 'src/postulaciones/postulacion.entity';
import { EstadoPostulacion } from 'src/postulaciones/estado-postulacion.enum';

import { CalificarEmpresaDto } from './dto/calificar-empresa.dto';
import { TipoCalificacion } from './complementario/tipo-calificacion.enum';
import { CalificarTrabajadorDto } from './dto/create-calificacion.dto';

@Injectable()
export class CalificacionesService {
  constructor(
    @InjectRepository(CalificacionEntity)
    private readonly calificacionRepo: Repository<CalificacionEntity>,

    @InjectRepository(TrabajadorEntity)
    private readonly trabajadorRepo: Repository<TrabajadorEntity>,

    @InjectRepository(EmpleadorEntity)
    private readonly empleadorRepo: Repository<EmpleadorEntity>,

    @InjectRepository(PublicacionEntity)
    private readonly publicacionRepo: Repository<PublicacionEntity>,

    @InjectRepository(PostulacionEntity)
    private readonly postulacionRepo: Repository<PostulacionEntity>,
  ) {}

  async calificarTrabajador(dto: CalificarTrabajadorDto) {
    const trabajador = await this.trabajadorRepo.findOne({
      where: { id: dto.trabajadorId },
    });

    if (!trabajador) {
      throw new NotFoundException('Trabajador no encontrado');
    }

    const empleador = await this.empleadorRepo.findOne({
      where: { id: dto.empleadorId },
    });

    if (!empleador) {
      throw new NotFoundException('Empleador no encontrado');
    }

    const publicacion = await this.publicacionRepo.findOne({
      where: { id: dto.publicacionId },
      relations: ['empleador'],
    });

    if (!publicacion) {
      throw new NotFoundException('Publicación no encontrada');
    }

    if (publicacion.empleador.id !== empleador.id) {
      throw new BadRequestException(
        'Este empleador no pertenece a esta publicación',
      );
    }

    const postulacion = await this.postulacionRepo.findOne({
      where: {
        trabajador: { id: trabajador.id },
        publicacion: { id: publicacion.id },
        estado: EstadoPostulacion.ACEPTADO,
      },
    });

    if (!postulacion) {
      throw new BadRequestException(
        'Solo se puede calificar a un trabajador aceptado en la publicación',
      );
    }

    const yaExiste = await this.calificacionRepo.findOne({
      where: {
        trabajador: { id: trabajador.id },
        empleador: { id: empleador.id },
        publicacion: { id: publicacion.id },
        tipo: TipoCalificacion.EMPRESA_A_TRABAJADOR,
      },
    });

    if (yaExiste) {
      throw new BadRequestException(
        'Este trabajador ya fue calificado por esta empresa en esta publicación',
      );
    }

    const calificacion = this.calificacionRepo.create({
      trabajador,
      empleador,
      publicacion,
      tipo: TipoCalificacion.EMPRESA_A_TRABAJADOR,
      puntaje: dto.puntaje,
      comentario: dto.comentario,
    });

    return this.calificacionRepo.save(calificacion);
  }

  async calificarEmpresa(dto: CalificarEmpresaDto) {
    const trabajador = await this.trabajadorRepo.findOne({
      where: { id: dto.trabajadorId },
    });

    if (!trabajador) {
      throw new NotFoundException('Trabajador no encontrado');
    }

    const empleador = await this.empleadorRepo.findOne({
      where: { id: dto.empleadorId },
    });

    if (!empleador) {
      throw new NotFoundException('Empleador no encontrado');
    }

    const publicacion = await this.publicacionRepo.findOne({
      where: { id: dto.publicacionId },
      relations: ['empleador'],
    });

    if (!publicacion) {
      throw new NotFoundException('Publicación no encontrada');
    }

    if (publicacion.empleador.id !== empleador.id) {
      throw new BadRequestException(
        'Esta empresa no pertenece a esta publicación',
      );
    }

    const postulacion = await this.postulacionRepo.findOne({
      where: {
        trabajador: { id: trabajador.id },
        publicacion: { id: publicacion.id },
        estado: EstadoPostulacion.ACEPTADO,
      },
    });

    if (!postulacion) {
      throw new BadRequestException(
        'Solo se puede calificar a una empresa donde el trabajador fue aceptado',
      );
    }

    const yaExiste = await this.calificacionRepo.findOne({
      where: {
        trabajador: { id: trabajador.id },
        empleador: { id: empleador.id },
        publicacion: { id: publicacion.id },
        tipo: TipoCalificacion.TRABAJADOR_A_EMPRESA,
      },
    });

    if (yaExiste) {
      throw new BadRequestException(
        'Esta empresa ya fue calificada por este trabajador en esta publicación',
      );
    }

    const calificacion = this.calificacionRepo.create({
      trabajador,
      empleador,
      publicacion,
      tipo: TipoCalificacion.TRABAJADOR_A_EMPRESA,
      puntaje: dto.puntaje,
      comentario: dto.comentario,
    });

    return this.calificacionRepo.save(calificacion);
  }

  async promedioTrabajador(trabajadorId: number) {
    const result = await this.calificacionRepo
      .createQueryBuilder('calificacion')
      .select('AVG(calificacion.puntaje)', 'promedio')
      .addSelect('COUNT(calificacion.id)', 'total')
      .where('calificacion.trabajadorId = :trabajadorId', { trabajadorId })
      .andWhere('calificacion.tipo = :tipo', {
        tipo: TipoCalificacion.EMPRESA_A_TRABAJADOR,
      })
      .getRawOne();

    return {
      trabajadorId,
      promedio: Number(result.promedio || 0),
      totalCalificaciones: Number(result.total || 0),
    };
  }

  async promedioEmpresa(empleadorId: number) {
    const result = await this.calificacionRepo
      .createQueryBuilder('calificacion')
      .select('AVG(calificacion.puntaje)', 'promedio')
      .addSelect('COUNT(calificacion.id)', 'total')
      .where('calificacion.empleadorId = :empleadorId', { empleadorId })
      .andWhere('calificacion.tipo = :tipo', {
        tipo: TipoCalificacion.TRABAJADOR_A_EMPRESA,
      })
      .getRawOne();

    return {
      empleadorId,
      promedio: Number(result.promedio || 0),
      totalCalificaciones: Number(result.total || 0),
    };
  }

  async listarPorTrabajador(trabajadorId: number) {
    return this.calificacionRepo.find({
      where: {
        trabajador: { id: trabajadorId },
        tipo: TipoCalificacion.EMPRESA_A_TRABAJADOR,
      },
      relations: ['empleador', 'publicacion'],
      order: { fecha: 'DESC' },
    });
  }

  async listarPorEmpresa(empleadorId: number) {
    return this.calificacionRepo.find({
      where: {
        empleador: { id: empleadorId },
        tipo: TipoCalificacion.TRABAJADOR_A_EMPRESA,
      },
      relations: ['trabajador', 'publicacion'],
      order: { fecha: 'DESC' },
    });
  }
}