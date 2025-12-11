import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Legend } from "recharts";
import type { RegressionResult } from "@/lib/ml";

interface ActualVsPredictedChartProps {
  result: RegressionResult;
}

export default function ActualVsPredictedChart({ result }: ActualVsPredictedChartProps) {
  const data = result.actuals.map((actual, i) => ({
    actual,
    predicted: result.predictions[i]
  }));

  const minVal = Math.min(...result.actuals, ...result.predictions);
  const maxVal = Math.max(...result.actuals, ...result.predictions);
  const padding = (maxVal - minVal) * 0.1;

  return (
    <Card data-testid="actual-vs-predicted-chart">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold">Actual vs Predicted Values</CardTitle>
        <CardDescription>
          {result.model} - Points closer to diagonal line indicate better predictions
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                type="number" 
                dataKey="actual" 
                name="Actual Profit" 
                domain={[minVal - padding, maxVal + padding]}
                label={{ value: 'Actual Profit ($)', position: 'bottom', offset: 0 }}
                tick={{ fontSize: 12 }}
              />
              <YAxis 
                type="number" 
                dataKey="predicted" 
                name="Predicted Profit" 
                domain={[minVal - padding, maxVal + padding]}
                label={{ value: 'Predicted Profit ($)', angle: -90, position: 'insideLeft' }}
                tick={{ fontSize: 12 }}
              />
              <Tooltip 
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px'
                }}
                formatter={(value: number) => [`$${value.toFixed(2)}`, '']}
                labelFormatter={() => ''}
              />
              <Legend verticalAlign="top" height={36} />
              <ReferenceLine 
                segment={[
                  { x: minVal - padding, y: minVal - padding },
                  { x: maxVal + padding, y: maxVal + padding }
                ]}
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                strokeDasharray="5 5"
                label={{ value: 'Perfect Prediction', position: 'insideTopRight', fill: 'hsl(var(--chart-2))' }}
              />
              <Scatter 
                name="Predictions" 
                data={data} 
                fill="hsl(var(--chart-1))"
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4 text-center">
          <div className="p-3 bg-muted/50 rounded-lg">
            <p className="text-2xl font-bold font-mono text-chart-1">{result.mse.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground">MSE</p>
          </div>
          <div className="p-3 bg-muted/50 rounded-lg">
            <p className="text-2xl font-bold font-mono text-chart-2">{result.mae.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground">MAE</p>
          </div>
          <div className="p-3 bg-muted/50 rounded-lg">
            <p className="text-2xl font-bold font-mono text-chart-3">{result.r2.toFixed(3)}</p>
            <p className="text-xs text-muted-foreground">R² Score</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
