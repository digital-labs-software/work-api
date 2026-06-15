import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateUsuarioDto {

  @ApiPropertyOptional({ example: 'Juan' })
  @IsOptional()
  @IsString()
  nombre?: string;

  @ApiPropertyOptional({ example: 'juan@gmail.com' })
  @IsOptional()
  email?: string;

  @ApiPropertyOptional({ example: '987654321' })
  @IsOptional()
  telefono?: string;

  @ApiPropertyOptional({ example: '20123456789' })
  @IsOptional()
  @IsString()
  ruc?: string;
  
  @ApiPropertyOptional({
    example: 'Electricista con 5 años de experiencia'
  })
  @IsOptional()
  descripcion?: string;

  @ApiPropertyOptional({
    example: 1,
    description: '1 = trabajador, 2 = empresa'
  })
  @IsOptional()
  @IsNumber()
  @IsIn([1, 2])
  rolId?: number;

}