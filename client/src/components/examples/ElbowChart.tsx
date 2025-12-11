import ElbowChart from '../ElbowChart';
import { mockElbowData } from '@/lib/mockData';

export default function ElbowChartExample() {
  return <ElbowChart data={mockElbowData} optimalK={4} />;
}
