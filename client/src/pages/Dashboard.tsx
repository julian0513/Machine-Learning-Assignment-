import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Database, Layers, TrendingUp, Package, Grid3X3, AlertTriangle, CheckCircle2, Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardHeader from "@/components/DashboardHeader";
import NavigationTabs from "@/components/NavigationTabs";
import SectionHeader from "@/components/SectionHeader";
import MetricCard from "@/components/MetricCard";
import PreprocessingSummary from "@/components/PreprocessingSummary";
import CategoryDistributionChart from "@/components/CategoryDistributionChart";
import ElbowChart from "@/components/ElbowChart";
import ClusterScatterPlot from "@/components/ClusterScatterPlot";
import ClusterStatsTable from "@/components/ClusterStatsTable";
import ClusterInsightCards from "@/components/ClusterInsightCards";
import ModelComparisonTable from "@/components/ModelComparisonTable";
import ActualVsPredictedChart from "@/components/ActualVsPredictedChart";
import ResidualPlot from "@/components/ResidualPlot";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { queryClient, apiRequest } from "@/lib/queryClient";

interface AnalysisData {
  preprocessing: {
    cleanedData: any[];
    originalCount: number;
    missingValues: { [key: string]: number };
    outliers: { [key: string]: number[] };
    normalizationStats: { [key: string]: { min: number; max: number; mean: number; std: number } };
    removedCount: number;
    imputedCount: number;
  };
  categories: { name: string; count: number }[];
  clustering: {
    elbowData: { k: number; wcss: number }[];
    optimalK: number;
    iterations: number;
    wcss: number;
    clusterStats: any[];
    scatterData: any[];
    centroids: any[];
  };
  regression: {
    linear: any;
    polynomial: any;
    bestModel: string;
  };
}

function LoadingSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map(i => (
          <Card key={i}>
            <CardContent className="p-6">
              <Skeleton className="h-4 w-24 mb-2" />
              <Skeleton className="h-8 w-16" />
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6">
            <Skeleton className="h-64 w-full" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <Skeleton className="h-64 w-full" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <Card className="p-8 text-center">
      <CardContent>
        <AlertTriangle className="w-12 h-12 text-destructive mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">Failed to load analysis</h3>
        <p className="text-muted-foreground mb-4">There was an error running the ML analysis on the dataset.</p>
        <Button onClick={onRetry} data-testid="button-retry">
          <RefreshCw className="w-4 h-4 mr-2" />
          Try Again
        </Button>
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const { data, isLoading, error, refetch } = useQuery<AnalysisData>({
    queryKey: ['/api/analysis'],
  });

  const totalMissingValues = data?.preprocessing 
    ? Object.values(data.preprocessing.missingValues).reduce((a, b) => a + b, 0)
    : 0;

  const dataQuality = data?.preprocessing
    ? Math.round((1 - (totalMissingValues + data.preprocessing.removedCount) / data.preprocessing.originalCount) * 100)
    : 0;

  const handleReset = async () => {
    await apiRequest('POST', '/api/analysis/reset');
    queryClient.invalidateQueries({ queryKey: ['/api/analysis'] });
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <NavigationTabs activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {isLoading && (
          <div className="flex items-center justify-center gap-3 mb-6 p-4 bg-muted/50 rounded-lg">
            <Loader2 className="w-5 h-5 animate-spin text-primary" />
            <span className="text-sm">Running ML analysis on product_sales.csv...</span>
          </div>
        )}

        {error && <ErrorState onRetry={() => refetch()} />}

        {activeTab === "overview" && (
          <section data-testid="section-overview">
            <SectionHeader 
              title="Data Overview" 
              description="Dataset statistics and preprocessing summary" 
              icon={Database} 
            />

            {isLoading ? (
              <LoadingSkeleton />
            ) : data ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <MetricCard 
                    title="Total Products" 
                    value={data.preprocessing.originalCount}
                    subtitle={`After preprocessing: ${data.preprocessing.cleanedData.length}`}
                    icon={Package} 
                  />
                  <MetricCard 
                    title="Categories" 
                    value={data.categories.length}
                    subtitle={data.categories.map(c => c.name).slice(0, 3).join(', ') + '...'}
                    icon={Grid3X3} 
                  />
                  <MetricCard 
                    title="Values Imputed" 
                    value={data.preprocessing.imputedCount}
                    subtitle="Missing values filled with median"
                    icon={AlertTriangle} 
                  />
                  <MetricCard 
                    title="Data Quality" 
                    value={`${dataQuality}%`}
                    subtitle="After preprocessing"
                    icon={CheckCircle2} 
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                  <CategoryDistributionChart data={data.categories} />
                  <PreprocessingSummary result={data.preprocessing} />
                </div>
              </>
            ) : null}
          </section>
        )}

        {activeTab === "clustering" && (
          <section data-testid="section-clustering">
            <SectionHeader 
              title="K-means Clustering Analysis" 
              description="Custom implementation from scratch - grouping products by similar characteristics" 
              icon={Layers} 
            />

            {isLoading ? (
              <LoadingSkeleton />
            ) : data ? (
              <>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                  <ElbowChart data={data.clustering.elbowData} optimalK={data.clustering.optimalK} />
                  <ClusterScatterPlot data={data.clustering.scatterData} centroids={data.clustering.centroids} />
                </div>

                <div className="mb-8">
                  <ClusterStatsTable stats={data.clustering.clusterStats} />
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4">Cluster Insights & Business Recommendations</h3>
                  <ClusterInsightCards stats={data.clustering.clusterStats} />
                </div>

                <div className="mt-6 p-4 bg-muted/50 rounded-lg text-sm">
                  <p><strong>Algorithm Details:</strong> K-means clustering completed in {data.clustering.iterations} iterations with WCSS = {data.clustering.wcss.toFixed(3)}</p>
                </div>
              </>
            ) : null}
          </section>
        )}

        {activeTab === "regression" && (
          <section data-testid="section-regression">
            <SectionHeader 
              title="Regression Analysis" 
              description="Predicting product profit using Linear and Polynomial regression models" 
              icon={TrendingUp} 
            />

            {isLoading ? (
              <LoadingSkeleton />
            ) : data ? (
              <>
                <div className="mb-8">
                  <ModelComparisonTable models={[data.regression.linear, data.regression.polynomial]} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                  <ActualVsPredictedChart result={data.regression.polynomial} />
                  <ResidualPlot result={data.regression.polynomial} />
                </div>

                <div className="p-6 bg-card rounded-lg border">
                  <h3 className="text-lg font-semibold mb-3">Model Selection Conclusion</h3>
                  <div className="space-y-3 text-sm">
                    <p>
                      <span className="font-semibold">Best Model:</span>{" "}
                      <span className="text-primary font-medium">{data.regression.bestModel}</span> with R² = {
                        data.regression.bestModel.includes('Polynomial') 
                          ? data.regression.polynomial.r2 
                          : data.regression.linear.r2
                      }
                    </p>
                    <p>
                      The {data.regression.polynomial.r2 > data.regression.linear.r2 ? 'polynomial' : 'linear'} model 
                      {data.regression.polynomial.r2 > data.regression.linear.r2 
                        ? ` outperforms linear regression (R² = ${data.regression.linear.r2}) by capturing non-linear relationships between features and profit.`
                        : ` performs similarly to polynomial regression, suggesting a linear relationship between features and profit.`
                      }
                      The MSE {data.regression.polynomial.mse < data.regression.linear.mse ? 'dropped' : 'changed'} from {data.regression.linear.mse} to {data.regression.polynomial.mse}.
                    </p>
                    <p>
                      <span className="font-semibold">Overfitting Analysis:</span> The residual plot shows the distribution of prediction errors. 
                      Residuals scattered randomly around zero indicate the model generalizes well.
                    </p>
                    <p>
                      <span className="font-semibold">Key Features:</span> Price, cost, and units_sold have the 
                      strongest influence on profit prediction. Promotion frequency and shelf level provide 
                      additional predictive power.
                    </p>
                  </div>
                </div>
              </>
            ) : null}
          </section>
        )}
      </main>

      <footer className="border-t py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>ML Product Performance Analysis - Machine Learning Homework Assignment</p>
          <p className="mt-1">K-means clustering implemented from scratch | Linear & Polynomial Regression</p>
          <Button 
            variant="ghost" 
            size="sm" 
            className="mt-2"
            onClick={handleReset}
            data-testid="button-reset-analysis"
          >
            <RefreshCw className="w-3 h-3 mr-2" />
            Re-run Analysis
          </Button>
        </div>
      </footer>
    </div>
  );
}
