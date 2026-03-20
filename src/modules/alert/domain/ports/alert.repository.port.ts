import { AlertRule } from '../entities/alert-rule.entity';
import { AlertEvent } from '../entities/alert-event.entity';

export abstract class AlertRepositoryPort {
  abstract saveRule(rule: AlertRule): void;
  abstract findRuleById(id: string): AlertRule | undefined;
  abstract findAllRules(): AlertRule[];
  abstract deleteRule(id: string): boolean;
  abstract saveEvent(event: AlertEvent): void;
  abstract findRecentEvents(limit: number): AlertEvent[];
}