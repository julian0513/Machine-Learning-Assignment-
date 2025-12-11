import ModelComparisonTable from '../ModelComparisonTable';
import { mockLinearRegression, mockPolynomialRegression } from '@/lib/mockData';

export default function ModelComparisonTableExample() {
  return <ModelComparisonTable models={[mockLinearRegression, mockPolynomialRegression]} />;
}
