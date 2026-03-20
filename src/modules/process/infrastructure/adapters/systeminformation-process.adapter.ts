import { Injectable, NotFoundException } from '@nestjs/common';
import * as si from 'systeminformation';
import { ProcessRepositoryPort, SortBy } from '../../domain/ports/process.repository.port';
import { SystemProcess } from '../../domain/entities/system-process.entity';

@Injectable()
export class SystemInformationProcessAdapter extends ProcessRepositoryPort {
  async findAll(sortBy: SortBy, limit: number): Promise<SystemProcess[]> {
    const { list } = await si.processes();

    return list
      .sort((a, b) =>
        sortBy === 'cpu'
          ? b.cpu - a.cpu
          : b.memVsz - a.memVsz,
      )
      .slice(0, limit)
      .map(
        (p) =>
          new SystemProcess(
            p.pid,
            p.name,
            parseFloat(p.cpu.toFixed(1)),
            parseFloat(p.mem.toFixed(1)),
            p.memVsz,
            p.state,
            p.started,
          ),
      );
  }

  async kill(pid: number): Promise<void> {
    try {
      process.kill(pid, 'SIGTERM');
    } catch {
      throw new NotFoundException(`Process PID ${pid} not found or already exited`);
    }
  }
}