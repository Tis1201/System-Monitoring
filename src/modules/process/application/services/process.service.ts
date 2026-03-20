import { Injectable } from '@nestjs/common';
import { ProcessRepositoryPort, SortBy } from '../../domain/ports/process.repository.port';
import { SystemProcess } from '../../domain/entities/system-process.entity';

@Injectable()
export class ProcessService {
  constructor(private readonly repo: ProcessRepositoryPort) {}

  async getProcesses(sortBy: SortBy = 'cpu', limit = 20): Promise<SystemProcess[]> {
    return this.repo.findAll(sortBy, limit);
  }

  async killProcess(pid: number): Promise<void> {
    return this.repo.kill(pid);
  }
}