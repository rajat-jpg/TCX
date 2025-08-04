import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  DollarSign, 
  BarChart3,
  AlertTriangle,
  Clock,
  Users
} from 'lucide-react';

export function TradingMonitoring() {
  const tradingMetrics = [
    {
      title: 'Total Volume Today',
      value: '₹45,672 Cr',
      change: '+8.2%',
      icon: BarChart3,
      color: 'text-blue-500'
    },
    {
      title: 'Suspicious Trades',
      value: '127',
      change: '+15%',
      icon: AlertTriangle,
      color: 'text-red-500'
    },
    {
      title: 'Active Traders',
      value: '2,34,567',
      change: '+3.1%',
      icon: Users,
      color: 'text-green-500'
    },
    {
      title: 'Market Alerts',
      value: '42',
      change: '+7%',
      icon: Activity,
      color: 'text-orange-500'
    }
  ];

  const recentTrades = [
    {
      id: 1,
      timestamp: '10:45:32',
      symbol: 'RELIANCE',
      type: 'BUY',
      quantity: '10,000',
      price: '₹2,847.50',
      value: '₹2.85 Cr',
      flag: 'High Volume',
      risk: 'Medium'
    },
    {
      id: 2,
      timestamp: '10:44:15',
      symbol: 'TCS',
      type: 'SELL',
      quantity: '5,000',
      price: '₹3,892.40',
      value: '₹1.95 Cr',
      flag: 'Price Impact',
      risk: 'High'
    },
    {
      id: 3,
      timestamp: '10:43:48',
      symbol: 'HDFCBANK',
      type: 'BUY',
      quantity: '15,000',
      price: '₹1,534.75',
      value: '₹2.30 Cr',
      flag: 'Unusual Time',
      risk: 'Low'
    },
    {
      id: 4,
      timestamp: '10:42:22',
      symbol: 'INFY',
      type: 'SELL',
      quantity: '8,000',
      price: '₹1,642.30',
      value: '₹1.31 Cr',
      flag: 'Block Deal',
      risk: 'Medium'
    }
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'High':
        return 'bg-red-500 text-white';
      case 'Medium':
        return 'bg-orange-500 text-white';
      case 'Low':
        return 'bg-green-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Trading Monitoring</h1>
          <p className="text-muted-foreground">Real-time trading activity surveillance</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Clock className="h-4 w-4 mr-2" />
            Live Feed
          </Button>
          <Button>
            <Activity className="h-4 w-4 mr-2" />
            Trading Dashboard
          </Button>
        </div>
      </div>

      {/* Trading Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tradingMetrics.map((metric, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <metric.icon className={`h-4 w-4 ${metric.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">{metric.change}</span> from yesterday
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Trading Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Suspicious Trades */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-500" />
                Flagged Trades
              </CardTitle>
              <CardDescription>
                Recent trades requiring surveillance attention
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTrades.map((trade) => (
                  <div key={trade.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{trade.symbol}</span>
                        <Badge variant={trade.type === 'BUY' ? 'default' : 'secondary'}>
                          {trade.type}
                        </Badge>
                        <span className="text-sm text-muted-foreground">{trade.timestamp}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>Qty: {trade.quantity}</span>
                        <span>Price: {trade.price}</span>
                        <span>Value: {trade.value}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{trade.flag}</Badge>
                      <Badge className={getRiskColor(trade.risk)}>
                        {trade.risk}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-border">
                <Button variant="outline" className="w-full">
                  View All Flagged Trades
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Market Status & Quick Stats */}
        <div className="space-y-6">
          {/* Market Status */}
          <Card>
            <CardHeader>
              <CardTitle>Market Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">NSE Trading</span>
                <Badge className="bg-green-500 text-white">Open</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">BSE Trading</span>
                <Badge className="bg-green-500 text-white">Open</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Surveillance Engine</span>
                <Badge className="bg-green-500 text-white">Active</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Alert System</span>
                <Badge className="bg-green-500 text-white">Online</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full justify-start" variant="outline">
                <BarChart3 className="h-4 w-4 mr-2" />
                Trade Analysis
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <AlertTriangle className="h-4 w-4 mr-2" />
                Create Alert Rule
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Activity className="h-4 w-4 mr-2" />
                Monitor Specific Stock
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <TrendingUp className="h-4 w-4 mr-2" />
                Pattern Detection
              </Button>
            </CardContent>
          </Card>

          {/* Top Movers */}
          <Card>
            <CardHeader>
              <CardTitle>Top Movers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-sm">RELIANCE</span>
                </div>
                <span className="text-green-600 text-sm">+2.8%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-sm">TCS</span>
                </div>
                <span className="text-green-600 text-sm">+2.1%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-red-500" />
                  <span className="text-sm">HDFCBANK</span>
                </div>
                <span className="text-red-600 text-sm">-1.2%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-red-500" />
                  <span className="text-sm">ITC</span>
                </div>
                <span className="text-red-600 text-sm">-0.8%</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}