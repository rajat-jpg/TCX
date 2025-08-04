import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Briefcase, FileBarChart, Activity, UserCheck } from 'lucide-react';

interface MarketDevelopmentProps {
  activeView: string;
}

export function MarketDevelopment({ activeView }: MarketDevelopmentProps) {
  const getTitle = () => {
    switch (activeView) {
      case 'products': return 'Product Development';
      case 'research': return 'Market Research';
      case 'innovation': return 'Innovation Lab';
      case 'partnerships': return 'Partnerships';
      default: return 'Product Development';
    }
  };

  const getIcon = () => {
    switch (activeView) {
      case 'products': return Briefcase;
      case 'research': return FileBarChart;
      case 'innovation': return Activity;
      case 'partnerships': return UserCheck;
      default: return Briefcase;
    }
  };

  const Icon = getIcon();

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">{getTitle()}</h1>
        <p className="text-muted-foreground">Market development and innovation</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Market Development</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Icon className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">{getTitle()}</h3>
            <p className="text-muted-foreground">Market development, research and innovation initiatives</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}