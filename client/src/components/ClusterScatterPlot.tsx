import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell, ReferenceDot } from "recharts";

interface DataPoint {
  x: number;
  y: number;
  cluster: number;
  label: string;
  productName?: string;
}

interface Centroid {
  x: number;
  y: number;
  cluster: number;
}

interface ClusterScatterPlotProps {
  data: DataPoint[];
  centroids: Centroid[];
}

const COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
  'hsl(var(--primary))',
  'hsl(var(--destructive))',
  'hsl(var(--muted-foreground))'
];

export default function ClusterScatterPlot({ data, centroids }: ClusterScatterPlotProps) {
  // Get unique cluster labels from data
  const clusterLabels = Array.from(new Set(data.map(d => d.label)));
  
  const groupedData = clusterLabels.map((label, idx) => ({
    name: label,
    data: data.filter(d => d.label === label),
    cluster: data.find(d => d.label === label)?.cluster ?? idx
  }));

  return (
    <Card data-testid="cluster-scatter-plot">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold">Cluster Visualization</CardTitle>
        <CardDescription>
          2D projection: Normalized Price vs Normalized Units Sold
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                type="number" 
                dataKey="x" 
                name="Price (Normalized)" 
                domain={[0, 1]}
                label={{ value: 'Price (Normalized)', position: 'bottom', offset: 0 }}
                tick={{ fontSize: 12 }}
              />
              <YAxis 
                type="number" 
                dataKey="y" 
                name="Units Sold (Normalized)" 
                domain={[0, 1]}
                label={{ value: 'Units Sold (Normalized)', angle: -90, position: 'insideLeft' }}
                tick={{ fontSize: 12 }}
              />
              <Tooltip 
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px'
                }}
                formatter={(value: number, name: string) => [value.toFixed(3), name]}
              />
              <Legend verticalAlign="top" height={36} />
              {groupedData.map((group, idx) => (
                <Scatter 
                  key={group.name} 
                  name={group.name} 
                  data={group.data} 
                  fill={COLORS[group.cluster % COLORS.length]}
                >
                  {group.data.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[group.cluster % COLORS.length]} />
                  ))}
                </Scatter>
              ))}
              {centroids.map((centroid, idx) => (
                <ReferenceDot
                  key={`centroid-${idx}`}
                  x={centroid.x}
                  y={centroid.y}
                  r={12}
                  fill={COLORS[centroid.cluster % COLORS.length]}
                  stroke="hsl(var(--foreground))"
                  strokeWidth={2}
                  isFront
                />
              ))}
            </ScatterChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex flex-wrap gap-3 justify-center">
          {clusterLabels.map((name, idx) => {
            const cluster = data.find(d => d.label === name)?.cluster ?? idx;
            return (
              <div key={name} className="flex items-center gap-2 text-sm">
                <div 
                  className="w-4 h-4 rounded-full border-2 border-foreground" 
                  style={{ backgroundColor: COLORS[cluster % COLORS.length] }}
                />
                <span className="text-muted-foreground">{name}</span>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
