import PreprocessingSummary from '../PreprocessingSummary';
import { mockPreprocessingResult } from '@/lib/mockData';

export default function PreprocessingSummaryExample() {
  return <PreprocessingSummary result={mockPreprocessingResult} />;
}
