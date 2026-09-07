import { Injectable, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class DocumentoService {
      constructor(
        private readonly configService: ConfigService,
    ) {}

    private get apiToken() {
        return this.configService.get<string>('DOCUMENTO_API_TOKEN');
    }

  async verificar(numero: string) {

    if (/^\d{8}$/.test(numero)) {
      return this.consultarDni(numero);
    }

    if (/^\d{11}$/.test(numero)) {
      return this.consultarRuc(numero);
    }

    throw new BadRequestException('Documento inválido');
  }

  private async consultarDni(dni: string) {
    const url =`https://my.apidev.pro/api/dni/${dni}?api_token=${this.apiToken}`;
    const { data } = await axios.get(url);

    return {
      tipo: 'dni',
      numero: data.data.numero,
      nombres: data.data.nombres,
      apellido_paterno: data.data.apellido_paterno,
      apellido_materno: data.data.apellido_materno,
    };
  }

  private async consultarRuc(ruc: string) {
    const url =`https://my.apidev.pro/api/ruc/${ruc}?api_token=${this.apiToken}`;
    const { data } = await axios.get(url);

    return {
      tipo: 'ruc',
      ruc: data.data.ruc,
      razon_social: data.data.nombre_o_razon_social,
      estado: data.data.estado,
    };
  }
}