import {
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { ProcessService } from '../../application/services/process.service';
import type { SortBy } from '../../domain/ports/process.repository.port';

@Controller('processes')
export class ProcessController {
  constructor(private readonly processService: ProcessService) {}

  @Get()
  getProcesses(
    @Query('sortBy') sortBy: SortBy = 'cpu',
    @Query('limit') limit = '20',
  ) {
    return this.processService.getProcesses(sortBy, Number(limit));
  }

  @Delete(':pid')
  @HttpCode(HttpStatus.NO_CONTENT)
  async killProcess(@Param('pid', ParseIntPipe) pid: number) {
    await this.processService.killProcess(pid);
  }
}