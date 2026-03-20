import { IsIn, IsNumber, IsString, Max, Min } from 'class-validator';
import type { MetricTypeValue } from '../../domain/value-objects/metric-type.vo';
import type { Operator } from '../../domain/value-objects/threshold.vo';

export class CreateRuleDto {
  @IsString()
  name: string;

  @IsIn(['cpu', 'mem', 'disk'])
  metric: MetricTypeValue;

  @IsIn(['gt', 'lt', 'gte', 'lte'])
  operator: Operator;

  @IsNumber()
  @Min(0)
  @Max(100)
  thresholdValue: number;
}