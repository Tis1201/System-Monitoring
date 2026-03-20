import { Controller, Get, Res } from '@nestjs/common';
import type { Response } from 'express';
import { SystemService } from '../../application/services/system.service';
import { SnapshotResponseDto } from '../dtos/snapshot-response.dto';

@Controller('system')
export class SystemController {
  constructor(private readonly systemService: SystemService) {}

  @Get('snapshot')
  async getSnapshot(): Promise<SnapshotResponseDto> {
    return this.systemService.getSnapshot();
  }

  @Get('stream')
  async stream(@Res() res: Response): Promise<void> {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders();

    const send = async () => {
      try {
        const snapshot = await this.systemService.getSnapshot();
        res.write(`data: ${JSON.stringify(snapshot)}\n\n`);
      } catch {
        res.write(`event: error\ndata: {"message":"collect failed"}\n\n`);
      }
    };

    await send();
    const interval = setInterval(send, 2000);

    const heartbeat = setInterval(() => {
      res.write(': heartbeat\n\n');
    }, 15000);

    res.on('close', () => {
      clearInterval(interval);
      clearInterval(heartbeat);
    });
  }
}