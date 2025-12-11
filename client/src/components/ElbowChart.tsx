import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import type { ElbowData } from "@/lib/ml";

interface ElbowChartProps {
  data: ElbowData[];
  optimalK?: number;
}

export default function ElbowChart({ data, optimalK = 4 }: ElbowChartProps) {
  return (
    <Card data-testid="elbow-chart">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold">Elbow Method Analysis</CardTitle>
        <CardDescription>
          WCSS (Within-Cluster Sum of Squares) vs Number of Clusters
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                dataKey="k" 
                label={{ value: 'Number of Clusters (k)', position: 'bottom', offset: 0 }}
                tick={{ fontSize: 12 }}
              />
              <YAxis 
                label={{ value: 'WCSS', angle: -90, position: 'insideLeft' }}
                tick={{ fontSize: 12 }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px'
                }}
                formatter={(value: number) => [value.toFixed(2), 'WCSS']}
                labelFormatter={(label) => `k = ${label}`}
              />
              <ReferenceLine 
                x={optimalK} 
                stroke="hsl(var(--chart-4))" 
                strokeDasharray="5 5"
                label={{ value: `Optimal k=${optimalK}`, position: 'top', fill: 'hsl(var(--chart-4))' }}
              />
              <Line 
                type="monotone" 
                dataKey="wcss" 
                stroke="hsl(var(--chart-1))" 
                strokeWidth={3}
                dot={{ fill: 'hsl(var(--chart-1))', strokeWidth: 2, r: 6 }}
                activeDot={{ r: 8, fill: 'hsl(var(--chart-1))' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 p-4 bg-muted/50 rounded-lg">
          <p className="text-sm">
            <span className="font-semibold">Recommendation:</span> Based on the elbow curve, 
            the optimal number of clusters is <span className="font-bold text-primary">k = {optimalK}</span>. 
            The "elbow" point indicates where adding more clusters yields diminishing returns 
            in reducing within-cluster variance.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
