import { Module } from '@nestjs/common';
import { ProcessService } from './application/services/process.service';
import { ProcessController } from './interface/controllers/process.controller';
import { SystemInformationProcessAdapter } from './infrastructure/adapters/systeminformation-process.adapter';
import { ProcessRepositoryPort } from './domain/ports/process.repository.port';

@Module({
  controllers: [ProcessController],
  providers: [
    ProcessService,
    {
      provide: ProcessRepositoryPort,
      useClass: SystemInformationProcessAdapter,
    },
  ],
  exports: [ProcessService],
})
export class ProcessModule { }
