import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';

import { PublicacionEntity } from './publicacion.entity';
import { CreatePublicacionDto } from './dto/create-publicacion.dto';
import { UpdatePublicacionDto } from './dto/update-publicacion.dto';

import { EmpleadorEntity } from 'src/empleadores/empleador.entity';
import { NotificationGateway } from '../notificaciones/notification.gateway';
import { UbicacionService } from 'src/redis/ubicacion.service';
import { TrabajadorEntity } from 'src/trabajadores/trabajador.entity';
import { OficioEntity } from 'src/oficios/oficio.entity';
import { UpdateEstadoPublicacionDto } from './dto/update-estado-publicacion.dto';

@Injectable()
export class PublicacionService {
  constructor(
    @InjectRepository(PublicacionEntity)
    private readonly publicacionRepo: Repository<PublicacionEntity>,

    @InjectRepository(OficioEntity)
    private readonly oficioRepo: Repository<OficioEntity>,

    @InjectRepository(EmpleadorEntity)
    private readonly empleadorRepo: Repository<EmpleadorEntity>,

    @InjectRepository(TrabajadorEntity)
    private readonly trabajadorRepo: Repository<TrabajadorEntity>,


    private readonly notificationGateway: NotificationGateway,
    private readonly ubicacionService: UbicacionService,
  ) { }

  async create(data: CreatePublicacionDto) {
    const empleador = await this.empleadorRepo.findOne({
      where: { usuarioId: data.usuarioId },
      relations: ['usuario'],
    });

    if (!empleador) {
      throw new NotFoundException('Empleador no encontrado para este usuario');
    }


    // 🔥 buscar oficios
    const oficios = data.oficioIds?.length
      ? await this.oficioRepo.findBy({ id: In(data.oficioIds) })
      : [];

    if (oficios.length !== data.oficioIds.length) {
      throw new BadRequestException('Uno o más oficios no existen');
    }

    const nuevaPublicacion = this.publicacionRepo.create({
      titulo: data.titulo,
      descripcion: data.descripcion,
      fecha: new Date(),
      empleador,
      oficios,
      duracionEstimada: data.duracionEstimada,
      pagoMin: data.pagoMin,
      pagoMax: data.pagoMax,
      direccion: data.direccion,
      lat: data.lat,
      lng: data.lng,
    });

    return await this.publicacionRepo.save(nuevaPublicacion);
  }

  async findAll() {
    return this.publicacionRepo
      .createQueryBuilder('publicacion')
      .leftJoinAndSelect('publicacion.empleador', 'empleador')
      .leftJoinAndSelect('publicacion.oficios', 'oficio')
      .loadRelationCountAndMap(
        'publicacion.cantidadPostulantes',
        'publicacion.postulaciones',
      )
      .orderBy('publicacion.fecha', 'DESC')
      .getMany();
  }
  async findCercanas(
    lat: number,
    lng: number,
    radioKm = 3,
    oficioIds: number[] = [],
    categoriaIds: number[] = [],
  ) {
    const distanciaSql = `
      6371 * acos(
        LEAST(1, GREATEST(-1,
          cos(radians(:lat)) *
          cos(radians(publicacion.lat)) *
          cos(radians(publicacion.lng) - radians(:lng)) +
          sin(radians(:lat)) *
          sin(radians(publicacion.lat))
        ))
      )
    `;
  
    const query = this.publicacionRepo
      .createQueryBuilder('publicacion')
      .leftJoinAndSelect(
        'publicacion.empleador',
        'empleador',
      )
      .leftJoinAndSelect(
        'empleador.usuario',
        'usuario',
      )
      .leftJoinAndSelect(
        'publicacion.oficios',
        'oficio',
      )
      .leftJoinAndSelect(
        'oficio.categoria',
        'categoria',
      )
      .loadRelationCountAndMap(
        'publicacion.cantidadPostulantes',
        'publicacion.postulaciones',
      )
      .addSelect(
        distanciaSql,
        'distanciaKm',
      )
      .where('publicacion.lat IS NOT NULL')
      .andWhere('publicacion.lng IS NOT NULL')
      .andWhere(
        `${distanciaSql} <= :radioKm`,
      )
      .setParameters({
        lat,
        lng,
        radioKm,
      });
  
    // filtro por oficios
    if (oficioIds.length > 0) {
      query.andWhere(
        'oficio.id IN (:...oficioIds)',
        { oficioIds },
      );
    }
  
    // filtro por categorías
    if (categoriaIds.length > 0) {
      query.andWhere(
        'categoria.id IN (:...categoriaIds)',
        { categoriaIds },
      );
    }
  
    const { entities, raw } =
      await query
        .orderBy('"distanciaKm"', 'ASC')
        .getRawAndEntities();
  
    return entities.map(
      (publicacion, index) => ({
        ...publicacion,
        distanciaKm: Number(
          Number(
            raw[index].distanciaKm,
          ).toFixed(2),
        ),
      }),
    );
  }

