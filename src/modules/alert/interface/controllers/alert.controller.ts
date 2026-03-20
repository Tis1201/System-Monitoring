import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Res,
} from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import type { Response } from 'express';
import { AlertService } from '../../application/services/alert.service';
import { CreateRuleDto } from '../dtos/create-rule.dto';
import { CreateRuleCommand } from '../../application/commands/create-rule.command';
import { AlertTriggeredEvent } from '../../domain/events/alert-triggered.event';

@Controller('alerts')
export class AlertController {
  private readonly clients = new Set<Response>();

  constructor(private readonly alertService: AlertService) {}

  @Post('rules')
  createRule(@Body() dto: CreateRuleDto) {
    const cmd = new CreateRuleCommand(
      dto.name,
      dto.metric,
      dto.operator,
      dto.thresholdValue,
    );
    return this.alertService.createRule(cmd);
  }

  @Get('rules')
  getRules() {
    return this.alertService.getRules();
  }

  @Patch('rules/:id/toggle')
  toggleRule(@Param('id') id: string) {
    return this.alertService.toggleRule(id);
  }

  @Delete('rules/:id')
  deleteRule(@Param('id') id: string) {
    this.alertService.deleteRule(id);
    return { success: true };
  }

  @Get('events')
  getEvents(@Query('limit') limit = '50') {
    return this.alertService.getRecentEvents(Number(limit));
  }

  @Get('stream')
  streamAlerts(@Res() res: Response) {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders();

    this.clients.add(res);

    const heartbeat = setInterval(() => {
      res.write(': heartbeat\n\n');
    }, 15000);

    res.on('close', () => {
      clearInterval(heartbeat);
      this.clients.delete(res);
    });
  }

  @OnEvent('alert.triggered')
  handleAlertTriggered(event: AlertTriggeredEvent) {
    if (this.clients.size === 0) return;
    const data = `data: ${JSON.stringify(event)}\n\n`;
    this.clients.forEach((client) => client.write(data));
  }
}