import { BaseEntity } from 'src/shared/domain/base.entity';

export class AlertEvent extends BaseEntity {
  readonly timestamp: number;

  constructor(
    public readonly ruleId: string,
    public readonly ruleName: string,
    public readonly metric: string,
    public readonly actualValue: number,
    public readonly thresholdValue: number,
    public readonly operator: string,
  ) {
    super();
    this.timestamp = Date.now();
  }
}

