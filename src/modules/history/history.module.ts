import { Module } from '@nestjs/common';
import { HistoryService } from './application/services/history.service';
import { HistoryController } from './interface/controllers/history.controller';
import { CircularBufferHistoryRepository } from './infrastructure/adapters/circular-buffer-history.repository';
import { HistoryRepositoryPort } from './domain/ports/history.repository.port';

@Module({
  controllers: [HistoryController],
  providers: [
    HistoryService,
    {
      provide: HistoryRepositoryPort,
      useClass: CircularBufferHistoryRepository,
    },
  ],
  exports: [HistoryService],
})
export class HistoryModule {}