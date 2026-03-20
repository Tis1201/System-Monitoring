import { BaseEntity } from 'src/shared/domain/base.entity';

export class MetricRecord extends BaseEntity {
  readonly timestamp: number;

  constructor(
    public readonly cpuPercent: number,
    public readonly memPercent: number,
    public readonly diskPercent: number,
    public readonly rxBytesPerSec: number,
    public readonly txBytesPerSec: number,
  ) {
    super();
    this.timestamp = Date.now();
  }
}