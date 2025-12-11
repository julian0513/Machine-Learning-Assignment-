// Machine Learning Utilities - K-means Clustering and Regression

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

export interface PreprocessingResult {
  cleanedData: ProductData[];
  originalCount: number;
  missingValues: { [key: string]: number };
  outliers: { [key: string]: number[] };
  normalizationStats: { [key: string]: { min: number; max: number; mean: number; std: number } };
  removedCount: number;
  imputedCount: number;
}

export interface ClusterResult {
  labels: number[];
  centroids: number[][];
  wcss: number;
  iterations: number;
}

export interface ClusterStats {
  clusterIndex: number;
  name: string;
  count: number;
  avgPrice: number;
  avgUnitsSold: number;
  avgProfit: number;
  avgPromotionFrequency: number;
  businessInsight: string;
}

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

export interface ElbowData {
  k: number;
  wcss: number;
}

// Parse CSV data
export function parseCSV(csvText: string): ProductData[] {
  const lines = csvText.trim().split('\n');
  const headers = lines[0].split(',');
  const data: ProductData[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',');
    const row: any = {};
    headers.forEach((header, index) => {
      const value = values[index]?.trim();
      if (header === 'product_name' || header === 'category') {
        row[header] = value || '';
      } else {
        row[header] = value ? parseFloat(value) : NaN;
      }
    });
    data.push(row as ProductData);
  }
  return data;
}

// Data Preprocessing
export function preprocessData(data: ProductData[]): PreprocessingResult {
  const originalCount = data.length;
  const missingValues: { [key: string]: number } = {};
  const outliers: { [key: string]: number[] } = {};
  let imputedCount = 0;
  let removedCount = 0;

  const numericFields = ['price', 'cost', 'units_sold', 'promotion_frequency', 'shelf_level', 'profit'];

  // Count missing values
  numericFields.forEach(field => {
    missingValues[field] = data.filter(d => isNaN((d as any)[field])).length;
  });
  missingValues['product_name'] = data.filter(d => !d.product_name).length;

  // Calculate medians for imputation
  const medians: { [key: string]: number } = {};
  numericFields.forEach(field => {
    const validValues = data.map(d => (d as any)[field]).filter((v: number) => !isNaN(v)).sort((a, b) => a - b);
    medians[field] = validValues[Math.floor(validValues.length / 2)] || 0;
  });

  // Impute missing values
  let cleanedData = data.map(d => {
    const cleaned = { ...d };
    numericFields.forEach(field => {
      if (isNaN((cleaned as any)[field])) {
        (cleaned as any)[field] = medians[field];
        imputedCount++;
      }
    });
    if (!cleaned.product_name) {
      cleaned.product_name = `Product_${cleaned.product_id}`;
    }
    return cleaned;
  });

  // Detect and handle outliers using IQR
  numericFields.forEach(field => {
    const values = cleanedData.map(d => (d as any)[field]).sort((a, b) => a - b);
    const q1 = values[Math.floor(values.length * 0.25)];
    const q3 = values[Math.floor(values.length * 0.75)];
    const iqr = q3 - q1;
    const lowerBound = q1 - 1.5 * iqr;
    const upperBound = q3 + 1.5 * iqr;

    outliers[field] = cleanedData
      .filter(d => (d as any)[field] < lowerBound || (d as any)[field] > upperBound)
      .map(d => d.product_id);

    // Cap outliers at bounds
    cleanedData = cleanedData.map(d => {
      const val = (d as any)[field];
      if (val < lowerBound) (d as any)[field] = lowerBound;
      if (val > upperBound) (d as any)[field] = upperBound;
      return d;
    });
  });

  // Remove rows with missing category
  const validData = cleanedData.filter(d => d.category);
  removedCount = cleanedData.length - validData.length;
  cleanedData = validData;

  // Calculate normalization stats
  const normalizationStats: { [key: string]: { min: number; max: number; mean: number; std: number } } = {};
  numericFields.forEach(field => {
    const values = cleanedData.map(d => (d as any)[field]);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const std = Math.sqrt(values.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / values.length);
    normalizationStats[field] = { min, max, mean, std };
  });

  return {
    cleanedData,
    originalCount,
    missingValues,
    outliers,
    normalizationStats,
    removedCount,
    imputedCount
  };
}

// Normalize data using Min-Max scaling
export function normalizeData(data: ProductData[], stats: { [key: string]: { min: number; max: number } }): number[][] {
  return data.map(d => [
    (d.price - stats.price.min) / (stats.price.max - stats.price.min || 1),
    (d.units_sold - stats.units_sold.min) / (stats.units_sold.max - stats.units_sold.min || 1),
    (d.profit - stats.profit.min) / (stats.profit.max - stats.profit.min || 1),
    (d.promotion_frequency - stats.promotion_frequency.min) / (stats.promotion_frequency.max - stats.promotion_frequency.min || 1)
  ]);
}

