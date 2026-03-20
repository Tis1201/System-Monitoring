import { Injectable } from '@nestjs/common';
import { HistoryRepositoryPort } from '../../domain/ports/history.repository.port';
import { MetricRecord } from '../../domain/entities/metric-record.entity';
import { CircularBuffer } from 'src/shared/infrastructure/circular-buffer';

@Injectable()
export class CircularBufferHistoryRepository extends HistoryRepositoryPort {
  private readonly buffer = new CircularBuffer<MetricRecord>(500);

  save(record: MetricRecord): void {
    this.buffer.push(record);
  }

  findLast(limit: number): MetricRecord[] {
    return this.buffer.getLast(limit);
  }

  findByTimeRange(from: number, to: number): MetricRecord[] {
    return this.buffer.getByTimeRange(
      from,
      to,
      (record) => record.timestamp,
    );
  }
}