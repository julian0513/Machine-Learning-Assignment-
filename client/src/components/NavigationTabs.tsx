import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Database, Layers, TrendingUp } from "lucide-react";

interface NavigationTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function NavigationTabs({ activeTab, onTabChange }: NavigationTabsProps) {
  return (
    <div className="border-b bg-card/50 sticky top-[73px] z-40">
      <div className="max-w-7xl mx-auto px-4">
        <Tabs value={activeTab} onValueChange={onTabChange}>
          <TabsList className="h-12 bg-transparent gap-2">
            <TabsTrigger 
              value="overview" 
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground gap-2"
              data-testid="tab-overview"
            >
              <Database className="w-4 h-4" />
              Data Overview
            </TabsTrigger>
            <TabsTrigger 
              value="clustering"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground gap-2"
              data-testid="tab-clustering"
            >
              <Layers className="w-4 h-4" />
              Clustering
            </TabsTrigger>
            <TabsTrigger 
              value="regression"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground gap-2"
              data-testid="tab-regression"
            >
              <TrendingUp className="w-4 h-4" />
              Regression
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    </div>
  );
}
