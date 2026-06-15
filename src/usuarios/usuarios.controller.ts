import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UsuariosService } from './usuarios.service';
import {
  ApiTags,
  ApiBody,
  ApiResponse,
  ApiConsumes,
} from '@nestjs/swagger';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { Patch } from '@nestjs/common';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';

@ApiTags('Usuarios') // Agrupa en Swagger
@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) { }

  @Post()
  @UseInterceptors(FileInterceptor('foto')) // 👈 campo "foto"
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        dni: { type: 'string' },
        nombre: { type: 'string' },
        email: { type: 'string' },
        telefono: { type: 'string' }, // 👈 NUEVO
        password: { type: 'string' },
        rolId: { type: 'number' },
        ruc: { type: 'string' }, // ✅ NUEVO
        razon_social: { type: 'string' },
        foto: {
          type: 'string',
          format: 'binary',
        },
      },
      required: ['dni', 'nombre', 'email', 'password', 'rolId'],
    },
  })
  @ApiResponse({ status: 201, description: 'Usuario creado correctamente.' })
  crear(
    @Body() body: any,
    @UploadedFile() foto?: Express.Multer.File, // ✅ OPCIONAL

  ) {
    const data =
      typeof body.body === 'string'
        ? JSON.parse(body.body)
        : body;
    return this.usuariosService.crearUsuario(data, foto);
  }


  @Get(':id')
  @ApiResponse({ status: 200, description: 'Usuario encontrado.' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado.' })
  obtener(@Param('id') id: number) {
    return this.usuariosService.buscarPorId(id);
  }

  @Get()
  @ApiResponse({ status: 200, description: 'Lista de todos los usuarios.' })
  listar() {
    return this.usuariosService.listarTodos();
  }
  @Patch(':id')
  @UseInterceptors(FileInterceptor('foto'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        nombre: { type: 'string' },
        email: { type: 'string' },
        telefono: { type: 'string' },
        descripcion: { type: 'string' },
        ruc: { type: 'string' }, // ✅ NUEVO
        rolId: { type: 'number' },
        foto: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @ApiResponse({ status: 200, description: 'Usuario actualizado correctamente.' })
  actualizar(
    @Param('id') id: number,
    @Body() body: any,
    @UploadedFile() foto?: Express.Multer.File,
  ) {

    const data =
      typeof body.body === 'string'
        ? JSON.parse(body.body)
        : body;

    return this.usuariosService.actualizarUsuario(id, data, foto);
  }


}
