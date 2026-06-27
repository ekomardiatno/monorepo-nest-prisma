import { v7 as uuid7 } from 'uuid';

export function generateUUID(): string {
  return uuid7();
}