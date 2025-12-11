import ClusterInsightCards from '../ClusterInsightCards';
import { mockClusterStats } from '@/lib/mockData';

export default function ClusterInsightCardsExample() {
  return <ClusterInsightCards stats={mockClusterStats} />;
}
