// todo: remove mock functionality - this is sample data for prototype visualization
import type { 
  ProductData, 
  PreprocessingResult, 
  ClusterStats, 
  ElbowData, 
  RegressionResult 
} from './ml';

export const mockProducts: ProductData[] = [
  { product_id: 1, product_name: "Whole Milk", category: "Dairy", price: 3.99, cost: 2.50, units_sold: 450, promotion_frequency: 2, shelf_level: 3, profit: 670.50 },
  { product_id: 2, product_name: "White Bread", category: "Bakery", price: 2.49, cost: 1.20, units_sold: 890, promotion_frequency: 1, shelf_level: 2, profit: 1148.10 },
  { product_id: 3, product_name: "Banana", category: "Produce", price: 0.59, cost: 0.35, units_sold: 1200, promotion_frequency: 0, shelf_level: 2, profit: 288.00 },
  { product_id: 4, product_name: "Ground Beef", category: "Meat", price: 5.99, cost: 3.80, units_sold: 320, promotion_frequency: 1, shelf_level: 3, profit: 700.80 },
  { product_id: 5, product_name: "Orange Juice", category: "Beverages", price: 4.49, cost: 2.30, units_sold: 380, promotion_frequency: 2, shelf_level: 3, profit: 832.20 },
  { product_id: 6, product_name: "Potato Chips", category: "Snacks", price: 3.29, cost: 1.80, units_sold: 560, promotion_frequency: 3, shelf_level: 2, profit: 834.40 },
  { product_id: 7, product_name: "Cheddar Cheese", category: "Dairy", price: 6.99, cost: 4.20, units_sold: 280, promotion_frequency: 1, shelf_level: 3, profit: 781.20 },
  { product_id: 8, product_name: "Croissant", category: "Bakery", price: 4.99, cost: 2.50, units_sold: 420, promotion_frequency: 0, shelf_level: 4, profit: 1045.80 },
];

export const mockPreprocessingResult: PreprocessingResult = {
  cleanedData: mockProducts,
  originalCount: 200,
  missingValues: {
    product_name: 4,
    price: 0,
    cost: 0,
    units_sold: 2,
    promotion_frequency: 0,
    shelf_level: 0,
    profit: 0
  },
  outliers: {
    price: [82, 130, 172, 178, 184, 190],
    cost: [82, 130, 166, 172, 178],
    units_sold: [3, 11, 17],
    promotion_frequency: [],
    shelf_level: [],
    profit: [2, 10, 11]
  },
  normalizationStats: {
    price: { min: 0.59, max: 38.99, mean: 7.82, std: 6.45 },
    cost: { min: 0.35, max: 27.20, mean: 5.12, std: 4.89 },
    units_sold: { min: 15, max: 1450, mean: 312.5, std: 245.3 },
    promotion_frequency: { min: 0, max: 4, mean: 1.2, std: 1.1 },
    shelf_level: { min: 1, max: 5, mean: 2.6, std: 1.0 },
    profit: { min: 176.85, max: 1225.90, mean: 548.32, std: 223.5 }
  },
  removedCount: 0,
  imputedCount: 6
};

export const mockElbowData: ElbowData[] = [
  { k: 2, wcss: 45.82 },
  { k: 3, wcss: 28.45 },
  { k: 4, wcss: 18.23 },
  { k: 5, wcss: 14.56 },
  { k: 6, wcss: 12.89 },
  { k: 7, wcss: 11.45 },
  { k: 8, wcss: 10.78 }
];

