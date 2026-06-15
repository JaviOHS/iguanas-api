const express = require('express');
const router = express.Router();
const Iguana = require('../models/Iguana');

router.get('/iguanas', async (req, res) => {
  try {
    const iguanas = await Iguana.find().sort({ createdAt: -1 });
    res.json(iguanas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/iguanas/:id', async (req, res) => {
  try {
    const iguana = await Iguana.findById(req.params.id);
    if (!iguana) return res.status(404).json({ error: 'Iguana no encontrada' });
    res.json(iguana);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/iguanas', async (req, res) => {
  try {
    const iguana = await Iguana.create(req.body);
    res.status(201).json(iguana);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/iguanas/:id', async (req, res) => {
  try {
    const iguana = await Iguana.findByIdAndUpdate(req.params.id, req.body, { runValidators: true, new: true });
    if (!iguana) return res.status(404).json({ error: 'Iguana no encontrada' });
    res.json(iguana);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/iguanas/:id', async (req, res) => {
  try {
    const iguana = await Iguana.findByIdAndDelete(req.params.id);
    if (!iguana) return res.status(404).json({ error: 'Iguana no encontrada' });
    res.json({ mensaje: 'Iguana eliminada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
