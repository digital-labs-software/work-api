import { IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePostulacionDto {
  @ApiProperty({
    example: 1,
    description: 'ID de la publicación a la que postula el trabajador',
  })
  @IsNumber()
  publicacionId: number;
}