import Dexie, { Table } from 'dexie';
import { HistoryItem } from './types';

// Use instance pattern instead of class extension to avoid TypeScript errors with Dexie types
const db = new Dexie('BookTokDB') as Dexie & {
  books: Table<HistoryItem>;
};

db.version(1).stores({
  books: 'id, timestamp, book_title, author' 
});

export { db };