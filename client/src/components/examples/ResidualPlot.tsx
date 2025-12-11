import ResidualPlot from '../ResidualPlot';
import { mockPolynomialRegression } from '@/lib/mockData';

export default function ResidualPlotExample() {
  return <ResidualPlot result={mockPolynomialRegression} />;
}
