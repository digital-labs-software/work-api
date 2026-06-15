import { Controller, Post, Body, Param, Get, Patch } from '@nestjs/common';
import { PerfilProfesionalService } from './perfil-profesional.service';
import { CreatePerfilProfesionalDto } from './dto/create-perfil-profesional.dto';
import { UpdatePerfilProfesionalDto } from './dto/update-perfil-profesional.dto';
import { ApiTags } from '@nestjs/swagger';
@ApiTags('Perfil-Profesional')
@Controller('perfil-profesional')
export class PerfilProfesionalController {
  constructor(private readonly perfilService: PerfilProfesionalService) {}

  @Post(':userId')
  create(
    @Param('userId') userId: number,
    @Body() dto: CreatePerfilProfesionalDto,
  ) {
    return this.perfilService.create(userId, dto);
  }

  @Get(':userId')
  findByUser(@Param('userId') userId: number) {
    return this.perfilService.findByUser(userId);
  }

  @Patch(':userId')
  update(
    @Param('userId') userId: number,
    @Body() dto: UpdatePerfilProfesionalDto,
  ) {
    return this.perfilService.update(userId, dto);
  }
}
