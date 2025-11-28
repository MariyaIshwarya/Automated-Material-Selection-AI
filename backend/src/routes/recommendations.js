import express from 'express';
import { MaterialRecommender } from '../models/material-recommender.js';

const router = express.Router();
const recommender = new MaterialRecommender();

router.post('/get-recommendations', async (req, res) => {
  try {
    const requirements = req.body;
    
    // Validate requirements
    if (!requirements.minTemp || !requirements.maxTemp || !requirements.tensileLoad || !requirements.yieldLoad) {
      return res.status(400).json({ error: 'Missing required parameters' });
    }

    const recommendations = await recommender.getRecommendations(requirements);
    
    res.json({
      success: true,
      recommendations,
      total: recommendations.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;