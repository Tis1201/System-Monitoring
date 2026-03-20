import { MetricTypeValue } from '../../domain/value-objects/metric-type.vo';
import { Operator } from '../../domain/value-objects/threshold.vo';

export class CreateRuleCommand {
  constructor(
    public readonly name: string,
    public readonly metric: MetricTypeValue,
    public readonly operator: Operator,
    public readonly thresholdValue: number,
  ) {}
}