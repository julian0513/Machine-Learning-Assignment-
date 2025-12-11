import MetricCard from '../MetricCard';
import { Package } from 'lucide-react';

export default function MetricCardExample() {
  return <MetricCard title="Total Products" value="200" subtitle="After preprocessing" icon={Package} />;
}
