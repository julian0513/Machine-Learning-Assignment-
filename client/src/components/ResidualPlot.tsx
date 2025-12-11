import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Legend } from "recharts";
import { Badge } from "@/components/ui/badge";
import type { RegressionResult } from "@/lib/ml";

interface ResidualPlotProps {
  result: RegressionResult;
}

export default function ResidualPlot({ result }: ResidualPlotProps) {
  const data = result.actuals.map((actual, i) => ({
    predicted: result.predictions[i],
    residual: actual - result.predictions[i]
  }));

  const residuals = data.map(d => d.residual);
  const meanResidual = residuals.reduce((a, b) => a + b, 0) / residuals.length;
  const stdResidual = Math.sqrt(residuals.reduce((sum, r) => sum + Math.pow(r - meanResidual, 2), 0) / residuals.length);

  const minPred = Math.min(...result.predictions);
  const maxPred = Math.max(...result.predictions);
  const padding = (maxPred - minPred) * 0.1;

  return (
    <Card data-testid="residual-plot">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <CardTitle className="text-lg font-semibold">Residual Analysis</CardTitle>
            <CardDescription>
              Residuals should be randomly scattered around zero
            </CardDescription>
          </div>
          <Badge variant="outline">Bonus Visualization</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                type="number" 
                dataKey="predicted" 
                name="Predicted Value" 
                domain={[minPred - padding, maxPred + padding]}
                label={{ value: 'Predicted Profit ($)', position: 'bottom', offset: 0 }}
                tick={{ fontSize: 12 }}
              />
              <YAxis 
                type="number" 
                dataKey="residual" 
                name="Residual" 
                label={{ value: 'Residual ($)', angle: -90, position: 'insideLeft' }}
                tick={{ fontSize: 12 }}
              />
              <Tooltip 
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px'
                }}
                formatter={(value: number, name: string) => [`$${value.toFixed(2)}`, name]}
              />
              <Legend verticalAlign="top" height={36} />
              <ReferenceLine 
                y={0} 
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                label={{ value: 'Zero Line', position: 'right', fill: 'hsl(var(--chart-2))' }}
              />
              <ReferenceLine 
                y={2 * stdResidual} 
                stroke="hsl(var(--chart-4))"
                strokeDasharray="5 5"
              />
              <ReferenceLine 
                y={-2 * stdResidual} 
                stroke="hsl(var(--chart-4))"
                strokeDasharray="5 5"
              />
              <Scatter 
                name="Residuals" 
                data={data} 
                fill="hsl(var(--chart-3))"
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 p-4 bg-muted/50 rounded-lg">
          <p className="text-sm">
            <span className="font-semibold">Interpretation:</span> A good model shows residuals randomly scattered around zero with no clear pattern. 
            Dashed lines indicate ±2 standard deviations. Mean residual: <span className="font-mono">${meanResidual.toFixed(2)}</span>, 
            Std: <span className="font-mono">${stdResidual.toFixed(2)}</span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
