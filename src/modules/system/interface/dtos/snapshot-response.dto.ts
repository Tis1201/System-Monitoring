import { CpuInfo, DiskInfo, MemInfo, NetworkInfo } from '../../domain/entities/system-snapshot.entity';

export class SnapshotResponseDto {
  id: string;
  timestamp: number;
  cpu: CpuInfo;
  mem: MemInfo;
  disks: DiskInfo[];
  network: NetworkInfo[];
  osName: string;
  hostname: string;
  uptimeSeconds: number;
  monitorCount: number;
}