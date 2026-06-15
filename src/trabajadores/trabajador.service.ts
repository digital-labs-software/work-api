import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { TrabajadorEntity } from './trabajador.entity';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { OficioEntity } from 'src/oficios/oficio.entity';
import { CreateTrabajadorDto } from './dto/create-trabajador.dto';
import { UpdateTrabajadorDto } from './dto/update-trabajador.dto';
import { TrabajadorOficioEntity } from 'src/trabajador-oficios/trabajador-oficio.entity';


@Injectable()
export class TrabajadorService {
  constructor(
    @InjectRepository(TrabajadorOficioEntity)
    private readonly trabajadorOficioRepo: Repository<TrabajadorOficioEntity>,

    @InjectRepository(TrabajadorEntity)
    private readonly trabajadorRepo: Repository<TrabajadorEntity>,


    @InjectRepository(Usuario)
    private readonly usuarioRepo: Repository<Usuario>,

    @InjectRepository(OficioEntity)
    private readonly oficioRepo: Repository<OficioEntity>,
  ) { }

  async create(dto: CreateTrabajadorDto) {
    const usuario = await this.usuarioRepo.findOne({
      where: { id: dto.usuarioId },
      relations: ['roles'],
    });

    if (!usuario) {
      throw new NotFoundException('Usuario no encontrado');
    }

    const yaExiste = await this.trabajadorRepo.findOne({
      where: { usuarioId: dto.usuarioId },
    });

    if (yaExiste) {
      throw new BadRequestException('Este usuario ya tiene perfil de trabajador');
    }

    const oficios = dto.oficioIds?.length
      ? await this.oficioRepo.find({ where: { id: In(dto.oficioIds) } })
      : [];

    const trabajador = this.trabajadorRepo.create({
      usuario,
      usuarioId: usuario.id,
      dni: usuario.dni,
      descripcion: dto.descripcion,
      disponible: true,
      total_trabajos: 0,
      trabajadorOficios: dto.oficios?.map((item) => ({
        oficioId: item.oficioId,
        experiencia_anios: item.experiencia_anios,
        descripcion: item.descripcion,
      })),
    });

    usuario.dni = dto.dni;
    await this.usuarioRepo.save(usuario);

    return this.trabajadorRepo.save(trabajador);
  }
  async cambiarDisponibilidad(id: number, disponible: boolean) {
    const trabajador = await this.trabajadorRepo.findOne({
      where: { id },
    });

    if (!trabajador) {
      throw new NotFoundException('Trabajador no encontrado');
    }

    trabajador.disponible = disponible;

    await this.trabajadorRepo.save(trabajador);

    return {
      message: disponible
        ? 'Trabajador marcado como disponible'
        : 'Trabajador marcado como no disponible',
      trabajador,
    };
  }

  findAll() {
    return this.trabajadorRepo.find({
      relations: [
        'usuario',
        'trabajadorOficios',
        'trabajadorOficios.oficio',
      ]
    });
  }

  async findOne(id: number) {
    const trabajador = await this.trabajadorRepo.findOne({
      where: { id },
      relations: [
        'usuario',
        'trabajadorOficios',
        'trabajadorOficios.oficio',
      ]
    });

    if (!trabajador) {
      throw new NotFoundException('Trabajador no encontrado');
    }

    return trabajador;
  }

  async findByUsuario(usuarioId: number) {
    const trabajador = await this.trabajadorRepo.findOne({
      where: { usuarioId },
      relations: [
        'usuario',
        'trabajadorOficios',
        'trabajadorOficios.oficio',
      ]
    });

    if (!trabajador) {
      throw new NotFoundException('Trabajador no encontrado');
    }

    return trabajador;
  }

  async update(id: number, dto: UpdateTrabajadorDto) {
    const trabajador = await this.trabajadorRepo.findOne({
      where: { id },
      relations: ['usuario'],
    });

    if (!trabajador) {
      throw new NotFoundException('Trabajador no encontrado');
    }

    if (dto.dni) {
      trabajador.dni = dto.dni;
      trabajador.usuario.dni = dto.dni;
      await this.usuarioRepo.save(trabajador.usuario);
    }

    if (dto.descripcion !== undefined) {
      trabajador.descripcion = dto.descripcion;
    }

    await this.trabajadorRepo.save(trabajador);

    if (dto.oficios) {
      await this.trabajadorOficioRepo.delete({
        trabajadorId: trabajador.id,
      });

      const nuevos = dto.oficios.map((item) =>
        this.trabajadorOficioRepo.create({
          trabajadorId: trabajador.id,
          oficioId: item.oficioId,
          experiencia_anios: item.experiencia_anios,
          descripcion: item.descripcion,
        }),
      );

      await this.trabajadorOficioRepo.save(nuevos);
    }

    return this.trabajadorRepo.findOne({
      where: { id: trabajador.id },
      relations: [
        'usuario',
        'trabajadorOficios',
        'trabajadorOficios.oficio',
        'trabajadorOficios.oficio.categoria',
      ],
    });
  }
  async remove(id: number) {
    const trabajador = await this.findOne(id);
    return this.trabajadorRepo.remove(trabajador);
  }
}