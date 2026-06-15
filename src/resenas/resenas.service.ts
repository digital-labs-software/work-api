import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ResenaEntity } from './resena.entity';
import { CreateResenaDto } from './dto/create-resena.dto';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { TrabajadorEntity } from 'src/trabajadores/trabajador.entity';
import { EmpleadorEntity } from 'src/empleadores/empleador.entity';
import { TipoResena } from './tipo-resena.enum';
import { UpdateResenaDto } from './dto/update-resena.dto';

@Injectable()
export class ResenasService {
    constructor(
        @InjectRepository(ResenaEntity)
        private readonly resenaRepo: Repository<ResenaEntity>,

        @InjectRepository(Usuario)
        private readonly usuarioRepo: Repository<Usuario>,

        @InjectRepository(TrabajadorEntity)
        private readonly trabajadorRepo: Repository<TrabajadorEntity>,

        @InjectRepository(EmpleadorEntity)
        private readonly empleadorRepo: Repository<EmpleadorEntity>,
    ) { }

    async crear(dto: CreateResenaDto) {
        const autor = await this.usuarioRepo.findOne({
            where: { id: dto.autorUsuarioId },
        });

        if (!autor) {
            throw new NotFoundException('Usuario autor no encontrado');
        }

        let trabajador: TrabajadorEntity = null;
        let empleador: EmpleadorEntity = null;

        if (dto.tipo_resena === TipoResena.TRABAJADOR) {
            if (!dto.trabajadorId) {
                throw new BadRequestException('Debe enviar trabajadorId');
            }

            trabajador = await this.trabajadorRepo.findOne({
                where: { id: dto.trabajadorId },
            });

            if (!trabajador) {
                throw new NotFoundException('Trabajador no encontrado');
            }
        }

        if (dto.tipo_resena === TipoResena.EMPLEADOR) {
            if (!dto.empleadorId) {
                throw new BadRequestException('Debe enviar empleadorId');
            }

            empleador = await this.empleadorRepo.findOne({
                where: { id: dto.empleadorId },
            });

            if (!empleador) {
                throw new NotFoundException('Empleador no encontrado');
            }
        }

        const resena = this.resenaRepo.create({
            autor_usuario: autor,
            trabajador,
            empleador,
            tipo_resena: dto.tipo_resena,
            calificacion: dto.calificacion,
            comentario: dto.comentario,
        });

        return this.resenaRepo.save(resena);
    }

    findAll() {
        return this.resenaRepo.find({
            relations: ['autor_usuario', 'trabajador', 'empleador'],
            order: { id: 'DESC' },
        });
    }

    findByTrabajador(trabajadorId: number) {
        return this.resenaRepo.find({
            where: {
                trabajador: { id: trabajadorId },
            },
            relations: ['autor_usuario', 'trabajador'],
            order: { id: 'DESC' },
        });
    }

    findByEmpleador(empleadorId: number) {
        return this.resenaRepo.find({
            where: {
                empleador: { id: empleadorId },
            },
            relations: ['autor_usuario', 'empleador'],
            order: { id: 'DESC' },
        });
    }
    async actualizar(id: number, dto: UpdateResenaDto) {
        const resena = await this.resenaRepo.findOne({
            where: { id },
        });

        if (!resena) {
            throw new NotFoundException('Reseña no encontrada');
        }

        // actualizar campos opcionales
        if (dto.calificacion !== undefined) {
            resena.calificacion = dto.calificacion;
        }

        if (dto.comentario !== undefined) {
            resena.comentario = dto.comentario;
        }

        await this.resenaRepo.save(resena);

        return {
            message: 'Reseña actualizada correctamente',
            resena,
        };
    }
}