  async findByUsuario(usuarioId: number) {
    return this.publicacionRepo
      .createQueryBuilder('publicacion')
      .leftJoinAndSelect('publicacion.empleador', 'empleador')
      .leftJoinAndSelect('empleador.usuario', 'usuario')
      .leftJoinAndSelect('publicacion.oficios', 'oficio')
      .loadRelationCountAndMap(
        'publicacion.cantidadPostulantes',
        'publicacion.postulaciones',
      )
      .where('usuario.id = :usuarioId', { usuarioId })
      .orderBy('publicacion.fecha', 'DESC')
      .getMany();
  }

  async findOne(id: number) {
    const publicacion = await this.publicacionRepo.findOne({
      where: { id },
      relations: { empleador: { usuario: true } },
    });

    if (!publicacion) {
      throw new NotFoundException('Publicación no encontrada');
    }

    return publicacion;
  }

  async update(id: number, data: UpdatePublicacionDto) {
    const publicacion = await this.publicacionRepo.findOne({
      where: { id },
    });

    if (!publicacion) {
      throw new NotFoundException('Publicación no encontrada');
    }

    // 🔥 actualizar oficios
    if (data.oficioIds) {
      const oficios = await this.oficioRepo.findBy({
        id: In(data.oficioIds),
      });

      if (oficios.length !== data.oficioIds.length) {
        throw new BadRequestException('Uno o más oficios no existen');
      }

      publicacion.oficios = oficios;
    }

    // actualizar campos normales
    if (data.titulo !== undefined) publicacion.titulo = data.titulo;
    if (data.descripcion !== undefined) publicacion.descripcion = data.descripcion;
    if (data.duracionEstimada !== undefined)
      publicacion.duracionEstimada = data.duracionEstimada;

    if (data.pagoMin !== undefined)
      publicacion.pagoMin = data.pagoMin;

    if (data.pagoMax !== undefined)
      publicacion.pagoMax = data.pagoMax;

    if (data.direccion !== undefined)
      publicacion.direccion = data.direccion;

    if (data.lat !== undefined)
      publicacion.lat = data.lat;

    if (data.lng !== undefined)
      publicacion.lng = data.lng;

    return await this.publicacionRepo.save(publicacion);
  }

  async remove(id: number) {
    const publicacion = await this.publicacionRepo.findOne({ where: { id } });

    if (!publicacion) {
      throw new NotFoundException('Publicación no encontrada');
    }

    return this.publicacionRepo.remove(publicacion);
  }

  async notificarCercanos(
    empresaId: number,
    publicacionId: number,
    lat: number,
    lng: number,
    radio: number,
  ) {
    const publicacion = await this.publicacionRepo.findOne({
      where: { id: publicacionId },
      relations: ['empleador', 'empleador.usuario'],
    });

    if (!publicacion) {
      throw new NotFoundException('Publicación no encontrada');
    }

    if (publicacion.empleador.usuario.id !== empresaId) {
      throw new BadRequestException('La publicación no pertenece al empleador indicado');
    }

    const cercanos = await this.ubicacionService.obtenerCercanos(lat, lng, radio);
    const ids = cercanos
      .map((c) => Number(c.userId))
      .filter((id) => Number.isInteger(id));

    if (!ids.length) {
      return { mensaje: 'No hay trabajadores cercanos' };
    }

    const trabajadores = await this.trabajadorRepo.find({
      where: { usuarioId: In(ids) },
      relations: ['usuario'],
    });

    trabajadores.forEach((t) => {
      this.notificationGateway.notifyUser(t.usuario.id, {
        tipo: 'PUBLICACION',
        mensaje: `📢 ${publicacion.descripcion}`,
        publicacionId: publicacion.id,
        empresaId,
      });
    });

    return { notificados: trabajadores.length };
  }
  async updateEstado(
    id: number,
    dto: UpdateEstadoPublicacionDto,
  ) {
    const publicacion =
      await this.publicacionRepo.findOne({
        where: { id },
      });

    if (!publicacion) {
      throw new NotFoundException(
        'Publicación no encontrada',
      );
    }

    publicacion.estado = dto.estado;

    return this.publicacionRepo.save(publicacion);
  }
}