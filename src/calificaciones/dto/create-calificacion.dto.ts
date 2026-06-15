import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export class CalificarTrabajadorDto {
  @IsInt()
  publicacionId: number;

  @IsInt()
  empleadorId: number;

  @IsInt()
  trabajadorId: number;

  @IsInt()
  @Min(1)
  @Max(5)
  puntaje: number;

  @IsOptional()
  @IsString()
  comentario?: string;
}