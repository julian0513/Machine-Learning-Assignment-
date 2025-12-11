import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { PreprocessingResult } from "@/lib/ml";

interface PreprocessingSummaryProps {
  result: PreprocessingResult;
}

export default function PreprocessingSummary({ result }: PreprocessingSummaryProps) {
  const numericFields = ['price', 'cost', 'units_sold', 'promotion_frequency', 'shelf_level', 'profit'];

  return (
    <Card data-testid="preprocessing-summary">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold">Data Preprocessing Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground">Original Records</p>
            <p className="text-2xl font-bold font-mono">{result.originalCount}</p>
          </div>
          <div className="p-4 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground">Values Imputed</p>
            <p className="text-2xl font-bold font-mono">{result.imputedCount}</p>
          </div>
          <div className="p-4 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground">Records Removed</p>
            <p className="text-2xl font-bold font-mono">{result.removedCount}</p>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">Missing Values by Feature</h4>
          <div className="flex flex-wrap gap-2">
            {Object.entries(result.missingValues).map(([field, count]) => (
              <Badge 
                key={field} 
                variant={count > 0 ? "destructive" : "secondary"}
                data-testid={`missing-${field}`}
              >
                {field}: {count}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">Outliers Detected (IQR Method)</h4>
          <div className="flex flex-wrap gap-2">
            {Object.entries(result.outliers).map(([field, ids]) => (
              <Badge 
                key={field} 
                variant={ids.length > 0 ? "outline" : "secondary"}
                data-testid={`outliers-${field}`}
              >
                {field}: {ids.length} outliers
              </Badge>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <h4 className="text-sm font-semibold mb-3">Normalization Statistics (Min-Max Scaling)</h4>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Feature</TableHead>
                <TableHead className="text-right">Min</TableHead>
                <TableHead className="text-right">Max</TableHead>
                <TableHead className="text-right">Mean</TableHead>
                <TableHead className="text-right">Std Dev</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {numericFields.map(field => {
                const stats = result.normalizationStats[field];
                return (
                  <TableRow key={field} data-testid={`stats-row-${field}`}>
                    <TableCell className="font-medium capitalize">{field.replace('_', ' ')}</TableCell>
                    <TableCell className="text-right font-mono">{stats?.min?.toFixed(2) ?? 'N/A'}</TableCell>
                    <TableCell className="text-right font-mono">{stats?.max?.toFixed(2) ?? 'N/A'}</TableCell>
                    <TableCell className="text-right font-mono">{stats?.mean?.toFixed(2) ?? 'N/A'}</TableCell>
                    <TableCell className="text-right font-mono">{stats?.std?.toFixed(2) ?? 'N/A'}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
