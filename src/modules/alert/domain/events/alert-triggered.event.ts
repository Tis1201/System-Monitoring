export class AlertTriggeredEvent {
  constructor(
    public readonly ruleId: string,
    public readonly ruleName: string,
    public readonly metric: string,
    public readonly actualValue: number,
    public readonly thresholdValue: number,
    public readonly operator: string,
    public readonly timestamp: number,
  ) {}
}