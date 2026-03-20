import { Module } from '@nestjs/common';
import { SystemService } from './application/services/system.service';
import { SystemController } from './interface/controllers/system.controller';
import { SystemInformationAdapter } from './infrastructure/systeminformation.adapter';
import { SystemRepositoryPort } from './domain/ports/system.repository.port';

@Module({
  controllers: [SystemController],
  providers: [
    SystemService,
    {
      provide: SystemRepositoryPort,
      useClass: SystemInformationAdapter,
    },
  ],
  exports: [SystemService],
})
export class SystemModule {}