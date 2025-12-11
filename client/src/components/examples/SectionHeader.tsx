import SectionHeader from '../SectionHeader';
import { Database } from 'lucide-react';

export default function SectionHeaderExample() {
  return <SectionHeader title="Data Overview" description="Dataset statistics and preprocessing summary" icon={Database} />;
}
