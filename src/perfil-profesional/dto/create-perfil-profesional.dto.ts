import { IsNotEmpty, IsString } from 'class-validator';

export class CreatePerfilProfesionalDto {
  @IsString()
  @IsNotEmpty()
  tituloProfesional: string;

  @IsString()
  @IsNotEmpty()
  descripcionProfesional: string;
}
