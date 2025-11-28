import { NeuralNetwork } from './neural-network.js';

export class MaterialPredictor {
  constructor() {
    this.network = new NeuralNetwork(4, 8, 1, 0.1);
    this.inputScales = [];
    this.outputScales = [];
    this.isTrained = false;
  }

  normalize(value, min, max) {
    return max === min ? 0 : (value - min) / (max - min);
  }

  denormalize(value, min, max) {
    return value * (max - min) + min;
  }

  prepareData(materials) {
    const inputs = materials.map(m => [
      m.tensile_strength,
      m.yield_strength,
      m.max_temperature,
      m.sustainability_score
    ]);

    const outputs = materials.map(m => [m.corrosion_resistance]);

    this.inputScales = [];
    for (let i = 0; i < 4; i++) {
      const values = inputs.map(input => input[i]);
      this.inputScales.push({
        min: Math.min(...values),
        max: Math.max(...values)
      });
    }

    this.outputScales = [{
      min: Math.min(...outputs.map(o => o[0])),
      max: Math.max(...outputs.map(o => o[0]))
    }];

    const normalizedInputs = inputs.map(input =>
      input.map((val, i) => this.normalize(val, this.inputScales[i].min, this.inputScales[i].max))
    );

    const normalizedOutputs = outputs.map(output =>
      output.map((val, i) => this.normalize(val, this.outputScales[i].min, this.outputScales[i].max))
    );

    return { inputs: normalizedInputs, outputs: normalizedOutputs };
  }

  train(materials, epochs = 1000) {
    if (materials.length < 2) {
      throw new Error('Need at least 2 materials to train');
    }

    const { inputs, outputs } = this.prepareData(materials);
    this.network.train(inputs, outputs, epochs);
    this.isTrained = true;
  }

  predict(tensileStrength, yieldStrength, maxTemperature, sustainabilityScore) {
    if (!this.isTrained) {
      throw new Error('Model not trained yet');
    }

    const normalizedInput = [
      this.normalize(tensileStrength, this.inputScales[0].min, this.inputScales[0].max),
      this.normalize(yieldStrength, this.inputScales[1].min, this.inputScales[1].max),
      this.normalize(maxTemperature, this.inputScales[2].min, this.inputScales[2].max),
      this.normalize(sustainabilityScore, this.inputScales[3].min, this.inputScales[3].max)
    ];

    const output = this.network.predict(normalizedInput);
    const denormalizedOutput = this.denormalize(output[0], this.outputScales[0].min, this.outputScales[0].max);
    
    return Math.round(Math.max(0, Math.min(4, denormalizedOutput)));
  }
}