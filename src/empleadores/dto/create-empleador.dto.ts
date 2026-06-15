import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateEmpleadorDto {
  @IsNumber()
  usuarioId: number;

  @IsString()
  ruc: string;

  @IsOptional()
  @IsBoolean()
  rucVerificado?: boolean;
}