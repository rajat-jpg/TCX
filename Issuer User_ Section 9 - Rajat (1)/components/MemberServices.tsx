import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { LayoutDashboard, Users, FileText, UserCheck } from 'lucide-react';

interface MemberServicesProps {
  activeView: string;
}

export function MemberServices({ activeView }: MemberServicesProps) {
  const getTitle = () => {
    switch (activeView) {
      case 'portal': return 'Member Portal';
      case 'brokers': return 'Broker Management';
      case 'requests': return 'Service Requests';
      case 'support': return 'Support Center';
      default: return 'Member Portal';
    }
  };

  const getIcon = () => {
    switch (activeView) {
      case 'portal': return LayoutDashboard;
      case 'brokers': return Users;
      case 'requests': return FileText;
      case 'support': return UserCheck;
      default: return LayoutDashboard;
    }
  };

  const Icon = getIcon();

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">{getTitle()}</h1>
        <p className="text-muted-foreground">Member services and support</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Member Services</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Icon className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">{getTitle()}</h3>
            <p className="text-muted-foreground">Comprehensive member services and broker management</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}