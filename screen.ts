import { readTemporaryDatabase, writeTemporaryDatabase } from '../shared/database';
import type { TemporaryDatabase } from '../shared/database';

export type { Animal, AnimalStatus, TemporaryDatabase } from '../shared/database';

export const screenId = 'cadastro-animal' as const;

export function readScreenDatabase(): TemporaryDatabase {
    return readTemporaryDatabase(screenId);
}

export function saveScreenDatabase(data: TemporaryDatabase): void {
    writeTemporaryDatabase(screenId, data);
}