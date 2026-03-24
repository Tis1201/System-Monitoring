import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { SystemRepositoryPort } from '../../domain/ports/system.repository.port';
import { SystemSnapshot } from '../../domain/entities/system-snapshot.entity';

@Injectable()
export class SystemService {
  private cachedSnapshot: SystemSnapshot | null = null;

  constructor(
    private readonly repo: SystemRepositoryPort,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  /** Called by MetricsScheduler — collects fresh data and caches it. */
  async collectAndCache(): Promise<SystemSnapshot> {
    const snapshot = await this.repo.collect();
    this.cachedSnapshot = snapshot;
    this.eventEmitter.emit('system.snapshot', snapshot);
    return snapshot;
  }

  /** Returns the latest cached snapshot (non-blocking). */
  getCachedSnapshot(): SystemSnapshot | null {
    return this.cachedSnapshot;
  }

  /** Direct collect — only use when no cache exists yet. */
  async getSnapshot(): Promise<SystemSnapshot> {
    if (this.cachedSnapshot) return this.cachedSnapshot;
    return this.collectAndCache();
  }
}