require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();
const PORT = process.env.PORT || 5000;
const publicDirectory = path.join(__dirname, '..', 'public');
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'black-organization-api' }));
app.use('/api', require('./routes/registrations'));
app.use(express.static(publicDirectory));
app.get('*', (_req, res) => res.sendFile(path.join(publicDirectory, 'index.html')));
async function start() {
  if (!process.env.MONGODB_URI) { console.error('MONGODB_URI is missing. Add it to backend/.env before starting the API.'); process.exit(1); }
  await mongoose.connect(process.env.MONGODB_URI);
  app.listen(PORT, () => console.log('Black Organization API listening on port ' + PORT));
}
start().catch((error) => { console.error('Unable to start API:', error.message); process.exit(1); });
