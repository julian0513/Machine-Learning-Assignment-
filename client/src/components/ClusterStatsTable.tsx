import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { ClusterStats } from "@/lib/ml";

interface ClusterStatsTableProps {
  stats: ClusterStats[];
}

const COLORS = ['bg-chart-1', 'bg-chart-2', 'bg-chart-3', 'bg-chart-4', 'bg-chart-5', 'bg-primary', 'bg-destructive', 'bg-muted'];

export default function ClusterStatsTable({ stats }: ClusterStatsTableProps) {
  const totals = {
    count: stats.reduce((s, c) => s + c.count, 0),
    avgPrice: stats.reduce((s, c) => s + c.avgPrice * c.count, 0) / (stats.reduce((s, c) => s + c.count, 0) || 1),
    avgUnitsSold: stats.reduce((s, c) => s + c.avgUnitsSold * c.count, 0) / (stats.reduce((s, c) => s + c.count, 0) || 1),
    avgProfit: stats.reduce((s, c) => s + c.avgProfit * c.count, 0) / (stats.reduce((s, c) => s + c.count, 0) || 1),
    avgPromotionFrequency: stats.reduce((s, c) => s + c.avgPromotionFrequency * c.count, 0) / (stats.reduce((s, c) => s + c.count, 0) || 1)
  };

  return (
    <Card data-testid="cluster-stats-table">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold">Cluster Statistics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cluster</TableHead>
                <TableHead className="text-right">Products</TableHead>
                <TableHead className="text-right">Avg Price</TableHead>
                <TableHead className="text-right">Avg Units Sold</TableHead>
                <TableHead className="text-right">Avg Profit</TableHead>
                <TableHead className="text-right">Avg Promo Freq</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stats.map((cluster, idx) => (
                <TableRow key={cluster.clusterIndex} data-testid={`cluster-row-${cluster.clusterIndex}`}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${COLORS[idx % COLORS.length]}`} />
                      <span className="font-medium">{cluster.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-mono">{cluster.count}</TableCell>
                  <TableCell className="text-right font-mono">${cluster.avgPrice.toFixed(2)}</TableCell>
                  <TableCell className="text-right font-mono">{cluster.avgUnitsSold.toLocaleString()}</TableCell>
                  <TableCell className="text-right font-mono">${cluster.avgProfit.toFixed(2)}</TableCell>
                  <TableCell className="text-right font-mono">{cluster.avgPromotionFrequency.toFixed(1)}</TableCell>
                </TableRow>
              ))}
              <TableRow className="bg-muted/50 font-semibold">
                <TableCell>
                  <Badge variant="secondary">Total / Average</Badge>
                </TableCell>
                <TableCell className="text-right font-mono">{totals.count}</TableCell>
                <TableCell className="text-right font-mono">${totals.avgPrice.toFixed(2)}</TableCell>
                <TableCell className="text-right font-mono">{Math.round(totals.avgUnitsSold).toLocaleString()}</TableCell>
                <TableCell className="text-right font-mono">${totals.avgProfit.toFixed(2)}</TableCell>
                <TableCell className="text-right font-mono">{totals.avgPromotionFrequency.toFixed(1)}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
