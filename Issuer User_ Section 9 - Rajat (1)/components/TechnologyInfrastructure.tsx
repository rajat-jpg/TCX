import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Activity, BarChart3, Server, Settings } from 'lucide-react';

interface TechnologyInfrastructureProps {
  activeView: string;
}

export function TechnologyInfrastructure({ activeView }: TechnologyInfrastructureProps) {
  const getTitle = () => {
    switch (activeView) {
      case 'health': return 'System Health';
      case 'performance': return 'Performance Monitor';
      case 'infrastructure': return 'Infrastructure';
      case 'maintenance': return 'Maintenance';
      default: return 'System Health';
    }
  };

  const getIcon = () => {
    switch (activeView) {
      case 'health': return Activity;
      case 'performance': return BarChart3;
      case 'infrastructure': return Server;
      case 'maintenance': return Settings;
      default: return Activity;
    }
  };

  const Icon = getIcon();

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">{getTitle()}</h1>
        <p className="text-muted-foreground">Technology infrastructure management</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Technology & Infrastructure</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Icon className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">{getTitle()}</h3>
            <p className="text-muted-foreground">System monitoring and infrastructure management</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}