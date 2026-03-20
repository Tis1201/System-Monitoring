import { BaseEntity } from "src/shared/domain/base.entity";


export interface CpuInfo {
  usagePercent: number;
  cores: number;
}

export interface MemInfo {
  totalBytes: number;
  usedBytes: number;
  freeBytes: number;
  usagePercent: number;
}

export interface DiskInfo {
  mount: string;
  totalBytes: number;
  usedBytes: number;
  usagePercent: number;
}

export interface NetworkInfo {
  iface: string;
  rxBytesPerSec: number;
  txBytesPerSec: number;
}

export class SystemSnapshot extends BaseEntity {
  readonly timestamp: number;

  constructor(
    public readonly cpu: CpuInfo,
    public readonly mem: MemInfo,
    public readonly disks: DiskInfo[],
    public readonly network: NetworkInfo[],
    public readonly osName: string,
    public readonly hostname: string,
    public readonly uptimeSeconds: number,
    public readonly monitorCount: number,
  ) {
    super();
    this.timestamp = Date.now();
  }
}