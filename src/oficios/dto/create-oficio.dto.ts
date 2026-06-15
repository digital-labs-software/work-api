import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateOficioDto {
  @IsString()
  nombre: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsNumber()
  categoriaId?: number;
}