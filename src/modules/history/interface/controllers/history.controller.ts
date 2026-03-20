import { Controller, Get, Query } from '@nestjs/common';
import { HistoryService } from '../../application/services/history.service';
import { HistoryQueryDto } from '../dtos/history-query.dto';

@Controller('history')
export class HistoryController {
  constructor(private readonly historyService: HistoryService) {}

  @Get()
  getHistory(@Query() query: HistoryQueryDto) {
    if (query.from && query.to) {
      return this.historyService.getByTimeRange(query.from, query.to);
    }
    return this.historyService.getLast(query.limit ?? 60);
  }
}