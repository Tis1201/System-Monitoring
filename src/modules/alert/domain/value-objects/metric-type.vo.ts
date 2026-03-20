import { ValueObject } from 'src/shared/domain/value-object.base';

export type MetricTypeValue = 'cpu' | 'mem' | 'disk';

type MetricTypeProps = {
  value: MetricTypeValue;
};

export class MetricType extends ValueObject<MetricTypeProps> {
  private static readonly VALID: MetricTypeValue[] = ['cpu', 'mem', 'disk'];

  constructor(value: MetricTypeValue) {
    if (!MetricType.VALID.includes(value)) {
      throw new Error(`Invalid metric type: "${value}". Must be one of: ${MetricType.VALID.join(', ')}`);
    }
    super({ value });
  }

  get value(): MetricTypeValue {
    return this.props.value;
  }
}