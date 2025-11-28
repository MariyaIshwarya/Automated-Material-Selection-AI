export class NeuralNetwork {
  constructor(inputSize, hiddenSize, outputSize, learningRate = 0.01) {
    this.learningRate = learningRate;
    this.weights1 = this.randomMatrix(hiddenSize, inputSize);
    this.weights2 = this.randomMatrix(outputSize, hiddenSize);
    this.bias1 = this.randomArray(hiddenSize);
    this.bias2 = this.randomArray(outputSize);
  }

  randomMatrix(rows, cols) {
    return Array(rows).fill(0).map(() => 
      Array(cols).fill(0).map(() => Math.random() * 2 - 1)
    );
  }

  randomArray(size) {
    return Array(size).fill(0).map(() => Math.random() * 2 - 1);
  }

  sigmoid(x) {
    return 1 / (1 + Math.exp(-Math.max(-500, Math.min(500, x))));
  }

  sigmoidDerivative(x) {
    return x * (1 - x);
  }

  matrixMultiply(a, b) {
    return a.map(row => 
      row.reduce((sum, val, i) => sum + val * b[i], 0)
    );
  }

  addBias(vector, bias) {
    return vector.map((val, i) => val + bias[i]);
  }

  predict(input) {
    const hidden = this.addBias(this.matrixMultiply(this.weights1, input), this.bias1)
      .map(x => this.sigmoid(x));
    
    const output = this.addBias(this.matrixMultiply(this.weights2, hidden), this.bias2)
      .map(x => this.sigmoid(x));
    
    return output;
  }

  train(inputs, targets, epochs) {
    for (let epoch = 0; epoch < epochs; epoch++) {
      for (let i = 0; i < inputs.length; i++) {
        this.trainSingle(inputs[i], targets[i]);
      }
    }
  }

  trainSingle(input, target) {
    const hidden = this.addBias(this.matrixMultiply(this.weights1, input), this.bias1)
      .map(x => this.sigmoid(x));
    
    const output = this.addBias(this.matrixMultiply(this.weights2, hidden), this.bias2)
      .map(x => this.sigmoid(x));

    const outputError = output.map((o, i) => target[i] - o);
    const outputDelta = outputError.map((err, i) => err * this.sigmoidDerivative(output[i]));

    const hiddenError = this.weights2[0].map((_, i) => 
      outputDelta.reduce((sum, delta, j) => sum + delta * this.weights2[j][i], 0)
    );
    const hiddenDelta = hiddenError.map((err, i) => err * this.sigmoidDerivative(hidden[i]));

    for (let i = 0; i < this.weights2.length; i++) {
      for (let j = 0; j < this.weights2[i].length; j++) {
        this.weights2[i][j] += this.learningRate * outputDelta[i] * hidden[j];
      }
      this.bias2[i] += this.learningRate * outputDelta[i];
    }

    for (let i = 0; i < this.weights1.length; i++) {
      for (let j = 0; j < this.weights1[i].length; j++) {
        this.weights1[i][j] += this.learningRate * hiddenDelta[i] * input[j];
      }
      this.bias1[i] += this.learningRate * hiddenDelta[i];
    }
  }

  save() {
    return JSON.stringify({
      weights1: this.weights1,
      weights2: this.weights2,
      bias1: this.bias1,
      bias2: this.bias2,
      learningRate: this.learningRate
    });
  }

  load(data) {
    const parsed = JSON.parse(data);
    this.weights1 = parsed.weights1;
    this.weights2 = parsed.weights2;
    this.bias1 = parsed.bias1;
    this.bias2 = parsed.bias2;
    this.learningRate = parsed.learningRate;
  }
}