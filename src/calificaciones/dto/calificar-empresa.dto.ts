import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export class CalificarEmpresaDto {
  @IsInt()
  publicacionId: number;

  @IsInt()
  trabajadorId: number;

  @IsInt()
  empleadorId: number;

  @IsInt()
  @Min(1)
  @Max(5)
  puntaje: number;

  @IsOptional()
  @IsString()
  comentario?: string;
}