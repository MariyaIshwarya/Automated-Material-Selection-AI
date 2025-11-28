import express from 'express';
import { MaterialPredictor } from '../models/material-predictor.js';
import { getDB } from '../db/connection.js';

const router = express.Router();
const predictor = new MaterialPredictor();

router.post('/train', async (req, res) => {
  try {
    const db = getDB();
    const materials = await db.collection('materials').find({}).toArray();
    
    if (materials.length < 2) {
      return res.status(400).json({ error: 'Need at least 2 materials to train' });
    }

    predictor.train(materials, 500);
    res.json({ message: 'Model trained successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/predict', (req, res) => {
  try {
    const { tensile_strength, yield_strength, max_temperature, sustainability_score } = req.body;
    
    const prediction = predictor.predict(
      tensile_strength,
      yield_strength,
      max_temperature,
      sustainability_score
    );
    
    res.json({ prediction });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;