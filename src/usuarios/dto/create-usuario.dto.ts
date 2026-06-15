import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateUsuarioDto {
  @ApiProperty({ example: 'Juan' })
  nombre: string;

  @ApiProperty({ example: 'Perez' })
  apellido: string;

  @ApiProperty({ example: 'juan@gmail.com' })
  email: string;

  @ApiProperty({ example: '1234' })
  password: string;

  @ApiProperty({ example: '987654321', required: false })
  @IsOptional()
  telefono?: string;

  @ApiProperty({
    example: 'Electricista con experiencia',
    required: false,
  })
  @IsOptional()
  descripcion?: string;

  @ApiProperty({
    example: 1,
    description: '1 = trabajador, 2 = empleador',
  })
  @IsNumber()
  @IsIn([1, 2])
  rolId: number;

  @ApiProperty({ example: 'EMPRESA DEMO SAC', required: false })
  @IsOptional()
  @IsString()
  razon_social?: string;

  @ApiProperty({ example: '12345678', required: false })
  @IsOptional()
  @IsString()
  dni?: string;

  @ApiProperty({ example: '20123456789', required: false })
  @IsOptional()
  @IsString()
  ruc?: string;
}