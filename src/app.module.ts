import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GeolocalizacionModule } from './geolocalizacion/geolocalizacion.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from './usuarios/entities/usuario.entity';
import { UsuariosModule } from './usuarios/usuarios.module';
import { AuthModule } from './auth/auth.module';
import { PerfilProfesionalModule } from './perfil-profesional/perfil-profesional.module';
import { UbicacionModule } from './redis/ubicacion.module';
import { PublicacionModule } from './publicacion/publicacion.module';
import { Rol } from './Rol/rol';
import { PostulacionModule } from './postulaciones/postulacion.module';
import { DocumentoModule } from './documento/documento.module';
import { TrabajadorModule } from './trabajadores/trabajador.module';
import { EmpleadorModule } from './empleadores/empleador.module';
import { OficioModule } from './oficios/oficio.module';
import { CalificacionesModule } from './calificaciones/calificaciones.module';
import { CategoriaModule } from './categorias/categoria.module';
import { ResenasModule } from './resenas/resenas.module';
import { ConversacionesModule } from './conversaciones/conversaciones.module';
import { MensajesModule } from './mensajes/mensajes.module';
import { PasswordReset } from './usuarios/entities/password-reset.entity';
import { MailerModule } from '@nestjs-modules/mailer';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // para usar process.env en toda la app
    }),
     MongooseModule.forRoot(process.env.MONGO_URI),
     MailerModule.forRoot({
      transport: {
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      },
    }),
     // Produccion
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.POSTGRES_HOST,
      port: parseInt(process.env.POSTGRES_PORT, 10),
      username: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DB,
  
      synchronize: true, // ⚠️ solo para desarrollo
      autoLoadEntities: true,
      ssl: {
        rejectUnauthorized: false, // necesario para Render
      },
    }),

    //Local
    // TypeOrmModule.forRoot({
    //   type: 'postgres',
    //   host: process.env.POSTGRES_HOST,
    //   port: Number(process.env.POSTGRES_PORT),
    //   username: process.env.POSTGRES_USER,
    //   password: process.env.POSTGRES_PASSWORD,
    //   database: process.env.POSTGRES_DB,
    //   autoLoadEntities: true,
    //   synchronize: true,

    //   ssl: process.env.NODE_ENV === 'production'
    //     ? { rejectUnauthorized: false }
    //     : false,
    // }),

    GeolocalizacionModule,
    UsuariosModule,
    PerfilProfesionalModule,
    AuthModule,
    UbicacionModule,
    PublicacionModule,
    PostulacionModule,
    DocumentoModule,
    TrabajadorModule,
    EmpleadorModule,
    OficioModule,
    CalificacionesModule,
    CategoriaModule,
    ResenasModule,
    ConversacionesModule,
    MensajesModule,
  ],

})
export class AppModule { }
