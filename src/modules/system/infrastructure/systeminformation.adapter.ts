import { Injectable } from '@nestjs/common';
import * as si from 'systeminformation';
import { SystemRepositoryPort } from '../domain/ports/system.repository.port';
import { SystemSnapshot } from '../domain/entities/system-snapshot.entity';

@Injectable()
export class SystemInformationAdapter extends SystemRepositoryPort {
  async collect(): Promise<SystemSnapshot> {
    const [load, mem, disks, nets, os, graphics] = await Promise.all([
      si.currentLoad(),
      si.mem(),
      si.fsSize(),
      si.networkStats(),
      si.osInfo(),
      si.graphics(),
    ]);

    return new SystemSnapshot(
      {
        usagePercent: parseFloat(load.currentLoad.toFixed(1)),
        cores: load.cpus.length,
      },
      {
        totalBytes: mem.total,
        usedBytes: mem.used,
        freeBytes: mem.free,
        usagePercent: parseFloat(((mem.used / mem.total) * 100).toFixed(1)),
      },
      disks.map((d) => ({
        mount: d.mount,
        totalBytes: d.size,
        usedBytes: d.used,
        usagePercent: parseFloat(d.use.toFixed(1)),
      })),
      nets.map((n) => ({
        iface: n.iface,
        rxBytesPerSec: Math.max(0, n.rx_sec ?? 0),
        txBytesPerSec: Math.max(0, n.tx_sec ?? 0),
      })),
      `${os.distro} ${os.release}`,
      os.hostname,
      si.time().uptime,
      graphics.displays?.length ?? 1,
    );
  }
}