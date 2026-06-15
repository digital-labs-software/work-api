import { Controller, Get, Param } from '@nestjs/common';
import { DocumentoService } from './documento.service';

@Controller('documento')
export class DocumentoController {

  constructor(private readonly documentoService: DocumentoService) {}

  @Get('verificar/:numero')
  verificar(@Param('numero') numero: string) {
    return this.documentoService.verificar(numero);
  }
}