import { DB } from './db.js';
import QRCode from 'qrcode';

export class MuestrasController {
  constructor() {
    this.db = new DB();
  }

  getAll(req, res) {
    this.db.db.all("SELECT * FROM muestras", (err, rows) => {
      if (err) return res.status(500).send(err.message);
      res.json(rows);
    });
  }

  getById(req, res) {
    const id = req.params.id;
    this.db.db.get("SELECT * FROM muestras WHERE id=?", [id], (err, row) => {
      if (err) return res.status(500).send(err.message);
      if (!row) return res.status(404).send("No encontrado");
      res.json(row);
    });
  }

  create(req, res) {
    const { fecha, cliente, tipo, nombre_buque, partida, vbd, tbd, dr, rco2, raire, resistividad, humedad, mv, ih, s, si, fe, ca, na, v, ni, ti, p } = req.body;
    this.db.db.run(
      `INSERT INTO muestras (fecha, cliente, tipo, nombre_buque, partida, vbd, tbd, dr, rco2, raire, resistividad, humedad, mv, ih, s, si, fe, cafecha,cliente,tipo,nombre_buque,partida,vbd,tbd,dr,rco2,raire,resistividad,humedad,mv,ih,s,si,fe,ca,na,v,ni,ti,p, na, v, ni, ti, p)
  ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      [fecha, cliente, tipo, nombre_buque, partida, vbd, tbd, dr, rco2, raire, resistividad, humedad, mv, ih, s, si, fe, ca, na, v, ni, ti, p],
      function(err) {
        if (err) return res.status(500).send(err.message);
        res.json({ id: this.lastID });
      }
    );
  }

  update(req, res) {
    const id = req.params.id;
    const { fecha, cliente, tipo, nombre_buque, partida, vbd, tbd, dr, rco2, raire, resistividad, humedad, mv, ih, s, si, fe, ca, na, v, ni, ti, p } = req.body;
    this.db.db.run(
      `UPDATE muestras SET fecha=?,cliente=?,tipo=?,nombre_buque=?,vbd=?,tbd=?,dr=?,rco2=?,raire=?,resistividad=?,humedad=?,mv=?,ih=?,s=?,si=?,fe=?,ca=?,na=?,v=?,ni=?,ti=?,p=? WHERE id=?`,
      [fecha, cliente, tipo, nombre_buque, partida, vbd, tbd, dr, rco2, raire, resistividad, humedad, mv, ih, s, si, fe, ca, na, v, ni, ti, p],
      function(err) {
        if (err) return res.status(500).send(err.message);
        res.json({ changes: this.changes });
      }
    );
  }

  async generateQR(req, res) {
    const id = req.params.id;
    this.db.db.get("SELECT * FROM muestras WHERE id=?", [id], async (err, row) => {
      if (err) return res.status(500).send(err.message);
      if (!row) return res.status(404).send("No encontrado");
      const qrData = JSON.stringify(row);
      try {
        const qrImage = await QRCode.toDataURL(qrData);
        const img = Buffer.from(qrImage.split(",")[1], "base64");
        res.writeHead(200, { "Content-Type": "image/png", "Content-Length": img.length });
        res.end(img);
      } catch (e) {
        res.status(500).send(e.message);
      }
    });
  }
}
