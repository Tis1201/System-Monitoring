import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { SystemService } from 'src/modules/system/application/services/system.service';
import { AlertService } from 'src/modules/alert/application/services/alert.service';
import { HistoryService } from 'src/modules/history/application/services/history.service';
import { AlertTriggeredEvent } from 'src/modules/alert/domain/events/alert-triggered.event';

@Injectable()
export class MetricsScheduler {
  private readonly logger = new Logger(MetricsScheduler.name);

  constructor(
    private readonly systemService: SystemService,
    private readonly alertService: AlertService,
    private readonly historyService: HistoryService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  @Cron('*/2 * * * * *')
  async collect(): Promise<void> {
    try {
      const snapshot = await this.systemService.collectAndCache();

      this.historyService.record(snapshot);

      const triggered = this.alertService.evaluate(snapshot);

      for (const event of triggered) {
        this.eventEmitter.emit(
          'alert.triggered',
          new AlertTriggeredEvent(
            event.ruleId,
            event.ruleName,
            event.metric,
            event.actualValue,
            event.thresholdValue,
            event.operator,
            event.timestamp,
          ),
        );
      }

      if (triggered.length > 0) {
        this.logger.warn(`Triggered ${triggered.length} alert(s)`);
      }
    } catch (err) {
      this.logger.error('Scheduler error', err);
    }
  }
}