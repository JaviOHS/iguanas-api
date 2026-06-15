const mongoose = require('mongoose');

const iguanaSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  especie: { type: String, required: true },
  edad: { type: Number, required: true, min: 0 },
  peso: { type: Number, required: true, min: 0 },
  color: { type: String, required: true },
  sexo: { type: String, enum: ['Macho', 'Hembra'], required: true },
  fechaNacimiento: { type: Date },
  observaciones: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Iguana', iguanaSchema);
