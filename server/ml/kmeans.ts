// K-means Clustering Implementation from Scratch
// No sklearn or similar libraries used

export interface ClusterResult {
  labels: number[];
  centroids: number[][];
  wcss: number;
  iterations: number;
}

export interface ElbowData {
  k: number;
  wcss: number;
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

function euclideanDistance(a: number[], b: number[]): number {
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    sum += Math.pow(a[i] - b[i], 2);
  }
  return Math.sqrt(sum);
}

// K-means++ initialization for better centroid starting positions
function initializeCentroidsPlusPlus(data: number[][], k: number): number[][] {
  const n = data.length;
  const centroids: number[][] = [];
  
  // Choose first centroid randomly
  const firstIdx = Math.floor(Math.random() * n);
  centroids.push([...data[firstIdx]]);

  // Choose remaining centroids with probability proportional to distance squared
  for (let c = 1; c < k; c++) {
    const distances: number[] = new Array(n).fill(0);
    
    for (let i = 0; i < n; i++) {
      // Find minimum distance to any existing centroid
      let minDist = Infinity;
      for (const centroid of centroids) {
        const dist = euclideanDistance(data[i], centroid);
        if (dist < minDist) {
          minDist = dist;
        }
      }
      distances[i] = minDist * minDist; // Square the distance
    }

    // Calculate cumulative sum for weighted random selection
    const totalDist = distances.reduce((a, b) => a + b, 0);
    let rand = Math.random() * totalDist;
    
    for (let i = 0; i < n; i++) {
      rand -= distances[i];
      if (rand <= 0) {
        centroids.push([...data[i]]);
        break;
      }
    }

    // Fallback if we didn't select a centroid
    if (centroids.length === c) {
      centroids.push([...data[Math.floor(Math.random() * n)]]);
    }
  }

  return centroids;
}

// K-means clustering algorithm
export function kMeansClustering(
  data: number[][], 
  k: number, 
  maxIterations: number = 100,
  tolerance: number = 1e-6
): ClusterResult {
  const n = data.length;
  const dim = data[0].length;

  // Initialize centroids using K-means++
  let centroids = initializeCentroidsPlusPlus(data, k);
  let labels = new Array(n).fill(0);
  let iterations = 0;
  let converged = false;

  for (let iter = 0; iter < maxIterations && !converged; iter++) {
    iterations++;

    // Step 1: Assign each point to nearest centroid
    const newLabels: number[] = new Array(n);
    for (let i = 0; i < n; i++) {
      let minDist = Infinity;
      let minIdx = 0;
      
      for (let c = 0; c < k; c++) {
        const dist = euclideanDistance(data[i], centroids[c]);
        if (dist < minDist) {
          minDist = dist;
          minIdx = c;
        }
      }
      newLabels[i] = minIdx;
    }

    // Step 2: Update centroids based on cluster assignments
    const newCentroids: number[][] = Array.from({ length: k }, () => new Array(dim).fill(0));
    const clusterCounts: number[] = new Array(k).fill(0);

    for (let i = 0; i < n; i++) {
      const label = newLabels[i];
      clusterCounts[label]++;
      for (let d = 0; d < dim; d++) {
        newCentroids[label][d] += data[i][d];
      }
    }

    // Calculate mean for each centroid
    for (let c = 0; c < k; c++) {
      if (clusterCounts[c] > 0) {
        for (let d = 0; d < dim; d++) {
          newCentroids[c][d] /= clusterCounts[c];
        }
      } else {
        // If cluster is empty, reinitialize randomly
        const randIdx = Math.floor(Math.random() * n);
        newCentroids[c] = [...data[randIdx]];
      }
    }

    // Step 3: Check for convergence
    let maxCentroidShift = 0;
    for (let c = 0; c < k; c++) {
      const shift = euclideanDistance(centroids[c], newCentroids[c]);
      if (shift > maxCentroidShift) {
        maxCentroidShift = shift;
      }
    }

    converged = maxCentroidShift < tolerance;
    centroids = newCentroids;
    labels = newLabels;
  }

  // Calculate WCSS (Within-Cluster Sum of Squares)
  let wcss = 0;
  for (let i = 0; i < n; i++) {
    const dist = euclideanDistance(data[i], centroids[labels[i]]);
    wcss += dist * dist;
  }

  return { labels, centroids, wcss, iterations };
}

// Run elbow method for k = 2 to 8
export function runElbowMethod(data: number[][]): ElbowData[] {
  const results: ElbowData[] = [];
  
  for (let k = 2; k <= 8; k++) {
    // Run K-means multiple times and take best result
    let bestWCSS = Infinity;
    for (let run = 0; run < 3; run++) {
      const result = kMeansClustering(data, k);
      if (result.wcss < bestWCSS) {
        bestWCSS = result.wcss;
      }
    }
    results.push({ k, wcss: Math.round(bestWCSS * 1000) / 1000 });
  }
  
  return results;
}

// Find optimal k using elbow heuristic
export function findOptimalK(elbowData: ElbowData[]): number {
  // Calculate rate of change in WCSS
  const deltas: number[] = [];
  for (let i = 1; i < elbowData.length; i++) {
    deltas.push(elbowData[i - 1].wcss - elbowData[i].wcss);
  }

  // Find the "elbow" - where the rate of decrease slows down significantly
  let maxRatioChange = 0;
  let elbowIdx = 1;
  
  for (let i = 1; i < deltas.length; i++) {
    const ratio = deltas[i - 1] / (deltas[i] || 0.001);
    if (ratio > maxRatioChange) {
      maxRatioChange = ratio;
      elbowIdx = i;
    }
  }

  return elbowData[elbowIdx]?.k || 4;
}

