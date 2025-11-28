const API_BASE = 'http://localhost:9000/api';

export const aiApi = {
  async trainModel() {
    const response = await fetch(`${API_BASE}/ai/train`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    
    if (!response.ok) {
      throw new Error('Training failed');
    }
    
    return response.json();
  },

  async predict(tensile_strength: number, yield_strength: number, max_temperature: number, sustainability_score: number) {
    const response = await fetch(`${API_BASE}/ai/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tensile_strength,
        yield_strength,
        max_temperature,
        sustainability_score
      })
    });
    
    if (!response.ok) {
      throw new Error('Prediction failed');
    }
    
    return response.json();
  },

  async getMaterials() {
    const response = await fetch(`${API_BASE}/materials`);
    return response.json();
  },

  async addMaterial(material: any) {
    const response = await fetch(`${API_BASE}/materials`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(material)
    });
    return response.json();
  },

  async deleteMaterial(id: string) {
    const response = await fetch(`${API_BASE}/materials/${id}`, {
      method: 'DELETE'
    });
    return response.json();
  }
};