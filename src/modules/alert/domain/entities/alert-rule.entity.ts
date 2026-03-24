import { BaseEntity } from 'src/shared/domain/base.entity';
import { MetricType } from '../value-objects/metric-type.vo';
import { Threshold } from '../value-objects/threshold.vo';

export class AlertRule extends BaseEntity {
  public enabled: boolean;

  constructor(
    public readonly name: string,
    public readonly metric: MetricType,
    public readonly threshold: Threshold,
    enabled = true,
  ) {
    super();
    this.enabled = enabled;
  }

  toggle(): void {
    this.enabled = !this.enabled;
  }

  isBreach(actualValue: number): boolean {
    return this.enabled && this.threshold.isBreach(actualValue);
  }

  toJSON() {
    return {
      id: this.id,
      createdAt: this.createdAt,
      name: this.name,
      metric: this.metric.value,
      operator: this.threshold.operator,
      thresholdValue: this.threshold.value,
      enabled: this.enabled,
    };
  }
}