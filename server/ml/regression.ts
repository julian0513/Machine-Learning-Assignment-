// Regression Analysis Module
// Implements Linear Regression and Polynomial Regression

export interface RegressionResult {
  model: string;
  coefficients: number[];
  intercept: number;
  predictions: number[];
  actuals: number[];
  mse: number;
  mae: number;
  r2: number;
}

export interface ProductData {
  product_id: number;
  product_name: string;
  category: string;
  price: number;
  cost: number;
  units_sold: number;
  promotion_frequency: number;
  shelf_level: number;
  profit: number;
}

// Train-test split with shuffling
export function trainTestSplit(
  X: number[][], 
  y: number[], 
  testSize: number = 0.3,
  randomSeed?: number
): {
  X_train: number[][];
  X_test: number[][];
  y_train: number[];
  y_test: number[];
  trainIndices: number[];
  testIndices: number[];
} {
  const n = X.length;
  const indices = Array.from({ length: n }, (_, i) => i);

  // Fisher-Yates shuffle
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }

  const splitIdx = Math.floor(n * (1 - testSize));
  const trainIndices = indices.slice(0, splitIdx);
  const testIndices = indices.slice(splitIdx);

  return {
    X_train: trainIndices.map(i => X[i]),
    X_test: testIndices.map(i => X[i]),
    y_train: trainIndices.map(i => y[i]),
    y_test: testIndices.map(i => y[i]),
    trainIndices,
    testIndices
  };
}

// Feature normalization for better gradient descent convergence
function normalizeFeatures(X: number[][]): { normalized: number[][]; means: number[]; stds: number[] } {
  const n = X.length;
  const m = X[0].length;
  const means: number[] = new Array(m).fill(0);
  const stds: number[] = new Array(m).fill(0);

  // Calculate means
  for (let j = 0; j < m; j++) {
    let sum = 0;
    for (let i = 0; i < n; i++) {
      sum += X[i][j];
    }
    means[j] = sum / n;
  }

  // Calculate standard deviations
  for (let j = 0; j < m; j++) {
    let sum = 0;
    for (let i = 0; i < n; i++) {
      sum += Math.pow(X[i][j] - means[j], 2);
    }
    stds[j] = Math.sqrt(sum / n) || 1;
  }

  // Normalize
  const normalized = X.map(row => 
    row.map((val, j) => (val - means[j]) / stds[j])
  );

  return { normalized, means, stds };
}

// Linear Regression using gradient descent
export function linearRegression(
  X_train: number[][], 
  y_train: number[],
  learningRate: number = 0.01,
  iterations: number = 1000
): { coefficients: number[]; intercept: number; means: number[]; stds: number[] } {
  const n = X_train.length;
  const m = X_train[0].length;

  // Normalize features
  const { normalized, means, stds } = normalizeFeatures(X_train);

  // Initialize weights
  let coefficients = new Array(m).fill(0);
  let intercept = 0;

  // Gradient descent
  for (let iter = 0; iter < iterations; iter++) {
    let gradIntercept = 0;
    const gradCoeff = new Array(m).fill(0);

    for (let i = 0; i < n; i++) {
      let prediction = intercept;
      for (let j = 0; j < m; j++) {
        prediction += coefficients[j] * normalized[i][j];
      }
      const error = prediction - y_train[i];

      gradIntercept += error;
      for (let j = 0; j < m; j++) {
        gradCoeff[j] += error * normalized[i][j];
      }
    }

    // Update weights
    intercept -= (learningRate / n) * gradIntercept;
    for (let j = 0; j < m; j++) {
      coefficients[j] -= (learningRate / n) * gradCoeff[j];
    }
  }

  return { coefficients, intercept, means, stds };
}

// Make predictions using trained model
export function predict(
  X: number[][], 
  coefficients: number[], 
  intercept: number,
  means: number[],
  stds: number[]
): number[] {
  return X.map(row => {
    let pred = intercept;
    for (let j = 0; j < coefficients.length && j < row.length; j++) {
      const normalizedVal = (row[j] - means[j]) / stds[j];
      pred += coefficients[j] * normalizedVal;
    }
    return pred;
  });
}

