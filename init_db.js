import sqlite3 from "sqlite3";

const db = new sqlite3.Database("muestras.db");

db.serialize(() => {
  db.run("DROP TABLE IF EXISTS muestras");
  db.run(`CREATE TABLE muestras (
      id INTEGER PRIMARY KEY AUTOINCREMENT, fecha DATE,
      cliente VARCHAR, tipo VARCHAR, nombre_buque VARCHAR, partida INT,
      vbd FLOAT, tbd FLOAT, dr FLOAT, rco2 FLOAT, raire FLOAT, resistividad FLOAT, humedad FLOAT, mv FLOAT, ih TINYINT, s FLOAT, si INT, fe INT, ca INT, na INT, v INT, ni INT, ti INT, p INT
  )`);

 const stmt = db.prepare("INSERT INTO muestras (fecha, cliente, tipo, nombre_buque, partida, vbd, tbd, dr, rco2, raire, resistividad, humedad, mv, ih, s, si, fe, ca, na, v, ni, ti, p) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)");
  stmt.run("22-08-2025","Aluar","calcinado","Argenmar mistral",499,89.6,81.5,2.069,12,0.36,42.6,0.12,0.23,32.5,0.89,230,156,120,89,56,12,5,3);
  stmt.finalize();
});

db.close();
