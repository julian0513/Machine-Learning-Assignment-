import type { Express } from "express";
import { createServer, type Server } from "http";
import { readFileSync } from "fs";
import { join } from "path";
import { parseCSV, preprocessData, normalizeData, getCategoryDistribution, type ProductData } from "./ml/preprocessing";
import { kMeansClustering, runElbowMethod, findOptimalK, calculateClusterStats, getClusterScatterData, getCentroidsForScatter } from "./ml/kmeans";
import { runRegressionAnalysis } from "./ml/regression";

// Cache for analysis results
let analysisCache: {
  preprocessing?: any;
  clustering?: any;
  regression?: any;
  categories?: any;
  rawData?: ProductData[];
  cleanedData?: ProductData[];
} = {};

// Load and parse CSV data
function loadData() {
  if (analysisCache.rawData) {
    return analysisCache.rawData;
  }

  const csvPath = join(process.cwd(), 'attached_assets', 'product_sales.csv');
  const csvText = readFileSync(csvPath, 'utf-8');
  const data = parseCSV(csvText);
  analysisCache.rawData = data;
  return data;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Get raw data info
  app.get('/api/data/raw', (req, res) => {
    try {
      const data = loadData();
      res.json({
        count: data.length,
        sample: data.slice(0, 5),
        columns: Object.keys(data[0] || {})
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to load data' });
    }
  });

  // Run preprocessing
  app.get('/api/preprocessing', (req, res) => {
    try {
      if (analysisCache.preprocessing) {
        return res.json(analysisCache.preprocessing);
      }

      const data = loadData();
      const result = preprocessData(data);
      analysisCache.cleanedData = result.cleanedData;
      analysisCache.preprocessing = result;
      
      res.json(result);
    } catch (error) {
      console.error('Preprocessing error:', error);
      res.status(500).json({ error: 'Failed to preprocess data' });
    }
  });

  // Get category distribution
  app.get('/api/categories', (req, res) => {
    try {
      if (analysisCache.categories) {
        return res.json(analysisCache.categories);
      }

      // Ensure preprocessing is done
      if (!analysisCache.cleanedData) {
        const data = loadData();
        const result = preprocessData(data);
        analysisCache.cleanedData = result.cleanedData;
        analysisCache.preprocessing = result;
      }

      const categories = getCategoryDistribution(analysisCache.cleanedData);
      analysisCache.categories = categories;
      res.json(categories);
    } catch (error) {
      console.error('Categories error:', error);
      res.status(500).json({ error: 'Failed to get category distribution' });
    }
  });

  // Run clustering analysis
  app.get('/api/clustering', (req, res) => {
    try {
      if (analysisCache.clustering) {
        return res.json(analysisCache.clustering);
      }

      // Ensure preprocessing is done
      if (!analysisCache.cleanedData || !analysisCache.preprocessing) {
        const data = loadData();
        const result = preprocessData(data);
        analysisCache.cleanedData = result.cleanedData;
        analysisCache.preprocessing = result;
      }

      const { cleanedData } = analysisCache;
      const { normalizationStats } = analysisCache.preprocessing;

      // Normalize data for clustering
      const normalizedData = normalizeData(cleanedData, normalizationStats);

      // Run elbow method
      const elbowData = runElbowMethod(normalizedData);
      const optimalK = findOptimalK(elbowData);

      // Run K-means with optimal k
      const clusterResult = kMeansClustering(normalizedData, optimalK);

      // Calculate cluster statistics
      const clusterStats = calculateClusterStats(cleanedData, clusterResult.labels, optimalK);

      // Prepare scatter plot data
      const scatterData = getClusterScatterData(cleanedData, normalizedData, clusterResult.labels, clusterStats);
      const centroids = getCentroidsForScatter(clusterResult.centroids, clusterStats);

      const result = {
        elbowData,
        optimalK,
        iterations: clusterResult.iterations,
        wcss: Math.round(clusterResult.wcss * 1000) / 1000,
        clusterStats,
        scatterData,
        centroids
      };

      analysisCache.clustering = result;
      res.json(result);
    } catch (error) {
      console.error('Clustering error:', error);
      res.status(500).json({ error: 'Failed to run clustering analysis' });
    }
  });

  // Run regression analysis
  app.get('/api/regression', (req, res) => {
    try {
      if (analysisCache.regression) {
        return res.json(analysisCache.regression);
      }

      // Ensure preprocessing is done
      if (!analysisCache.cleanedData) {
        const data = loadData();
        const result = preprocessData(data);
        analysisCache.cleanedData = result.cleanedData;
        analysisCache.preprocessing = result;
      }

      const result = runRegressionAnalysis(analysisCache.cleanedData);
      analysisCache.regression = result;
      res.json(result);
    } catch (error) {
      console.error('Regression error:', error);
      res.status(500).json({ error: 'Failed to run regression analysis' });
    }
  });

  // Get all analysis results
  app.get('/api/analysis', async (req, res) => {
    try {
      // Run all analyses if not cached
      if (!analysisCache.preprocessing) {
        const data = loadData();
        const result = preprocessData(data);
        analysisCache.cleanedData = result.cleanedData;
        analysisCache.preprocessing = result;
      }

      const cleanedData = analysisCache.cleanedData!;

      if (!analysisCache.categories) {
        analysisCache.categories = getCategoryDistribution(cleanedData);
      }

      if (!analysisCache.clustering) {
        const { normalizationStats } = analysisCache.preprocessing;
        const normalizedData = normalizeData(cleanedData, normalizationStats);
        const elbowData = runElbowMethod(normalizedData);
        const optimalK = findOptimalK(elbowData);
        const clusterResult = kMeansClustering(normalizedData, optimalK);
        const clusterStats = calculateClusterStats(cleanedData, clusterResult.labels, optimalK);
        const scatterData = getClusterScatterData(cleanedData, normalizedData, clusterResult.labels, clusterStats);
        const centroids = getCentroidsForScatter(clusterResult.centroids, clusterStats);

        analysisCache.clustering = {
          elbowData,
          optimalK,
          iterations: clusterResult.iterations,
          wcss: Math.round(clusterResult.wcss * 1000) / 1000,
          clusterStats,
          scatterData,
          centroids
        };
      }

      if (!analysisCache.regression) {
        analysisCache.regression = runRegressionAnalysis(cleanedData);
      }

      res.json({
        preprocessing: analysisCache.preprocessing,
        categories: analysisCache.categories,
        clustering: analysisCache.clustering,
        regression: analysisCache.regression
      });
    } catch (error) {
      console.error('Analysis error:', error);
      res.status(500).json({ error: 'Failed to run complete analysis' });
    }
  });

  // Clear cache (for re-running analysis)
  app.post('/api/analysis/reset', (req, res) => {
    analysisCache = {};
    res.json({ message: 'Cache cleared, analysis will be re-run on next request' });
  });

  return httpServer;
}
