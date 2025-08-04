import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { LayoutDashboard, TrendingUp, AlertTriangle, FileBarChart } from 'lucide-react';

interface RiskManagementProps {
  activeView: string;
}

export function RiskManagement({ activeView }: RiskManagementProps) {
  const getTitle = () => {
    switch (activeView) {
      case 'dashboard': return 'Risk Dashboard';
      case 'positions': return 'Position Monitoring';
      case 'limits': return 'Limit Management';
      case 'reports': return 'Risk Reports';
      default: return 'Risk Dashboard';
    }
  };

  const getIcon = () => {
    switch (activeView) {
      case 'dashboard': return LayoutDashboard;
      case 'positions': return TrendingUp;
      case 'limits': return AlertTriangle;
      case 'reports': return FileBarChart;
      default: return LayoutDashboard;
    }
  };

  const Icon = getIcon();

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">{getTitle()}</h1>
        <p className="text-muted-foreground">Risk management and monitoring</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Risk Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Icon className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">{getTitle()}</h3>
            <p className="text-muted-foreground">Advanced risk management tools and analytics</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}