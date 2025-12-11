import ClusterScatterPlot from '../ClusterScatterPlot';

const mockData = [
  { x: 0.12, y: 0.85, cluster: 0, label: "Budget Best-Sellers" },
  { x: 0.08, y: 0.92, cluster: 0, label: "Budget Best-Sellers" },
  { x: 0.15, y: 0.78, cluster: 0, label: "Budget Best-Sellers" },
  { x: 0.88, y: 0.08, cluster: 1, label: "Premium Specialty" },
  { x: 0.92, y: 0.12, cluster: 1, label: "Premium Specialty" },
  { x: 0.85, y: 0.05, cluster: 1, label: "Premium Specialty" },
  { x: 0.45, y: 0.52, cluster: 2, label: "Mid-Range Steady" },
  { x: 0.48, y: 0.48, cluster: 2, label: "Mid-Range Steady" },
  { x: 0.42, y: 0.55, cluster: 2, label: "Mid-Range Steady" },
  { x: 0.28, y: 0.68, cluster: 3, label: "Promotional Stars" },
  { x: 0.32, y: 0.72, cluster: 3, label: "Promotional Stars" },
  { x: 0.25, y: 0.65, cluster: 3, label: "Promotional Stars" },
];

const mockCentroids = [
  { x: 0.12, y: 0.85, cluster: 0 },
  { x: 0.88, y: 0.08, cluster: 1 },
  { x: 0.45, y: 0.52, cluster: 2 },
  { x: 0.28, y: 0.68, cluster: 3 }
];

export default function ClusterScatterPlotExample() {
  return <ClusterScatterPlot data={mockData} centroids={mockCentroids} />;
}
