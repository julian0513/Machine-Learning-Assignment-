import ClusterStatsTable from '../ClusterStatsTable';
import { mockClusterStats } from '@/lib/mockData';

export default function ClusterStatsTableExample() {
  return <ClusterStatsTable stats={mockClusterStats} />;
}
