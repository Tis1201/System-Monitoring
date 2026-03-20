import { ValueObject } from 'src/shared/domain/value-object.base';

export type Operator = 'gt' | 'lt' | 'gte' | 'lte';

type ThresholdProps = {
  value: number;
  operator: Operator;
}

export class Threshold extends ValueObject<ThresholdProps> {
  constructor(value: number, operator: Operator) {
    if (value < 0 || value > 100) {
      throw new Error(`Threshold value must be between 0 and 100, got: ${value}`);
    }
    super({ value, operator });
  }

  get value(): number {
    return this.props.value;
  }

  get operator(): Operator {
    return this.props.operator;
  }

  isBreach(actual: number): boolean {
    switch (this.props.operator) {
      case 'gt':  return actual > this.props.value;
      case 'lt':  return actual < this.props.value;
      case 'gte': return actual >= this.props.value;
      case 'lte': return actual <= this.props.value;
    }
  }
}