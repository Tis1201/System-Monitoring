import { Injectable } from '@nestjs/common';
import { AlertRepositoryPort } from '../../domain/ports/alert.repository.port';
import { AlertRule } from '../../domain/entities/alert-rule.entity';
import { AlertEvent } from '../../domain/entities/alert-event.entity';
import { CircularBuffer } from 'src/shared/infrastructure/circular-buffer';

@Injectable()
export class InMemoryAlertRepository extends AlertRepositoryPort {
  private readonly rules = new Map<string, AlertRule>();
  private readonly events = new CircularBuffer<AlertEvent>(200);

  saveRule(rule: AlertRule): void {
    this.rules.set(rule.id, rule);
  }

  findRuleById(id: string): AlertRule | undefined {
    return this.rules.get(id);
  }

  findAllRules(): AlertRule[] {
    return [...this.rules.values()];
  }

  deleteRule(id: string): boolean {
    return this.rules.delete(id);
  }

  saveEvent(event: AlertEvent): void {
    this.events.push(event);
  }

  findRecentEvents(limit: number): AlertEvent[] {
    return this.events.getLast(limit);
  }
}