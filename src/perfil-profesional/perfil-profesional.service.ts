import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PerfilProfesional } from './entities/perfil-profesional.entity';
import { CreatePerfilProfesionalDto } from './dto/create-perfil-profesional.dto';
import { UpdatePerfilProfesionalDto } from './dto/update-perfil-profesional.dto';
import { TrabajadorEntity } from 'src/trabajadores/trabajador.entity';

@Injectable()
export class PerfilProfesionalService {
  constructor(
    @InjectRepository(PerfilProfesional)
    private readonly perfilRepository: Repository<PerfilProfesional>,

    @InjectRepository(TrabajadorEntity)
    private readonly trabajadorRepository: Repository<TrabajadorEntity>,
  ) {}

  async create(userId: number, dto: CreatePerfilProfesionalDto) {
    const trabajador = await this.trabajadorRepository.findOne({
      where: { usuarioId: userId },
      relations: ['usuario'],
    });

    if (!trabajador) {
      throw new NotFoundException('Trabajador no encontrado para este usuario');
    }

    const perfilExistente = await this.perfilRepository.findOne({
      where: { trabajador: { id: trabajador.id } },
      relations: ['trabajador'],
    });

    if (perfilExistente) {
      throw new BadRequestException('Este trabajador ya tiene perfil profesional');
    }

    const perfil = this.perfilRepository.create({
      ...dto,
      trabajador,
    });

    return await this.perfilRepository.save(perfil);
  }

  async findByUser(userId: number) {
    const trabajador = await this.trabajadorRepository.findOne({
      where: { usuarioId: userId },
      relations: ['usuario'],
    });

    if (!trabajador) {
      throw new NotFoundException('Trabajador no encontrado para este usuario');
    }

    return this.perfilRepository.findOne({
      where: { trabajador: { id: trabajador.id } },
      relations: ['trabajador', 'trabajador.usuario'],
    });
  }

  async update(userId: number, dto: UpdatePerfilProfesionalDto) {
    const perfil = await this.findByUser(userId);

    if (!perfil) {
      throw new NotFoundException('Perfil no encontrado');
    }

    Object.assign(perfil, dto);
    return await this.perfilRepository.save(perfil);
  }
}