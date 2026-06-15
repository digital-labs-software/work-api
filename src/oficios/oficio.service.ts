import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OficioEntity } from './oficio.entity';
import { CreateOficioDto } from './dto/create-oficio.dto';
import { UpdateOficioDto } from './dto/update-oficio.dto';

@Injectable()
export class OficioService {
  constructor(
    @InjectRepository(OficioEntity)
    private readonly oficioRepo: Repository<OficioEntity>,
  ) {}

  create(dto: CreateOficioDto) {
    const oficio = this.oficioRepo.create(dto);
    return this.oficioRepo.save(oficio);
  }

  findAll() {
    return this.oficioRepo.find();
  }

  async findOne(id: number) {
    const oficio = await this.oficioRepo.findOne({ where: { id } });
    if (!oficio) throw new NotFoundException('Oficio no encontrado');
    return oficio;
  }

  async update(id: number, dto: UpdateOficioDto) {
    const oficio = await this.findOne(id);
    Object.assign(oficio, dto);
    return this.oficioRepo.save(oficio);
  }

  async remove(id: number) {
    const oficio = await this.findOne(id);
    return this.oficioRepo.remove(oficio);
  }
}