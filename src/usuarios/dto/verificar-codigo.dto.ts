import { IsEmail, IsString } from 'class-validator';

export class VerificarCodigoDto {
  @IsEmail()
  email: string;

  @IsString()
  codigo: string;
}