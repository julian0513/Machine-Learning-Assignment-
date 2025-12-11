// Data Preprocessing Module
// Handles missing values, outlier detection, and normalization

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

const NUMERIC_FIELDS = ['price', 'cost', 'units_sold', 'promotion_frequency', 'shelf_level', 'profit'];

export function parseCSV(csvText: string): ProductData[] {
  const lines = csvText.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim());
  const data: ProductData[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',');
    const row: any = {};
    
    headers.forEach((header, index) => {
      const value = values[index]?.trim();
      if (header === 'product_name' || header === 'category') {
        row[header] = value || '';
      } else {
        row[header] = value && value !== '' ? parseFloat(value) : NaN;
      }
    });
    
    data.push(row as ProductData);
  }
  
  return data;
}

function calculateMedian(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function calculateMean(values: number[]): number {
  return values.reduce((a, b) => a + b, 0) / values.length;
}

function calculateStd(values: number[], mean: number): number {
  return Math.sqrt(values.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / values.length);
}

export function preprocessData(data: ProductData[]): PreprocessingResult {
  const originalCount = data.length;
  const missingValues: { [key: string]: number } = {};
  const outliers: { [key: string]: number[] } = {};
  let imputedCount = 0;

  // Count missing values
  NUMERIC_FIELDS.forEach(field => {
    missingValues[field] = data.filter(d => isNaN((d as any)[field])).length;
  });
  missingValues['product_name'] = data.filter(d => !d.product_name || d.product_name.trim() === '').length;

  // Calculate medians for imputation
  const medians: { [key: string]: number } = {};
  NUMERIC_FIELDS.forEach(field => {
    const validValues = data
      .map(d => (d as any)[field])
      .filter((v: number) => !isNaN(v));
    medians[field] = calculateMedian(validValues);
  });

  // Impute missing values using median
  let cleanedData = data.map((d, idx) => {
    const cleaned = { ...d };
    NUMERIC_FIELDS.forEach(field => {
      if (isNaN((cleaned as any)[field])) {
        (cleaned as any)[field] = medians[field];
        imputedCount++;
      }
    });
    if (!cleaned.product_name || cleaned.product_name.trim() === '') {
      cleaned.product_name = `Product_${cleaned.product_id || idx + 1}`;
    }
    return cleaned;
  });

  // Detect outliers using IQR method
  NUMERIC_FIELDS.forEach(field => {
    const values = cleanedData.map(d => (d as any)[field]).sort((a, b) => a - b);
    const q1Idx = Math.floor(values.length * 0.25);
    const q3Idx = Math.floor(values.length * 0.75);
    const q1 = values[q1Idx];
    const q3 = values[q3Idx];
    const iqr = q3 - q1;
    const lowerBound = q1 - 1.5 * iqr;
    const upperBound = q3 + 1.5 * iqr;

    outliers[field] = cleanedData
      .filter(d => (d as any)[field] < lowerBound || (d as any)[field] > upperBound)
      .map(d => d.product_id);

    // Cap outliers at bounds (Winsorization)
    cleanedData = cleanedData.map(d => {
      const val = (d as any)[field];
      const newD = { ...d };
      if (val < lowerBound) (newD as any)[field] = lowerBound;
      if (val > upperBound) (newD as any)[field] = upperBound;
      return newD;
    });
  });

  // Remove rows with missing category (critical field)
  const validData = cleanedData.filter(d => d.category && d.category.trim() !== '');
  const removedCount = cleanedData.length - validData.length;
  cleanedData = validData;

  // Calculate normalization stats (for Min-Max scaling)
  const normalizationStats: { [key: string]: { min: number; max: number; mean: number; std: number } } = {};
  NUMERIC_FIELDS.forEach(field => {
    const values = cleanedData.map(d => (d as any)[field]);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const mean = calculateMean(values);
    const std = calculateStd(values, mean);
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

export function normalizeData(
  data: ProductData[], 
  stats: { [key: string]: { min: number; max: number } }
): number[][] {
  return data.map(d => [
    (d.price - stats.price.min) / (stats.price.max - stats.price.min || 1),
    (d.units_sold - stats.units_sold.min) / (stats.units_sold.max - stats.units_sold.min || 1),
    (d.profit - stats.profit.min) / (stats.profit.max - stats.profit.min || 1),
    (d.promotion_frequency - stats.promotion_frequency.min) / (stats.promotion_frequency.max - stats.promotion_frequency.min || 1)
  ]);
}

export function getCategoryDistribution(data: ProductData[]): { name: string; count: number }[] {
  const counts: { [key: string]: number } = {};
  data.forEach(d => {
    counts[d.category] = (counts[d.category] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}
