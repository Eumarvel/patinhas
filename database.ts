/** Estruturas de dados e operações do banco temporário do navegador. */
export type AnimalStatus = 'Perdido' | 'Encontrado';

export interface Animal {
    id: string;
    name: string;
    status: AnimalStatus;
    species: string;
    description: string;
    characteristics?: string;
    region: string;
    date: string;
    phone?: string;
    image?: string;
}

export interface TemporaryDatabase {
    animals?: Animal[];
    users?: Array<{ email: string; createdAt: string }>;
    selectedPlan?: 'basico' | 'premium' | null;
    preferences?: { notifications: boolean; fontScale: number };
    [key: string]: unknown;
}

const DATABASE_PREFIX = 'patinhas:temp:';

export function databaseKey(screenId: string): string {
    return `${DATABASE_PREFIX}${screenId}`;
}

export function readTemporaryDatabase<T extends TemporaryDatabase>(screenId: string): T {
    try {
        return JSON.parse(localStorage.getItem(databaseKey(screenId)) ?? '{}') as T;
    } catch {
        return {} as T;
    }
}

export function writeTemporaryDatabase(screenId: string, data: TemporaryDatabase): void {
    localStorage.setItem(databaseKey(screenId), JSON.stringify(data));
}