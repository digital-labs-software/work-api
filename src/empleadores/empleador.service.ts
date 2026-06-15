import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmpleadorEntity } from './empleador.entity';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { CreateEmpleadorDto } from './dto/create-empleador.dto';
import { UpdateEmpleadorDto } from './dto/update-empleador.dto';

@Injectable()
export class EmpleadorService {
  constructor(
    @InjectRepository(EmpleadorEntity)
    private readonly empleadorRepo: Repository<EmpleadorEntity>,

    @InjectRepository(Usuario)
    private readonly usuarioRepo: Repository<Usuario>,
  ) {}

  async create(dto: CreateEmpleadorDto) {
    const usuario = await this.usuarioRepo.findOne({
      where: { id: dto.usuarioId },
      relations: ['roles'],
    });

    if (!usuario) {
      throw new NotFoundException('Usuario no encontrado');
    }

    const yaExiste = await this.empleadorRepo.findOne({
      where: { usuarioId: dto.usuarioId },
    });

    if (yaExiste) {
      throw new BadRequestException('Este usuario ya tiene perfil de empleador');
    }

    const empleador = this.empleadorRepo.create({
      usuario,
      usuarioId: usuario.id,
      ruc: dto.ruc,
      rucVerificado: dto.rucVerificado ?? false,
    });

    usuario.ruc = dto.ruc;
    usuario.rucVerificado = dto.rucVerificado ?? false;
    await this.usuarioRepo.save(usuario);

    return this.empleadorRepo.save(empleador);
  }

  findAll() {
    return this.empleadorRepo.find({ relations: ['usuario'] });
  }

  async findOne(id: number) {
    const empleador = await this.empleadorRepo.findOne({
      where: { id },
      relations: ['usuario'],
    });

    if (!empleador) {
      throw new NotFoundException('Empleador no encontrado');
    }

    return empleador;
  }

  async findByUsuario(usuarioId: number) {
    const empleador = await this.empleadorRepo.findOne({
      where: { usuarioId },
      relations: ['usuario'],
    });

    if (!empleador) {
      throw new NotFoundException('Empleador no encontrado');
    }

    return empleador;
  }

  async update(id: number, dto: UpdateEmpleadorDto) {
    const empleador = await this.findOne(id);

    if (dto.ruc) {
      empleador.ruc = dto.ruc;
      empleador.usuario.ruc = dto.ruc;
    }

    if (dto.rucVerificado !== undefined) {
      empleador.rucVerificado = dto.rucVerificado;
      empleador.usuario.rucVerificado = dto.rucVerificado;
    }

    await this.usuarioRepo.save(empleador.usuario);
    return this.empleadorRepo.save(empleador);
  }

  async remove(id: number) {
    const empleador = await this.findOne(id);
    return this.empleadorRepo.remove(empleador);
  }
}