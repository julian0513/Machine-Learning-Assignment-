import ActualVsPredictedChart from '../ActualVsPredictedChart';
import { mockPolynomialRegression } from '@/lib/mockData';

export default function ActualVsPredictedChartExample() {
  return <ActualVsPredictedChart result={mockPolynomialRegression} />;
}
