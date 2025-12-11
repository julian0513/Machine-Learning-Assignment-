import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, TrendingUp, DollarSign, ShoppingCart, Package, Target, Zap, BarChart3 } from "lucide-react";
import type { ClusterStats } from "@/lib/ml";

interface ClusterInsightCardsProps {
  stats: ClusterStats[];
}

const ICONS = [ShoppingCart, DollarSign, TrendingUp, Lightbulb, Package, Target, Zap, BarChart3];
const BG_COLORS = ['bg-chart-1/10', 'bg-chart-2/10', 'bg-chart-3/10', 'bg-chart-4/10', 'bg-chart-5/10', 'bg-primary/10', 'bg-destructive/10', 'bg-muted'];
const TEXT_COLORS = ['text-chart-1', 'text-chart-2', 'text-chart-3', 'text-chart-4', 'text-chart-5', 'text-primary', 'text-destructive', 'text-muted-foreground'];

export default function ClusterInsightCards({ stats }: ClusterInsightCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {stats.map((cluster, idx) => {
        const Icon = ICONS[idx % ICONS.length];
        return (
          <Card key={cluster.clusterIndex} data-testid={`cluster-insight-${cluster.clusterIndex}`}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  <div className={`p-2 rounded-lg ${BG_COLORS[idx % BG_COLORS.length]}`}>
                    <Icon className={`w-4 h-4 ${TEXT_COLORS[idx % TEXT_COLORS.length]}`} />
                  </div>
                  {cluster.name}
                </CardTitle>
                <Badge variant="secondary">{cluster.count} Products</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Avg Price</p>
                  <p className="font-semibold font-mono">${cluster.avgPrice.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Avg Units Sold</p>
                  <p className="font-semibold font-mono">{cluster.avgUnitsSold.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Avg Profit</p>
                  <p className="font-semibold font-mono">${cluster.avgProfit.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Promo Frequency</p>
                  <p className="font-semibold font-mono">{cluster.avgPromotionFrequency.toFixed(1)}/month</p>
                </div>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="text-sm flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-chart-4 flex-shrink-0 mt-0.5" />
                  <span>{cluster.businessInsight}</span>
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
