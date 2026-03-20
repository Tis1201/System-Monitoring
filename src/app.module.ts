import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { SystemModule } from './modules/system/system.module';
import { AlertModule } from './modules/alert/alert.module';
import { ProcessModule } from './modules/process/process.module';
import { HistoryModule } from './modules/history/history.module';
import { MetricsScheduler } from './scheduler/metrics.scheduler';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    EventEmitterModule.forRoot(),
    SystemModule,
    AlertModule,
    ProcessModule,
    HistoryModule,
  ],
  providers: [MetricsScheduler],
})
export class AppModule {}