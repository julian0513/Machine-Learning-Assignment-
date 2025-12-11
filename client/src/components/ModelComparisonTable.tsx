import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";
import type { RegressionResult } from "@/lib/ml";

interface ModelComparisonTableProps {
  models: RegressionResult[];
}

export default function ModelComparisonTable({ models }: ModelComparisonTableProps) {
  const bestModelIdx = models.reduce((best, model, idx) => 
    model.r2 > models[best].r2 ? idx : best, 0
  );

  return (
    <Card data-testid="model-comparison-table">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold">Model Performance Comparison</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Model</TableHead>
                <TableHead className="text-right">MSE</TableHead>
                <TableHead className="text-right">MAE</TableHead>
                <TableHead className="text-right">R² Score</TableHead>
                <TableHead className="text-center">Performance</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {models.map((model, idx) => (
                <TableRow 
                  key={model.model} 
                  className={idx === bestModelIdx ? "bg-primary/5" : ""}
                  data-testid={`model-row-${idx}`}
                >
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      {model.model}
                      {idx === bestModelIdx && (
                        <CheckCircle2 className="w-4 h-4 text-chart-2" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-mono">{model.mse.toFixed(2)}</TableCell>
                  <TableCell className="text-right font-mono">{model.mae.toFixed(2)}</TableCell>
                  <TableCell className="text-right font-mono">{model.r2.toFixed(3)}</TableCell>
                  <TableCell className="text-center">
                    {idx === bestModelIdx ? (
                      <Badge className="bg-chart-2 text-chart-2-foreground">Best</Badge>
                    ) : (
                      <Badge variant="outline">Good</Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="mt-4 p-4 bg-muted/50 rounded-lg space-y-2">
          <p className="text-sm font-semibold">Metric Interpretation:</p>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li><strong>MSE (Mean Squared Error):</strong> Average squared difference between predicted and actual values. Lower is better.</li>
            <li><strong>MAE (Mean Absolute Error):</strong> Average absolute difference. More interpretable, less sensitive to outliers.</li>
            <li><strong>R² Score:</strong> Proportion of variance explained by the model. Closer to 1.0 is better.</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
