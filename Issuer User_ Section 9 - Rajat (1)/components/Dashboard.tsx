/**
 * SCREEN: 1.1.1
 * COMPONENT: Dashboard
 * DEPARTMENT: Surveillance
 * 
 * DESCRIPTION: Main surveillance dashboard with real-time alerts, statistics, and market status
 * LAST_MODIFIED: 2024-01-31
 * VERSION: 1.4.0
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - ShadCN UI (card, badge, button components)
 * - Lucide React (icons for metrics and actions)
 * 
 * NOTES:
 * - Real-time surveillance metrics and KPIs
 * - Recent alerts with severity classification
 * - Quick action buttons for common surveillance tasks
 * - Market status monitoring (NSE/BSE/System health)
 * - Layout optimized for both desktop and mobile viewing
 * - v1.4.0: Fixed layout overlap issue by adding proper container structure
 * - Applied consistent spacing and padding to match 1.2.1 pattern
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  AlertTriangle, 
  TrendingUp, 
  Building2, 
  Activity,
  Bell,
  Eye,
  BarChart3,
  Shield
} from 'lucide-react';

export function Dashboard() {
  // Developer Note: Real-time surveillance metrics - typically from API
  const stats = [
    {
      title: 'Active Surveillance Alerts',
      value: '247',
      change: '+12%',
      changeType: 'increase' as const,
      icon: AlertTriangle,
      color: 'text-destructive'
    },
    {
      title: 'Companies Under Watch',
      value: '1,342',
      change: '+5%',
      changeType: 'increase' as const,
      icon: Building2,
      color: 'text-primary'
    },
    {
      title: 'Trading Volume (₹Cr)',
      value: '45,672',
      change: '+8.2%',
      changeType: 'increase' as const,
      icon: TrendingUp,
      color: 'text-chart-1'
    },
    {
      title: 'Market Surveillance Score',
      value: '8.7/10',
      change: '+0.3',
      changeType: 'increase' as const,
      icon: Activity,
      color: 'text-chart-2'
    }
  ];

  // Developer Note: Recent alerts data - typically real-time from surveillance system
  const recentAlerts = [
    {
      id: 1,
      company: 'Reliance Industries Ltd',
      symbol: 'RELIANCE',
      alertType: 'Price Manipulation',
      severity: 'High',
      time: '10:45 AM',
      status: 'Active'
    },
    {
      id: 2,
      company: 'HDFC Bank Ltd',
      symbol: 'HDFCBANK',
      alertType: 'Unusual Volume',
      severity: 'Medium',
      time: '09:32 AM',
      status: 'Under Review'
    },
    {
      id: 3,
      company: 'Tata Consultancy Services',
      symbol: 'TCS',
      alertType: 'Insider Trading',
      severity: 'Critical',
      time: '09:15 AM',
      status: 'Investigating'
    },
    {
      id: 4,
      company: 'Infosys Ltd',
      symbol: 'INFY',
      alertType: 'Market Abuse',
      severity: 'High',
      time: '08:47 AM',
      status: 'Active'
    }
  ];

  // Developer Note: Severity color mapping for consistent alert classification
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return 'bg-destructive text-destructive-foreground';
      case 'High':
        return 'bg-orange-500 text-white';
      case 'Medium':
        return 'bg-yellow-500 text-white';
      default:
        return 'bg-secondary text-secondary-foreground';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Developer Info: Header section with consistent spacing */}
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="h-6 w-6 text-primary" />
            <h1 className="text-3xl font-medium leading-tight">Surveillance Dashboard</h1>
          </div>
          <p className="text-sm font-normal leading-normal text-muted-foreground">Real-time market surveillance and monitoring</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" className="text-sm font-medium leading-normal gap-2">
            <Bell className="h-4 w-4" />
            <span className="hidden sm:inline">Notifications</span>
          </Button>
          <Button size="sm" className="text-sm font-medium leading-normal gap-2">
            <Eye className="h-4 w-4" />
            <span className="hidden sm:inline">Live Monitor</span>
          </Button>
        </div>
      </div>

      {/* Developer Info: Statistics grid - 4 column responsive layout with explicit typography */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="p-4">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-0">
              <CardTitle className="text-sm font-medium leading-normal">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent className="p-0 space-y-1">
              <div className="text-2xl font-medium leading-tight">{stat.value}</div>
              <p className="text-xs font-normal leading-normal text-muted-foreground">
                <span className="text-chart-1 font-medium leading-normal">{stat.change}</span> from last period
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Developer Info: Main content area with alerts and quick actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Developer Info: Recent alerts section (2/3 width) */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <CardHeader className="p-0 pb-4">
              <CardTitle className="text-base font-medium leading-tight flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                Recent Surveillance Alerts
              </CardTitle>
              <CardDescription className="text-sm font-normal leading-normal">
                Latest alerts requiring immediate attention
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-4">
                {recentAlerts.map((alert) => (
                  <div key={alert.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium leading-normal">{alert.company}</span>
                        <Badge variant="outline" className="text-xs font-medium leading-normal">{alert.symbol}</Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm font-normal leading-normal text-muted-foreground">
                        <span>{alert.alertType}</span>
                        <span>•</span>
                        <span>{alert.time}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={`${getSeverityColor(alert.severity)} text-xs font-medium leading-normal`}>
                        {alert.severity}
                      </Badge>
                      <Badge variant="outline" className="text-xs font-medium leading-normal">{alert.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-border">
                <Button variant="outline" className="w-full text-sm font-medium leading-normal">
                  View All Alerts
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Developer Info: Sidebar with quick actions and status (1/3 width) */}
        <div className="space-y-6">
          {/* Developer Info: Quick action buttons */}
          <Card className="p-6">
            <CardHeader className="p-0 pb-4">
              <CardTitle className="text-base font-medium leading-tight flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 p-0">
              <Button className="w-full justify-start text-sm font-medium leading-normal gap-2" variant="outline">
                <Building2 className="h-4 w-4" />
                Add Company to Watchlist
              </Button>
              <Button className="w-full justify-start text-sm font-medium leading-normal gap-2" variant="outline">
                <BarChart3 className="h-4 w-4" />
                Generate Report
              </Button>
              <Button className="w-full justify-start text-sm font-medium leading-normal gap-2" variant="outline">
                <AlertTriangle className="h-4 w-4" />
                Create Manual Alert
              </Button>
              <Button className="w-full justify-start text-sm font-medium leading-normal gap-2" variant="outline">
                <Activity className="h-4 w-4" />
                System Health Check
              </Button>
            </CardContent>
          </Card>

          {/* Developer Info: Market and system status monitoring */}
          <Card className="p-6">
            <CardHeader className="p-0 pb-4">
              <CardTitle className="text-base font-medium leading-tight flex items-center gap-2">
                <Activity className="h-5 w-5 text-chart-2" />
                Market Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 p-0">
              <div className="flex items-center justify-between">
                <span className="text-sm font-normal leading-normal">NSE Status</span>
                <Badge className="bg-green-500 text-white text-xs font-medium leading-normal">Active</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-normal leading-normal">BSE Status</span>
                <Badge className="bg-green-500 text-white text-xs font-medium leading-normal">Active</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-normal leading-normal">Surveillance System</span>
                <Badge className="bg-green-500 text-white text-xs font-medium leading-normal">Online</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-normal leading-normal">Data Feed</span>
                <Badge className="bg-green-500 text-white text-xs font-medium leading-normal">Live</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}