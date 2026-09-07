import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './entities/usuario.entity';
import { Rol } from 'src/Rol/rol';

import * as bcrypt from 'bcrypt';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { Readable } from 'stream';
import { v2 as Cloudinary } from 'cloudinary';
import { TrabajadorEntity } from 'src/trabajadores/trabajador.entity';
import { EmpleadorEntity } from 'src/empleadores/empleador.entity';


const subirImagen = (buffer: Buffer, cloudinary) => {
  return new Promise<string>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'usuarios' },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      },
    );

    Readable.from(buffer).pipe(stream);
  });
};

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepo: Repository<Usuario>,

    @InjectRepository(Rol)
    private readonly rolRepo: Repository<Rol>,

    @InjectRepository(TrabajadorEntity)
    private readonly trabajadorRepo: Repository<TrabajadorEntity>,

    @InjectRepository(EmpleadorEntity)
    private readonly empleadorRepo: Repository<EmpleadorEntity>,

    @Inject('CLOUDINARY')
    private readonly cloudinary: typeof Cloudinary,
  ) { }

  async crearUsuario(data: CreateUsuarioDto, foto?: Express.Multer.File) {
    const existeEmail = await this.usuarioRepo.findOne({
      where: { email: data.email },
    });

    if (existeEmail) {
      throw new ConflictException('El correo ya está registrado');
    }

    const rol = await this.rolRepo.findOne({
      where: { id: data.rolId },
    });

    if (!rol) {
      throw new BadRequestException('Rol inválido');
    }

    if (rol.nombre === 'trabajador') {
      if (!data.dni) {
        throw new BadRequestException('El DNI es obligatorio para trabajador');
      }

      const existeDni = await this.trabajadorRepo.findOne({
        where: { dni: data.dni },
      });

      if (existeDni) {
        throw new ConflictException('El DNI ya está registrado');
      }
    }

    if (rol.nombre === 'empleador' || rol.nombre === 'empresa') {
      if (!data.dni) {
        throw new BadRequestException('El DNI es obligatorio para empresa');
      }

      const existeDni = await this.usuarioRepo.findOne({
        where: { dni: data.dni },
      });

      if (existeDni) {
        throw new ConflictException('El DNI ya está registrado');
      }

      const rucLimpio = data.ruc?.trim();

      const tieneRuc =
        rucLimpio &&
        rucLimpio.toUpperCase() !== 'SIN RUC' &&
        rucLimpio !== '';

      if (tieneRuc) {
        if (!/^\d{11}$/.test(rucLimpio)) {
          throw new BadRequestException('RUC inválido. Debe tener 11 dígitos');
        }

        if (!data.razon_social || data.razon_social.trim() === '') {
          throw new BadRequestException(
            'La razón social es obligatoria cuando se registra con RUC',
          );
        }

        const existeRuc = await this.empleadorRepo.findOne({
          where: { ruc: rucLimpio },
        });

        if (existeRuc) {
          throw new ConflictException('El RUC ya está registrado');
        }
      }
    }

    const passwordHash = await bcrypt.hash(data.password, 10);
    let fotoUrl: string = null;

    if (foto) {
      fotoUrl = await subirImagen(foto.buffer, this.cloudinary);
    }

    const usuario = this.usuarioRepo.create({
      nombre: data.nombre,
      apellido: data.apellido,
      email: data.email,
      dni: data.dni,
      password: passwordHash,
      telefono: data.telefono,
      foto_url: fotoUrl,
      descripcion: data.descripcion,
      roles: [rol],
    });

    const usuarioGuardado = await this.usuarioRepo.save(usuario);

    if (rol.nombre === 'trabajador') {
      const trabajador = this.trabajadorRepo.create({
        dni: data.dni,
        usuario: usuarioGuardado,
      });

      await this.trabajadorRepo.save(trabajador);
    }

    if (rol.nombre === 'empleador' || rol.nombre === 'empresa') {
      const rucLimpio = data.ruc?.trim();

      const tieneRuc =
        rucLimpio &&
        rucLimpio.toUpperCase() !== 'SIN RUC' &&
        rucLimpio !== '';

      const empleador = this.empleadorRepo.create({
        ruc: tieneRuc ? rucLimpio : null,
        razon_social: tieneRuc ? data.razon_social?.trim() : null,
        rucVerificado: tieneRuc ? true : false,
        usuario: usuarioGuardado,
      });

      await this.empleadorRepo.save(empleador);
    }

    return this.buscarPorId(usuarioGuardado.id);
  }

  async buscarPorId(id: number) {
    return this.usuarioRepo.findOne({
      where: { id },
      relations: ['roles', 'trabajador', 'empleador'],
    });
  }

  async listarTodos() {
    return this.usuarioRepo.find({
      relations: ['roles', 'trabajador', 'empleador'],
    });
  }

  async buscarPorDni(dni: string) {
    const usuario = await this.usuarioRepo
      .createQueryBuilder('usuario')
      .addSelect('usuario.password')
      .leftJoinAndSelect('usuario.roles', 'roles')
      .leftJoinAndSelect('usuario.trabajador', 'trabajador')
      .leftJoinAndSelect('trabajador.oficios', 'oficios') // 👈 AQUÍ
      .leftJoinAndSelect('usuario.empleador', 'empleador')
      .where('usuario.dni = :dni', { dni })
      .getOne();

    return usuario || null;
  }
  async buscarPorEmail2(email: string) {
    const usuario = await this.usuarioRepo
      .createQueryBuilder('usuario')
      .addSelect('usuario.password')
      .leftJoinAndSelect('usuario.roles', 'roles')
      .leftJoinAndSelect('usuario.trabajador', 'trabajador')
      .leftJoinAndSelect('trabajador.oficios', 'oficios')
      .leftJoinAndSelect('usuario.empleador', 'empleador')
      .where('usuario.email = :email', { email })
      .getOne();

    return usuario || null;
  }

  async buscarPorRuc(ruc: string) {
    const empleador = await this.empleadorRepo.findOne({
      where: { ruc },
      relations: ['usuario', 'usuario.roles'],
    });

    if (!empleador) return null;

    const usuarioConPassword = await this.usuarioRepo
      .createQueryBuilder('usuario')
      .addSelect('usuario.password')
      .leftJoinAndSelect('usuario.roles', 'roles')
      .leftJoinAndSelect('usuario.trabajador', 'trabajador')
      .leftJoinAndSelect('usuario.empleador', 'empleador')
      .where('usuario.id = :id', { id: empleador.usuario.id })
      .getOne();

    return usuarioConPassword;
  }
  async crearUsuarioGoogle(data: {
    nombre: string;
    apellido: string;
    email: string;
    foto: string;
  }) {
  
    const rol = await this.rolRepo.findOne({
      where: {
        id: 1, // trabajador por defecto
      },
    });
  
    const usuario = this.usuarioRepo.create({
      nombre: data.nombre,
      apellido: data.apellido,
      email: data.email,
      foto_url: data.foto,
      googleAuth: true,
      roles: [rol],
    });
  
    const guardado = await this.usuarioRepo.save(usuario);
  
    return this.buscarPorId(guardado.id);
  }

  async buscarPorEmail(email: string) {
    return this.usuarioRepo.findOne({
      where: { email },
      relations: ['roles', 'trabajador', 'empleador'],
    });
  }
  async buscarPorEmailLogin(email: string) {
    const usuario = await this.usuarioRepo
      .createQueryBuilder('usuario')
      .addSelect('usuario.password')
      .leftJoinAndSelect('usuario.roles', 'roles')
      .leftJoinAndSelect('usuario.trabajador', 'trabajador')
      .leftJoinAndSelect('trabajador.trabajadorOficios', 'trabajadorOficios')
      .leftJoinAndSelect('trabajadorOficios.oficio', 'oficios')
      .leftJoinAndSelect('oficios.categoria', 'categoria')
      .leftJoinAndSelect('usuario.empleador', 'empleador')
      .where('usuario.email = :email', { email })
      .getOne();

    return usuario || null;
  }

  async actualizarUsuario(id: number, data: any, foto?: Express.Multer.File) {
    const usuario = await this.usuarioRepo.findOne({
      where: { id },
      relations: ['roles', 'trabajador', 'empleador'],
    });

    if (!usuario) {
      throw new NotFoundException('Usuario no encontrado');
    }

    if (foto) {
      const fotoUrl = await subirImagen(foto.buffer, this.cloudinary);
      usuario.foto_url = fotoUrl;
    }

    if (data.email && data.email !== usuario.email) {
      const existeEmail = await this.usuarioRepo.findOne({
        where: { email: data.email },
      });

      if (existeEmail && existeEmail.id !== usuario.id) {
        throw new ConflictException('El correo ya está registrado');
      }

      usuario.email = data.email;
    }

    if (data.nombre) usuario.nombre = data.nombre;
    if (data.telefono) usuario.telefono = data.telefono;
    if (data.descripcion) usuario.descripcion = data.descripcion;
    if (data.apellido) usuario.apellido = data.apellido;

    await this.usuarioRepo.save(usuario);

    if (usuario.trabajador && data.dni && data.dni !== usuario.trabajador.dni) {
      const existeDni = await this.trabajadorRepo.findOne({
        where: { dni: data.dni },
      });

      if (existeDni && existeDni.id !== usuario.trabajador.id) {
        throw new ConflictException('El DNI ya está registrado');
      }

      usuario.trabajador.dni = data.dni;
      await this.trabajadorRepo.save(usuario.trabajador);
    }

    if (usuario.empleador && data.ruc && data.ruc !== usuario.empleador.ruc) {
      if (!/^\d{11}$/.test(data.ruc)) {
        throw new BadRequestException('RUC inválido');
      }

      const existeRuc = await this.empleadorRepo.findOne({
        where: { ruc: data.ruc },
      });

      if (existeRuc && existeRuc.id !== usuario.empleador.id) {
        throw new ConflictException('El RUC ya está registrado');
      }

      usuario.empleador.ruc = data.ruc;
      await this.empleadorRepo.save(usuario.empleador);
    }

    return this.buscarPorId(id);
  }

  async actualizarPassword(
    email: string,
    passwordHash: string,
  ) {
    const usuario = await this.usuarioRepo.findOne({
      where: { email },
    });

    if (!usuario) {
      throw new NotFoundException(
        'Usuario no encontrado',
      );
    }

    usuario.password = passwordHash;

    await this.usuarioRepo.save(usuario);

    return true;
  }
}