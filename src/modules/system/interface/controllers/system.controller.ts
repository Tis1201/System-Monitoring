import { Controller, Get, Res } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import type { Response } from 'express';
import { SystemService } from '../../application/services/system.service';
import { SnapshotResponseDto } from '../dtos/snapshot-response.dto';
import { SystemSnapshot } from '../../domain/entities/system-snapshot.entity';

@Controller('system')
export class SystemController {
  private readonly clients = new Set<Response>();

  constructor(private readonly systemService: SystemService) {}

  @Get('snapshot')
  async getSnapshot(): Promise<SnapshotResponseDto> {
    return this.systemService.getSnapshot();
  }

  @Get('stream')
  stream(@Res() res: Response): void {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders();

    // Send the latest cached snapshot immediately if available
    const cached = this.systemService.getCachedSnapshot();
    if (cached) {
      res.write(`data: ${JSON.stringify(cached)}\n\n`);
    }

    this.clients.add(res);

    const heartbeat = setInterval(() => {
      res.write(': heartbeat\n\n');
    }, 15000);

    res.on('close', () => {
      clearInterval(heartbeat);
      this.clients.delete(res);
    });
  }

  @OnEvent('system.snapshot')
  handleSnapshot(snapshot: SystemSnapshot) {
    if (this.clients.size === 0) return;
    const data = `data: ${JSON.stringify(snapshot)}\n\n`;
    this.clients.forEach((client) => client.write(data));
  }
}