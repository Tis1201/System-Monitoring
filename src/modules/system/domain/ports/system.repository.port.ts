import { SystemSnapshot } from "../entities/system-snapshot.entity";

export abstract class SystemRepositoryPort {
  abstract collect(): Promise<SystemSnapshot>;
}