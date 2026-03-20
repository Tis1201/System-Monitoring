export class CircularBuffer<T> {
  private readonly buffer: T[] = [];

  constructor(private readonly capacity: number) {}

  push(item: T): void {
    if (this.buffer.length >= this.capacity) {
      this.buffer.shift();
    }
    this.buffer.push(item);
  }

  getAll(): T[] {
    return [...this.buffer];
  }

  getLast(n: number): T[] {
    return this.buffer.slice(-n);
  }

  getByTimeRange(from: number, to: number, getTs: (item: T) => number): T[] {
    return this.buffer.filter((item) => {
      const ts = getTs(item);
      return ts >= from && ts <= to;
    });
  }

  get size(): number {
    return this.buffer.length;
  }
}