import { getDB } from '../db/connection.js';

export class MaterialRecommender {
  constructor() {
    this.weights = {
      temperature: 0.25,
      tensile: 0.25,
      yield: 0.25,
      corrosion: 0.15,
      sustainability: 0.1
    };
  }

  async getRecommendations(requirements) {
    const db = getDB();
    
    // Filter by domain if specified
    const query = requirements.domain ? { domain: requirements.domain } : {};
    const materials = await db.collection('materials').find(query).toArray();
    
    if (materials.length === 0) {
      throw new Error(`No materials found for domain: ${requirements.domain || 'all'}`);
    }

    const scoredMaterials = materials.map(material => ({
      ...material,
      score: this.calculateScore(material, requirements)
    }));

    return scoredMaterials
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(material => ({
        material_name: material.material_name,
        application: material.application,
        tensile_strength: material.tensile_strength,
        yield_strength: material.yield_strength,
        max_temperature: material.max_temperature,
        corrosion_resistance: material.corrosion_resistance,
        standard: material.standard,
        sustainability_score: material.sustainability_score,
        match_score: Math.round(material.score * 100),
        reasons: this.getMatchReasons(material, requirements),
        domain: material.domain
      }));
  }

  calculateScore(material, requirements) {
    let score = 0;

    // Temperature compatibility
    const tempScore = this.getTemperatureScore(material, requirements);
    score += tempScore * this.weights.temperature;

    // Strength requirements
    const tensileScore = this.getStrengthScore(material.tensile_strength, requirements.tensileLoad);
    const yieldScore = this.getStrengthScore(material.yield_strength, requirements.yieldLoad);
    score += tensileScore * this.weights.tensile;
    score += yieldScore * this.weights.yield;

    // Corrosion resistance
    const corrosionScore = this.getCorrosionScore(material, requirements);
    score += corrosionScore * this.weights.corrosion;

    // Sustainability
    const sustainabilityScore = material.sustainability_score / 10;
    score += sustainabilityScore * this.weights.sustainability;

    return Math.max(0, Math.min(1, score));
  }

  getTemperatureScore(material, requirements) {
    const minTemp = parseFloat(requirements.minTemp);
    const maxTemp = parseFloat(requirements.maxTemp);
    
    if (material.max_temperature >= maxTemp && material.max_temperature >= minTemp) {
      return 1.0;
    } else if (material.max_temperature >= Math.max(minTemp, 0)) {
      return 0.7;
    }
    return 0.3;
  }

  getStrengthScore(materialStrength, requiredStrength) {
    const required = parseFloat(requiredStrength);
    if (materialStrength >= required) {
      return 1.0;
    } else if (materialStrength >= required * 0.8) {
      return 0.8;
    } else if (materialStrength >= required * 0.6) {
      return 0.6;
    }
    return 0.3;
  }

  getCorrosionScore(material, requirements) {
    const hasCorrosiveEnvironment = requirements.corrosiveAgents && 
      requirements.corrosiveAgents.toLowerCase().includes('acid') ||
      requirements.corrosiveAgents.toLowerCase().includes('salt') ||
      requirements.corrosiveAgents.toLowerCase().includes('chemical');
    
    if (hasCorrosiveEnvironment) {
      return material.corrosion_resistance >= 2 ? 1.0 : 0.4;
    }
    return 0.8; // Neutral score if no corrosive environment
  }

  getMatchReasons(material, requirements) {
    const reasons = [];
    
    const maxTemp = parseFloat(requirements.maxTemp);
    if (material.max_temperature >= maxTemp) {
      reasons.push(`Handles temperatures up to ${material.max_temperature}°C`);
    }
    
    const tensileReq = parseFloat(requirements.tensileLoad);
    if (material.tensile_strength >= tensileReq) {
      reasons.push(`Tensile strength ${material.tensile_strength} MPa meets requirement`);
    }
    
    if (material.corrosion_resistance >= 2) {
      reasons.push('Good corrosion resistance');
    }
    
    if (material.sustainability_score >= 7) {
      reasons.push('High sustainability score');
    }
    
    return reasons.slice(0, 3);
  }
}