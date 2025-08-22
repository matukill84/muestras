import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { MuestrasController } from './muestrasController.js';

const app = express();
app.use(cors());
app.use(bodyParser.json());

const controller = new MuestrasController();

app.get('/api/muestras', controller.getAll.bind(controller));
app.get('/api/muestras/:id', controller.getById.bind(controller));
app.post('/api/muestras', controller.create.bind(controller));
app.put('/api/muestras/:id', controller.update.bind(controller));
app.get('/api/muestras/:id/qr', controller.generateQR.bind(controller));

app.listen(3000, () => console.log('Server running on port 3000'));
