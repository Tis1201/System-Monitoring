import { randomUUID } from 'crypto';

export abstract class BaseEntity {
  readonly id: string;
  readonly createdAt: Date;

  constructor(id?: string) {
    this.id = id ?? randomUUID();
    this.createdAt = new Date();
  }

  equals(other: BaseEntity): boolean {
    return this.id === other.id;
  }
}