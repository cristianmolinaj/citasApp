import { Injectable } from '@angular/core';
import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite';
import { Cita } from '../models/cita.model';

@Injectable({
  providedIn: 'root'
})
export class CitasService {
  private sqlite: SQLiteConnection = new SQLiteConnection(CapacitorSQLite);
  private db!: SQLiteDBConnection;
  
  // Datos iniciales (hardcoded) para testing rápido
  private citasFalsas: Cita[] = [
    { id: 1, frase: "El éxito consiste en obtener lo que se desea. La felicidad en disfrutar lo que se obtiene.", autor: "Ralph Waldo Emerson" },
    { id: 2, frase: "Ningún viento es bueno para el barco que no sabe adónde va.", autor: "Séneca" }
  ];

  constructor() {}

  async iniciarPlugin() {
    try {
      this.db = await this.sqlite.createConnection("citas.sqlite", false, "no-encryption", 1, false);
      await this.db.open();
      const schema = `CREATE TABLE IF NOT EXISTS citas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        frase TEXT NOT NULL,
        autor TEXT NOT NULL
      );`;
      await this.db.execute(schema);
      
      // Sembrar datos si la base de datos está vacía
      const res = await this.db.query('SELECT * FROM citas');
      if (res.values && res.values.length === 0) {
        for (let c of this.citasFalsas) {
          await this.addCita(c);
        }
      }
    } catch (e) {
      console.warn("SQLite funciona de forma nativa. Usando memoria temporal en la web.");
    }
  }

  async getCitas(): Promise<Cita[]> {
    if (this.db) {
      const res = await this.db.query('SELECT * FROM citas');
      return res.values ?? [];
    } else {
      return this.citasFalsas;
    }
  }

  async addCita(cita: Cita) {
    if (this.db) {
      const sql = `INSERT INTO citas (frase, autor) VALUES (?, ?)`;
      await this.db.run(sql, [cita.frase, cita.autor]);
    } else {
      cita.id = Date.now();
      this.citasFalsas.push(cita);
    }
  }

  async deleteCita(id: number) {
    if (this.db) {
      const sql = `DELETE FROM citas WHERE id = ?`;
      await this.db.run(sql, [id]);
    } else {
      this.citasFalsas = this.citasFalsas.filter(c => c.id !== id);
    }
  }

  async getCitaAleatoria(): Promise<Cita | undefined> {
    const citas = await this.getCitas();
    if (citas.length === 0) return undefined;
    const index = Math.floor(Math.random() * citas.length);
    return citas[index];
  }
}