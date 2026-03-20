import { Injectable } from '@nestjs/common';
import { HistoryRepositoryPort } from '../../domain/ports/history.repository.port';
import { MetricRecord } from '../../domain/entities/metric-record.entity';
import { SystemSnapshot } from 'src/modules/system/domain/entities/system-snapshot.entity';

@Injectable()
export class HistoryService {
  constructor(private readonly repo: HistoryRepositoryPort) {}

  record(snapshot: SystemSnapshot): void {
    const metric = new MetricRecord(
      snapshot.cpu.usagePercent,
      snapshot.mem.usagePercent,
      snapshot.disks[0]?.usagePercent ?? 0,
      snapshot.network[0]?.rxBytesPerSec ?? 0,
      snapshot.network[0]?.txBytesPerSec ?? 0,
    );
    this.repo.save(metric);
  }

  getLast(limit: number): MetricRecord[] {
    return this.repo.findLast(limit);
  }

  getByTimeRange(from: number, to: number): MetricRecord[] {
    return this.repo.findByTimeRange(from, to);
  }
}