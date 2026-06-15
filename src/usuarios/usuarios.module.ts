import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity';
import { UsuariosService } from './usuarios.service';
import { UsuariosController } from './usuarios.controller';
import { RolesModule } from 'src/Rol/roles.module';
import { CloudinaryProvider } from 'src/config/cloudinary';
import { Rol } from 'src/Rol/rol';
import { TrabajadorEntity } from 'src/trabajadores/trabajador.entity';
import { EmpleadorEntity } from 'src/empleadores/empleador.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Usuario,
      Rol,
      TrabajadorEntity,
      EmpleadorEntity,
    ]),
    RolesModule,
  ],
  controllers: [UsuariosController],
  providers: [UsuariosService, CloudinaryProvider],
  exports: [UsuariosService],
})
export class UsuariosModule {}