// Euclidean distance
function euclideanDistance(a: number[], b: number[]): number {
  return Math.sqrt(a.reduce((sum, val, i) => sum + Math.pow(val - b[i], 2), 0));
}

// K-means Clustering Implementation from scratch
export function kMeansClustering(data: number[][], k: number, maxIterations: number = 100): ClusterResult {
  const n = data.length;
  const dim = data[0].length;

  // Initialize centroids using K-means++ initialization
  const centroids: number[][] = [];
  centroids.push([...data[Math.floor(Math.random() * n)]]);

  for (let c = 1; c < k; c++) {
    const distances = data.map(point => {
      const minDist = Math.min(...centroids.map(cent => euclideanDistance(point, cent)));
      return minDist * minDist;
    });
    const totalDist = distances.reduce((a, b) => a + b, 0);
    let rand = Math.random() * totalDist;
    for (let i = 0; i < n; i++) {
      rand -= distances[i];
      if (rand <= 0) {
        centroids.push([...data[i]]);
        break;
      }
    }
    if (centroids.length === c) centroids.push([...data[Math.floor(Math.random() * n)]]);
  }

  let labels = new Array(n).fill(0);
  let iterations = 0;

  for (let iter = 0; iter < maxIterations; iter++) {
    iterations++;

    // Assign points to nearest centroid
    const newLabels = data.map(point => {
      let minDist = Infinity;
      let minIdx = 0;
      centroids.forEach((centroid, idx) => {
        const dist = euclideanDistance(point, centroid);
        if (dist < minDist) {
          minDist = dist;
          minIdx = idx;
        }
      });
      return minIdx;
    });

    // Check convergence
    const changed = newLabels.some((label, i) => label !== labels[i]);
    labels = newLabels;

    if (!changed) break;

    // Update centroids
    for (let c = 0; c < k; c++) {
      const clusterPoints = data.filter((_, i) => labels[i] === c);
      if (clusterPoints.length > 0) {
        for (let d = 0; d < dim; d++) {
          centroids[c][d] = clusterPoints.reduce((sum, p) => sum + p[d], 0) / clusterPoints.length;
        }
      }
    }
  }

  // Calculate WCSS
  let wcss = 0;
  data.forEach((point, i) => {
    wcss += Math.pow(euclideanDistance(point, centroids[labels[i]]), 2);
  });

  return { labels, centroids, wcss, iterations };
}

// Elbow method - run K-means for k = 2 to 8
export function runElbowMethod(data: number[][]): ElbowData[] {
  const results: ElbowData[] = [];
  for (let k = 2; k <= 8; k++) {
    const result = kMeansClustering(data, k);
    results.push({ k, wcss: result.wcss });
  }
  return results;
}

// Calculate cluster statistics
export function calculateClusterStats(data: ProductData[], labels: number[], k: number): ClusterStats[] {
  const clusterNames = [
    "Budget Best-Sellers",
    "Premium Specialty",
    "Mid-Range Steady",
    "High-Volume Basics",
    "Niche Luxury",
    "Promotional Stars",
    "Economy Essentials",
    "Value Leaders"
  ];

  const insights = [
    "Focus on maintaining stock levels and supply chain efficiency",
    "Consider targeted marketing to attract premium customers",
    "Optimize shelf placement and moderate promotional frequency",
    "Ensure consistent availability due to high demand",
    "Explore exclusive distribution channels",
    "Leverage promotional effectiveness for market penetration",
    "Monitor cost efficiency and price competitiveness",
    "Expand product line based on customer preferences"
  ];

  const stats: ClusterStats[] = [];
  for (let c = 0; c < k; c++) {
    const clusterData = data.filter((_, i) => labels[i] === c);
    if (clusterData.length === 0) continue;

    const avgPrice = clusterData.reduce((s, d) => s + d.price, 0) / clusterData.length;
    const avgUnitsSold = clusterData.reduce((s, d) => s + d.units_sold, 0) / clusterData.length;
    const avgProfit = clusterData.reduce((s, d) => s + d.profit, 0) / clusterData.length;
    const avgPromotionFrequency = clusterData.reduce((s, d) => s + d.promotion_frequency, 0) / clusterData.length;

    stats.push({
      clusterIndex: c,
      name: clusterNames[c % clusterNames.length],
      count: clusterData.length,
      avgPrice: Math.round(avgPrice * 100) / 100,
      avgUnitsSold: Math.round(avgUnitsSold),
      avgProfit: Math.round(avgProfit * 100) / 100,
      avgPromotionFrequency: Math.round(avgPromotionFrequency * 100) / 100,
      businessInsight: insights[c % insights.length]
    });
  }
  return stats;
}

