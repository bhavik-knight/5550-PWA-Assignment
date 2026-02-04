import Dexie, { type Table } from 'dexie';

export interface Task {
    id?: number;
    description: string;
    deadline: string;
}

export class MyDatabase extends Dexie {
    tasks!: Table<Task>;

    constructor() {
        super('TodoDatabase');
        this.version(1).stores({
            tasks: '++id, description, deadline'
        });
    }
}

export const db = new MyDatabase();
