import { MetricRecord } from '../entities/metric-record.entity';

export abstract class HistoryRepositoryPort {
  abstract save(record: MetricRecord): void;
  abstract findLast(limit: number): MetricRecord[];
  abstract findByTimeRange(from: number, to: number): MetricRecord[];
}