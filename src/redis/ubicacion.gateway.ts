import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { UbicacionService } from './ubicacion.service';
import { EnviarUbicacionDto } from './dto/enviar-ubicacion.dto';
import { BuscarCercanosDto } from './dto/buscar-cercanos.dto';
import { OnModuleDestroy } from '@nestjs/common';

@WebSocketGateway({ cors: true })
export class UbicacionGateway implements OnModuleDestroy {
  @WebSocketServer()
  server: Server;

  // ⭐ SOLUCIÓN: usar NodeJS.Timeout
  private intervals = new Map<string, NodeJS.Timeout>();

  constructor(private ubicacionService: UbicacionService) {}

  @SubscribeMessage('enviarUbicacion')
  async handleEnviarUbicacion(@MessageBody() data: EnviarUbicacionDto) {
    const ubicacion = await this.ubicacionService.guardarUbicacion(
      data.userId,
      data.lat,
      data.lng,
      data.foto_url,
      data.tituloProfesional
    );

    this.server.emit('ubicacionActualizada', ubicacion);

    return { status: 'ok' };
  }

  @SubscribeMessage('listarUbicaciones')
  async listarUbicaciones() {
    return this.ubicacionService.listarTodos();
  }

  @SubscribeMessage('buscarCercanos')
  async handleBuscarCercanos(@MessageBody() data: BuscarCercanosDto) {
    const { lat, lng, radio } = data;
    return this.ubicacionService.obtenerCercanos(lat, lng, radio);
  }

  // ⭐ NUEVO: cercanos en tiempo real
  @SubscribeMessage('buscarCercanosTiempoReal')
  async buscarCercanosTiempoReal(client: Socket, data: BuscarCercanosDto) {
    const { lat, lng, radio } = data;

    // limpiar intervalo previo
    if (this.intervals.has(client.id)) {
      clearInterval(this.intervals.get(client.id)!);
    }

    // iniciar nuevo intervalo
    const interval = setInterval(async () => {
      const lista = await this.ubicacionService.obtenerCercanos(lat, lng, radio);
      client.emit('cercanosActualizados', lista);
    }, 1000);

    this.intervals.set(client.id, interval);

    return { status: 'busqueda-iniciada' };
  }

  handleDisconnect(client: Socket) {
    if (this.intervals.has(client.id)) {
      clearInterval(this.intervals.get(client.id)!);
      this.intervals.delete(client.id);
    }
  }

  onModuleDestroy() {
    this.intervals.forEach((i) => clearInterval(i));
  }
}
