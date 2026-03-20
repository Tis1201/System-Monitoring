import { SystemProcess } from '../entities/system-process.entity';

export type SortBy = 'cpu' | 'mem';

export abstract class ProcessRepositoryPort {
  abstract findAll(sortBy: SortBy, limit: number): Promise<SystemProcess[]>;
  abstract kill(pid: number): Promise<void>;
}