// Generate polynomial features (degree 2)
export function polynomialFeatures(X: number[][]): number[][] {
  return X.map(row => {
    const poly = [...row];
    // Add squared terms
    for (let i = 0; i < row.length; i++) {
      poly.push(row[i] * row[i]);
    }
    // Add interaction terms
    for (let i = 0; i < row.length; i++) {
      for (let j = i + 1; j < row.length; j++) {
        poly.push(row[i] * row[j]);
      }
    }
    return poly;
  });
}

// Calculate regression metrics
export function calculateMetrics(
  predictions: number[], 
  actuals: number[]
): { mse: number; mae: number; r2: number } {
  const n = predictions.length;
  
  // MSE and MAE
  let mse = 0;
  let mae = 0;
  for (let i = 0; i < n; i++) {
    const error = predictions[i] - actuals[i];
    mse += error * error;
    mae += Math.abs(error);
  }
  mse /= n;
  mae /= n;

  // R² (coefficient of determination)
  const meanActual = actuals.reduce((a, b) => a + b, 0) / n;
  let ssTot = 0;
  let ssRes = 0;
  for (let i = 0; i < n; i++) {
    ssTot += Math.pow(actuals[i] - meanActual, 2);
    ssRes += Math.pow(predictions[i] - actuals[i], 2);
  }
  const r2 = 1 - (ssRes / (ssTot || 1));

  return { 
    mse: Math.round(mse * 100) / 100, 
    mae: Math.round(mae * 100) / 100, 
    r2: Math.round(r2 * 1000) / 1000 
  };
}

// Prepare feature matrix from product data
export function prepareFeatures(data: ProductData[]): { X: number[][]; y: number[] } {
  // Features: price, cost, units_sold, promotion_frequency, shelf_level
  const X = data.map(d => [
    d.price,
    d.cost,
    d.units_sold,
    d.promotion_frequency,
    d.shelf_level
  ]);
  
  // Target: profit
  const y = data.map(d => d.profit);

  return { X, y };
}

// Run full regression analysis
export function runRegressionAnalysis(data: ProductData[]): { 
  linear: RegressionResult; 
  polynomial: RegressionResult;
  bestModel: string;
} {
  const { X, y } = prepareFeatures(data);
  const { X_train, X_test, y_train, y_test } = trainTestSplit(X, y, 0.3);

  // Linear Regression
  const linearModel = linearRegression(X_train, y_train, 0.01, 2000);
  const linearPredictions = predict(X_test, linearModel.coefficients, linearModel.intercept, linearModel.means, linearModel.stds);
  const linearMetrics = calculateMetrics(linearPredictions, y_test);

  // Polynomial Regression (degree 2)
  const X_train_poly = polynomialFeatures(X_train);
  const X_test_poly = polynomialFeatures(X_test);
  const polyModel = linearRegression(X_train_poly, y_train, 0.001, 3000);
  const polyPredictions = predict(X_test_poly, polyModel.coefficients, polyModel.intercept, polyModel.means, polyModel.stds);
  const polyMetrics = calculateMetrics(polyPredictions, y_test);

  const linear: RegressionResult = {
    model: 'Linear Regression',
    coefficients: linearModel.coefficients.map(c => Math.round(c * 100) / 100),
    intercept: Math.round(linearModel.intercept * 100) / 100,
    predictions: linearPredictions.map(p => Math.round(p * 100) / 100),
    actuals: y_test.map(a => Math.round(a * 100) / 100),
    ...linearMetrics
  };

  const polynomial: RegressionResult = {
    model: 'Polynomial Regression (Degree 2)',
    coefficients: polyModel.coefficients.map(c => Math.round(c * 100) / 100),
    intercept: Math.round(polyModel.intercept * 100) / 100,
    predictions: polyPredictions.map(p => Math.round(p * 100) / 100),
    actuals: y_test.map(a => Math.round(a * 100) / 100),
    ...polyMetrics
  };

  // Determine best model based on R²
  const bestModel = polynomial.r2 > linear.r2 ? 'Polynomial Regression (Degree 2)' : 'Linear Regression';

  return { linear, polynomial, bestModel };
}
