import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { FileBarChart, DollarSign, TrendingUp, Settings } from 'lucide-react';

interface FinanceAdministrationProps {
  activeView: string;
}

export function FinanceAdministration({ activeView }: FinanceAdministrationProps) {
  const getTitle = () => {
    switch (activeView) {
      case 'reports': return 'Financial Reports';
      case 'budget': return 'Budget Management';
      case 'revenue': return 'Revenue Tracking';
      case 'admin': return 'Administration';
      default: return 'Financial Reports';
    }
  };

  const getIcon = () => {
    switch (activeView) {
      case 'reports': return FileBarChart;
      case 'budget': return DollarSign;
      case 'revenue': return TrendingUp;
      case 'admin': return Settings;
      default: return FileBarChart;
    }
  };

  const Icon = getIcon();

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">{getTitle()}</h1>
        <p className="text-muted-foreground">Finance and administration management</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Finance & Administration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Icon className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">{getTitle()}</h3>
            <p className="text-muted-foreground">Financial management and administrative operations</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}