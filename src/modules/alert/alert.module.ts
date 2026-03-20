import { Module } from '@nestjs/common';
import { AlertService } from './application/services/alert.service';
import { AlertController } from './interface/controllers/alert.controller';
import { InMemoryAlertRepository } from './infrastructure/adapters/in-memory-alert.repository';
import { AlertRepositoryPort } from './domain/ports/alert.repository.port';

@Module({
  controllers: [AlertController],
  providers: [
    AlertService,
    {
      provide: AlertRepositoryPort,
      useClass: InMemoryAlertRepository,
    },
  ],
  exports: [AlertService],
})
export class AlertModule {}