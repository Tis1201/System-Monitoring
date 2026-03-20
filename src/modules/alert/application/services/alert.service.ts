import { Injectable, NotFoundException } from '@nestjs/common';
import { AlertRepositoryPort } from '../../domain/ports/alert.repository.port';
import { AlertRule } from '../../domain/entities/alert-rule.entity';
import { AlertEvent } from '../../domain/entities/alert-event.entity';
import { MetricType } from '../../domain/value-objects/metric-type.vo';
import { Threshold } from '../../domain/value-objects/threshold.vo';
import { CreateRuleCommand } from '../commands/create-rule.command';
import { SystemSnapshot } from 'src/modules/system/domain/entities/system-snapshot.entity';

@Injectable()
export class AlertService {
  constructor(private readonly repo: AlertRepositoryPort) {}

  createRule(cmd: CreateRuleCommand): AlertRule {
    const rule = new AlertRule(
      cmd.name,
      new MetricType(cmd.metric),
      new Threshold(cmd.thresholdValue, cmd.operator),
    );
    this.repo.saveRule(rule);
    return rule;
  }

  getRules(): AlertRule[] {
    return this.repo.findAllRules();
  }

  deleteRule(id: string): void {
    const deleted = this.repo.deleteRule(id);
    if (!deleted) {
      throw new NotFoundException(`Rule "${id}" not found`);
    }
  }

  toggleRule(id: string): AlertRule {
    const rule = this.repo.findRuleById(id);
    if (!rule) {
      throw new NotFoundException(`Rule "${id}" not found`);
    }
    rule.toggle();
    this.repo.saveRule(rule);
    return rule;
  }

  getRecentEvents(limit = 50): AlertEvent[] {
    return this.repo.findRecentEvents(limit);
  }

  // Gọi từ Scheduler mỗi 2s — trả về các event vừa trigger
  evaluate(snapshot: SystemSnapshot): AlertEvent[] {
    const rules = this.repo.findAllRules();
    const triggered: AlertEvent[] = [];

    for (const rule of rules) {
      const actual = this.extractMetricValue(snapshot, rule.metric.value);

      if (rule.isBreach(actual)) {
        const event = new AlertEvent(
          rule.id,
          rule.name,
          rule.metric.value,
          actual,
          rule.threshold.value,
          rule.threshold.operator,
        );
        this.repo.saveEvent(event);
        triggered.push(event);
      }
    }

    return triggered;
  }

  private extractMetricValue(snapshot: SystemSnapshot, metric: string): number {
    switch (metric) {
      case 'cpu':  return snapshot.cpu.usagePercent;
      case 'mem':  return snapshot.mem.usagePercent;
      case 'disk': return snapshot.disks[0]?.usagePercent ?? 0;
      default:     return 0;
    }
  }
}