// Generate cluster names based on characteristics
function generateClusterName(
  avgPrice: number, 
  avgUnitsSold: number, 
  avgProfit: number,
  avgPromoFreq: number,
  priceRange: { min: number; max: number },
  unitsRange: { min: number; max: number }
): string {
  const priceNorm = (avgPrice - priceRange.min) / (priceRange.max - priceRange.min);
  const unitsNorm = (avgUnitsSold - unitsRange.min) / (unitsRange.max - unitsRange.min);

  if (priceNorm < 0.3 && unitsNorm > 0.6) {
    return "Budget Best-Sellers";
  } else if (priceNorm > 0.7 && unitsNorm < 0.3) {
    return "Premium Specialty";
  } else if (priceNorm > 0.5 && priceNorm < 0.8 && unitsNorm > 0.4) {
    return "Mid-Range Stars";
  } else if (avgPromoFreq > 2) {
    return "Promotional Favorites";
  } else if (unitsNorm > 0.5) {
    return "High-Volume Basics";
  } else if (priceNorm > 0.5) {
    return "Niche Premium";
  } else {
    return "Value Steady";
  }
}

function generateBusinessInsight(
  clusterName: string,
  avgPrice: number,
  avgUnitsSold: number,
  avgPromoFreq: number
): string {
  const insights: { [key: string]: string } = {
    "Budget Best-Sellers": "Focus on maintaining stock levels and supply chain efficiency. These high-volume products drive store traffic and customer loyalty.",
    "Premium Specialty": "Target premium customers with exclusive marketing. Consider loyalty programs and personalized recommendations for repeat purchases.",
    "Mid-Range Stars": "Optimize shelf placement at eye-level. Balance promotional activity to maximize profit margins without eroding brand value.",
    "Promotional Favorites": "Leverage promotional effectiveness for market penetration. Bundle with complementary products to increase basket size.",
    "High-Volume Basics": "Ensure consistent availability due to high demand. Negotiate better supplier terms based on volume.",
    "Niche Premium": "Explore exclusive distribution channels. Focus on premium packaging and storytelling to justify price point.",
    "Value Steady": "Monitor cost efficiency and price competitiveness. Consider gradual price optimization based on demand elasticity."
  };

  return insights[clusterName] || "Analyze performance metrics and adjust strategy based on sales patterns.";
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

export function calculateClusterStats(
  data: ProductData[], 
  labels: number[], 
  k: number
): ClusterStats[] {
  // Calculate ranges for normalization in naming
  const allPrices = data.map(d => d.price);
  const allUnits = data.map(d => d.units_sold);
  const priceRange = { min: Math.min(...allPrices), max: Math.max(...allPrices) };
  const unitsRange = { min: Math.min(...allUnits), max: Math.max(...allUnits) };

  const stats: ClusterStats[] = [];
  
  for (let c = 0; c < k; c++) {
    const clusterData = data.filter((_, i) => labels[i] === c);
    if (clusterData.length === 0) continue;

    const avgPrice = clusterData.reduce((s, d) => s + d.price, 0) / clusterData.length;
    const avgUnitsSold = clusterData.reduce((s, d) => s + d.units_sold, 0) / clusterData.length;
    const avgProfit = clusterData.reduce((s, d) => s + d.profit, 0) / clusterData.length;
    const avgPromotionFrequency = clusterData.reduce((s, d) => s + d.promotion_frequency, 0) / clusterData.length;

    const name = generateClusterName(avgPrice, avgUnitsSold, avgProfit, avgPromotionFrequency, priceRange, unitsRange);
    const businessInsight = generateBusinessInsight(name, avgPrice, avgUnitsSold, avgPromotionFrequency);

    stats.push({
      clusterIndex: c,
      name,
      count: clusterData.length,
      avgPrice: Math.round(avgPrice * 100) / 100,
      avgUnitsSold: Math.round(avgUnitsSold),
      avgProfit: Math.round(avgProfit * 100) / 100,
      avgPromotionFrequency: Math.round(avgPromotionFrequency * 100) / 100,
      businessInsight
    });
  }

  // Sort by avg profit descending
  return stats.sort((a, b) => b.avgProfit - a.avgProfit);
}

export function getClusterScatterData(
  data: ProductData[],
  normalizedData: number[][],
  labels: number[],
  clusterStats: ClusterStats[]
): { x: number; y: number; cluster: number; label: string; productName: string }[] {
  return data.map((d, i) => ({
    x: normalizedData[i][0], // Normalized price
    y: normalizedData[i][1], // Normalized units_sold
    cluster: labels[i],
    label: clusterStats.find(s => s.clusterIndex === labels[i])?.name || `Cluster ${labels[i]}`,
    productName: d.product_name
  }));
}

export function getCentroidsForScatter(
  centroids: number[][],
  clusterStats: ClusterStats[]
): { x: number; y: number; cluster: number }[] {
  return centroids.map((c, i) => ({
    x: c[0],
    y: c[1],
    cluster: i
  }));
}
