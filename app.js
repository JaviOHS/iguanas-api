const express = require('express');
const mongoose = require('mongoose');
const routes = require('./routes/index');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/iguanas';

mongoose.connect(MONGO_URI)
  .then(() => console.log('Conectado a MongoDB'))
  .catch(err => {
    console.error('Error al conectar a MongoDB:', err.message);
    process.exit(1);
  });

const app = express();
app.use(express.json());
app.use('/', routes);

module.exports = app;
