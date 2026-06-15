import { Inject, Injectable } from '@nestjs/common';
import { RedisClientType } from 'redis';

@Injectable()
export class RedisService {
  constructor(
    @Inject('REDIS_CLIENT')
    private readonly redis: RedisClientType,
  ) {}

  async saveLocation(workerId: string, lat: number, lng: number) {
    await this.redis.hSet(`loc:${workerId}`, {
      lat: lat.toString(),
      lng: lng.toString(),
      timestamp: Date.now().toString(),
    });
  }

  async getLocation(workerId: string) {
    return this.redis.hGetAll(`loc:${workerId}`);
  }
  
}
