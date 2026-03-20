import { BaseEntity } from 'src/shared/domain/base.entity';

export class SystemProcess extends BaseEntity {
  constructor(
    public readonly pid: number,
    public readonly name: string,
    public readonly cpuPercent: number,
    public readonly memPercent: number,
    public readonly memBytes: number,
    public readonly status: string,
    public readonly started: string,
  ) {
    super();
  }
}