export const mockClusterStats: ClusterStats[] = [
  {
    clusterIndex: 0,
    name: "Budget Best-Sellers",
    count: 52,
    avgPrice: 2.15,
    avgUnitsSold: 780,
    avgProfit: 650.20,
    avgPromotionFrequency: 1.8,
    businessInsight: "Focus on maintaining stock levels and supply chain efficiency. These high-volume products drive store traffic."
  },
  {
    clusterIndex: 1,
    name: "Premium Specialty",
    count: 38,
    avgPrice: 18.99,
    avgUnitsSold: 65,
    avgProfit: 385.40,
    avgPromotionFrequency: 0.3,
    businessInsight: "Target premium customers with exclusive marketing. Consider loyalty programs for repeat purchases."
  },
  {
    clusterIndex: 2,
    name: "Mid-Range Steady",
    count: 65,
    avgPrice: 5.49,
    avgUnitsSold: 340,
    avgProfit: 580.75,
    avgPromotionFrequency: 1.2,
    businessInsight: "Optimize shelf placement at eye-level. Moderate promotional frequency yields best returns."
  },
  {
    clusterIndex: 3,
    name: "Promotional Stars",
    count: 45,
    avgPrice: 3.99,
    avgUnitsSold: 520,
    avgProfit: 720.30,
    avgPromotionFrequency: 2.8,
    businessInsight: "Leverage promotional effectiveness for market penetration. Bundle with complementary products."
  }
];

export const mockLinearRegression: RegressionResult = {
  model: 'Linear Regression',
  coefficients: [12.5, -8.2, 1.45, 25.3, 15.8],
  intercept: -120.5,
  predictions: [650, 420, 890, 310, 560, 720, 480, 380, 920, 275, 640, 510, 770, 330, 850, 410, 690, 540, 800, 360],
  actuals: [670, 400, 910, 320, 580, 700, 500, 390, 900, 280, 660, 490, 780, 340, 830, 420, 710, 520, 790, 370],
  mse: 425.68,
  mae: 18.45,
  r2: 0.892
};

export const mockPolynomialRegression: RegressionResult = {
  model: 'Polynomial Regression (Degree 2)',
  coefficients: [8.2, -5.1, 1.82, 18.5, 12.3, 0.45, -0.22, 0.08, 1.2, -0.5],
  intercept: -95.2,
  predictions: [668, 405, 905, 318, 575, 708, 495, 388, 908, 278, 658, 505, 778, 338, 838, 418, 705, 528, 798, 368],
  actuals: [670, 400, 910, 320, 580, 700, 500, 390, 900, 280, 660, 490, 780, 340, 830, 420, 710, 520, 790, 370],
  mse: 82.34,
  mae: 7.82,
  r2: 0.956
};

export const mockClusterScatterData = [
  { x: 0.12, y: 0.85, cluster: 0, label: "Budget Best-Sellers" },
  { x: 0.08, y: 0.92, cluster: 0, label: "Budget Best-Sellers" },
  { x: 0.15, y: 0.78, cluster: 0, label: "Budget Best-Sellers" },
  { x: 0.88, y: 0.08, cluster: 1, label: "Premium Specialty" },
  { x: 0.92, y: 0.12, cluster: 1, label: "Premium Specialty" },
  { x: 0.85, y: 0.05, cluster: 1, label: "Premium Specialty" },
  { x: 0.45, y: 0.52, cluster: 2, label: "Mid-Range Steady" },
  { x: 0.48, y: 0.48, cluster: 2, label: "Mid-Range Steady" },
  { x: 0.42, y: 0.55, cluster: 2, label: "Mid-Range Steady" },
  { x: 0.28, y: 0.68, cluster: 3, label: "Promotional Stars" },
  { x: 0.32, y: 0.72, cluster: 3, label: "Promotional Stars" },
  { x: 0.25, y: 0.65, cluster: 3, label: "Promotional Stars" },
];

export const mockCentroids = [
  { x: 0.12, y: 0.85 },
  { x: 0.88, y: 0.08 },
  { x: 0.45, y: 0.52 },
  { x: 0.28, y: 0.68 }
];

export const categoryDistribution = [
  { name: 'Dairy', count: 28 },
  { name: 'Bakery', count: 32 },
  { name: 'Produce', count: 35 },
  { name: 'Meat', count: 30 },
  { name: 'Beverages', count: 38 },
  { name: 'Snacks', count: 37 }
];
