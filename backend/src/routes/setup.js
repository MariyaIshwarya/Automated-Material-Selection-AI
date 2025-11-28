import express from 'express';
import { getDB } from '../db/connection.js';
import { sampleMaterials } from '../data/sample-materials.js';
import { domainMaterials } from '../data/domain-materials.js';

const router = express.Router();

router.post('/seed', async (req, res) => {
  try {
    const db = getDB();
    await db.collection('materials').deleteMany({});
    await db.collection('materials').insertMany(sampleMaterials);
    res.json({ message: `Inserted ${sampleMaterials.length} materials` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/seed-domains', async (req, res) => {
  try {
    const db = getDB();
    await db.collection('materials').deleteMany({});
    
    let totalInserted = 0;
    for (const [domain, materials] of Object.entries(domainMaterials)) {
      await db.collection('materials').insertMany(materials);
      totalInserted += materials.length;
    }
    
    res.json({ message: `Inserted ${totalInserted} domain-specific materials` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;