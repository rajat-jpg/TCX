import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { LayoutDashboard, Activity, DollarSign, FileBarChart } from 'lucide-react';

interface SettlementClearingProps {
  activeView: string;
}

export function SettlementClearing({ activeView }: SettlementClearingProps) {
  const getTitle = () => {
    switch (activeView) {
      case 'status': return 'Settlement Status';
      case 'clearing': return 'Clearing Operations';
      case 'payments': return 'Payment Systems';
      case 'reconciliation': return 'Reconciliation';
      default: return 'Settlement Status';
    }
  };

  const getIcon = () => {
    switch (activeView) {
      case 'status': return LayoutDashboard;
      case 'clearing': return Activity;
      case 'payments': return DollarSign;
      case 'reconciliation': return FileBarChart;
      default: return LayoutDashboard;
    }
  };

  const Icon = getIcon();

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">{getTitle()}</h1>
        <p className="text-muted-foreground">Settlement and clearing operations</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Settlement & Clearing</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Icon className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">{getTitle()}</h3>
            <p className="text-muted-foreground">Comprehensive settlement and clearing management</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}