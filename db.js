import sqlite3 from 'sqlite3';

export class DB {
  constructor(dbFile = 'muestras.db') {
    this.db = new sqlite3.Database(dbFile);
  }
}