// Linear Regression
export function linearRegression(X: number[][], y: number[]): { coefficients: number[]; intercept: number } {
  const n = X.length;
  const m = X[0].length;

  // Add bias term
  const Xb = X.map(row => [1, ...row]);

  // Calculate (X^T * X)^-1 * X^T * y using normal equation approximation
  // Simplified for frontend - gradient descent approach
  let coefficients = new Array(m).fill(0);
  let intercept = 0;
  const learningRate = 0.01;
  const iterations = 1000;

  for (let iter = 0; iter < iterations; iter++) {
    let gradIntercept = 0;
    const gradCoeff = new Array(m).fill(0);

    for (let i = 0; i < n; i++) {
      let prediction = intercept;
      for (let j = 0; j < m; j++) {
        prediction += coefficients[j] * X[i][j];
      }
      const error = prediction - y[i];

      gradIntercept += error;
      for (let j = 0; j < m; j++) {
        gradCoeff[j] += error * X[i][j];
      }
    }

    intercept -= (learningRate / n) * gradIntercept;
    for (let j = 0; j < m; j++) {
      coefficients[j] -= (learningRate / n) * gradCoeff[j];
    }
  }

  return { coefficients, intercept };
}

// Polynomial features (degree 2)
export function polynomialFeatures(X: number[][]): number[][] {
  return X.map(row => {
    const poly = [...row];
    for (let i = 0; i < row.length; i++) {
      poly.push(row[i] * row[i]); // x^2
      for (let j = i + 1; j < row.length; j++) {
        poly.push(row[i] * row[j]); // x_i * x_j
      }
    }
    return poly;
  });
}

// Train-test split
export function trainTestSplit(X: number[][], y: number[], testSize: number = 0.3): {
  X_train: number[][];
  X_test: number[][];
  y_train: number[];
  y_test: number[];
} {
  const n = X.length;
  const indices = Array.from({ length: n }, (_, i) => i);

  // Shuffle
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
    y_test: testIndices.map(i => y[i])
  };
}

// Predictions
export function predict(X: number[][], coefficients: number[], intercept: number): number[] {
  return X.map(row => {
    let pred = intercept;
    for (let j = 0; j < coefficients.length && j < row.length; j++) {
      pred += coefficients[j] * row[j];
    }
    return pred;
  });
}

// Calculate metrics
export function calculateMetrics(predictions: number[], actuals: number[]): { mse: number; mae: number; r2: number } {
  const n = predictions.length;
  let mse = 0;
  let mae = 0;

  for (let i = 0; i < n; i++) {
    const error = predictions[i] - actuals[i];
    mse += error * error;
    mae += Math.abs(error);
  }
  mse /= n;
  mae /= n;

  const meanActual = actuals.reduce((a, b) => a + b, 0) / n;
  const ssTot = actuals.reduce((sum, v) => sum + Math.pow(v - meanActual, 2), 0);
  const ssRes = predictions.reduce((sum, pred, i) => sum + Math.pow(pred - actuals[i], 2), 0);
  const r2 = 1 - (ssRes / (ssTot || 1));

  return { mse: Math.round(mse * 100) / 100, mae: Math.round(mae * 100) / 100, r2: Math.round(r2 * 1000) / 1000 };
}

// Run full regression analysis
export function runRegressionAnalysis(data: ProductData[]): { linear: RegressionResult; polynomial: RegressionResult } {
  // Prepare features: price, cost, units_sold, promotion_frequency, shelf_level
  const X = data.map(d => [d.price, d.cost, d.units_sold, d.promotion_frequency, d.shelf_level]);
  const y = data.map(d => d.profit);

  // Split data
  const { X_train, X_test, y_train, y_test } = trainTestSplit(X, y, 0.3);

  // Linear Regression
  const linearModel = linearRegression(X_train, y_train);
  const linearPredictions = predict(X_test, linearModel.coefficients, linearModel.intercept);
  const linearMetrics = calculateMetrics(linearPredictions, y_test);

  // Polynomial Regression (degree 2)
  const X_train_poly = polynomialFeatures(X_train);
  const X_test_poly = polynomialFeatures(X_test);
  const polyModel = linearRegression(X_train_poly, y_train);
  const polyPredictions = predict(X_test_poly, polyModel.coefficients, polyModel.intercept);
  const polyMetrics = calculateMetrics(polyPredictions, y_test);

  return {
    linear: {
      model: 'Linear Regression',
      coefficients: linearModel.coefficients,
      intercept: linearModel.intercept,
      predictions: linearPredictions,
      actuals: y_test,
      ...linearMetrics
    },
    polynomial: {
      model: 'Polynomial Regression (Degree 2)',
      coefficients: polyModel.coefficients,
      intercept: polyModel.intercept,
      predictions: polyPredictions,
      actuals: y_test,
      ...polyMetrics
    }
  };
}
