import { Injectable } from '@nestjs/common';
import { SystemRepositoryPort } from '../../domain/ports/system.repository.port';
import { SystemSnapshot } from '../../domain/entities/system-snapshot.entity';

@Injectable()
export class SystemService {
  constructor(private readonly repo: SystemRepositoryPort) {}

  async getSnapshot(): Promise<SystemSnapshot> {
    return this.repo.collect();
  }
}