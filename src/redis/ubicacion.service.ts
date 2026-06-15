import { Injectable, Inject } from '@nestjs/common';
import { RedisClientType } from 'redis';
import { REDIS_CLIENT } from '../redis/redis.module';
import { InjectRepository } from '@nestjs/typeorm';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { Repository } from 'typeorm';
import { PerfilProfesional } from 'src/perfil-profesional/entities/perfil-profesional.entity';

@Injectable()
export class UbicacionService {
    constructor(
        @Inject(REDIS_CLIENT)
        private redis: RedisClientType,

        @InjectRepository(Usuario)
        private usuarioRepo: Repository<Usuario>,

        @InjectRepository(PerfilProfesional)
        private perfilRepo: Repository<PerfilProfesional>,
    ) { }

    // ✔ Guardar ubicación en tiempo real
    // async guardarUbicacion(userId: string, lat: number, lng: number) {
    //     const data = {
    //         userId,
    //         lat,
    //         lng,
    //         fecha: new Date().toISOString(),
    //     };

    //     await this.redis.set(
    //         `user:${userId}:ubicacion`,
    //         JSON.stringify(data),
    //     );

    //     return data;
    // }
    async guardarUbicacion(
        userId: string,
        lat: number,
        lng: number,
        foto_url: string | null,
        tituloProfesional: string | null,
    ) {
        const data = {
            userId,
            lat,
            lng,
            foto_url,
            tituloProfesional,
            fecha: Date.now(),
        };

        await this.redis.set(
            `user:${userId}:ubicacion`,
            JSON.stringify(data),
        );

        return data;
    }


    // ✔ Obtener ubicación actual de un usuario
    async obtenerUbicacion(userId: string) {
        const data = await this.redis.get(`user:${userId}:ubicacion`);

        if (typeof data !== 'string') return null;

        return JSON.parse(data);
    }
    // Fórmula de Haversine para calcular distancias
    private calcularDistancia(lat1: number, lng1: number, lat2: number, lng2: number) {
        const R = 6371; // radio de la Tierra en km
        const dLat = (lat2 - lat1) * (Math.PI / 180);
        const dLng = (lng2 - lng1) * (Math.PI / 180);

        const a =
            Math.sin(dLat / 2) ** 2 +
            Math.cos(lat1 * (Math.PI / 180)) *
            Math.cos(lat2 * (Math.PI / 180)) *
            Math.sin(dLng / 2) ** 2;

        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

        return R * c;
    }

    async obtenerCercanos(lat: number, lng: number, radio: number) {
        const keys = await this.redis.keys('user:*:ubicacion');
        if (keys.length === 0) return [];

        const ubicaciones = await Promise.all(
            keys.map(k => this.redis.get(k))
        );

        const cercanos: {
            userId: number;
            lat: number;
            lng: number;
            distancia: number;
            foto_url: string | null;
            tituloProfesional: string | null;
        }[] = [];

        for (const item of ubicaciones) {
            if (typeof item !== 'string') continue;

            const data = JSON.parse(item) as {
                userId: string;
                lat: number;
                lng: number;
                foto_url: string | null;
                tituloProfesional: string | null;
            };

            const dist = this.calcularDistancia(
                lat,
                lng,
                data.lat,
                data.lng,
            );

            if (dist <= radio) {
                cercanos.push({
                    userId: Number(data.userId),
                    lat: data.lat,
                    lng: data.lng,
                    distancia: dist,
                    foto_url: data.foto_url ?? null,
                    tituloProfesional: data.tituloProfesional ?? null,
                });
            }
        }

        return cercanos;
    }







    // ✔ Listar todas las ubicaciones almacenadas
    async listarTodos() {
        const keys = await this.redis.keys('user:*:ubicacion');
        const values = await Promise.all(keys.map(k => this.redis.get(k)));

        return values
            .filter((v): v is string => !!v)
            .map(v => JSON.parse(v));
    }

    // ✔ Nuevo método híbrido: obtener ubicación + publicaciones
    async obtenerHibrido(userId: string) {
        const ubicacion = await this.obtenerUbicacion(userId);
        return {
            ubicacionActual: ubicacion,
            // Más adelante integraremos: publicaciones del usuario
            publicaciones: [],
        };
    }
}
