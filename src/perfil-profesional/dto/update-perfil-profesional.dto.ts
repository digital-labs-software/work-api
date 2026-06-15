import { PartialType } from '@nestjs/mapped-types';
import { CreatePerfilProfesionalDto } from './create-perfil-profesional.dto';

export class UpdatePerfilProfesionalDto extends PartialType(CreatePerfilProfesionalDto) {}
