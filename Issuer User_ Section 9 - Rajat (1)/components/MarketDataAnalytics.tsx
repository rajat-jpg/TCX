/**
 * SCREEN: 3.x.1 (Multi-screen component)
 * COMPONENT: MarketDataAnalytics
 * DEPARTMENT: Market Data & Analytics
 * 
 * DESCRIPTION: Market data feeds monitoring, insights analysis, and analytics tools
 * LAST_MODIFIED: 2024-01-31
 * VERSION: 1.2.0
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - ShadCN UI (card, badge, button components)
 * - Lucide React (data and analytics icons)
 * 
 * NOTES:
 * - Multi-view component handling screens 3.1.1 - 3.4.1
 * - Real-time market data feed monitoring
 * - Advanced market insights and analysis
 * - Price discovery mechanism monitoring
 * - Analytics tools and reporting capabilities
 * - v1.2.0: Fixed layout overlap with proper container structure and explicit typography
 * 
 * SCREEN MAPPING:
 * - 3.1.1: Data Feeds
 * - 3.2.1: Market Insights
 * - 3.3.1: Price Discovery
 * - 3.4.1: Analytics Tools
 */

import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Activity, 
  BarChart3, 
  TrendingUp, 
  Database,
  Wifi,
  Clock,
  Download,
  RefreshCw,
  LineChart
} from 'lucide-react';

interface MarketDataAnalyticsProps {
  activeView: string;
}

export function MarketDataAnalytics({ activeView }: MarketDataAnalyticsProps) {
  // Developer Note: Screen 3.1.1 - Data Feeds Monitoring
  const renderDataFeeds = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Wifi className="h-6 w-6 text-primary" />
            <h1 className="text-3xl font-medium leading-tight">Data Feeds</h1>
          </div>
          <p className="text-sm font-normal leading-normal text-muted-foreground">Monitor real-time market data feeds</p>
        </div>
        <Button className="text-sm font-medium leading-normal gap-2 shrink-0">
          <RefreshCw className="h-4 w-4" />
          <span className="hidden sm:inline">Refresh Feeds</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-0">
            <CardTitle className="text-sm font-medium leading-normal">Active Feeds</CardTitle>
            <Wifi className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent className="p-0 space-y-1">
            <div className="text-2xl font-medium leading-tight">147</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">All feeds operational</p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-0">
            <CardTitle className="text-sm font-medium leading-normal">Messages/Sec</CardTitle>
            <Activity className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent className="p-0 space-y-1">
            <div className="text-2xl font-medium leading-tight">45,230</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">Peak: 67,450</p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-0">
            <CardTitle className="text-sm font-medium leading-normal">Latency</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent className="p-0 space-y-1">
            <div className="text-2xl font-medium leading-tight">0.8ms</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">Average response time</p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-0">
            <CardTitle className="text-sm font-medium leading-normal">Data Volume</CardTitle>
            <Database className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent className="p-0 space-y-1">
            <div className="text-2xl font-medium leading-tight">2.3TB</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">Today's processed data</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <CardHeader className="p-0 pb-4">
            <CardTitle className="text-base font-medium leading-tight">Feed Status</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-4">
              {[
                { name: 'NSE Equity Feed', status: 'Active', latency: '0.5ms', messages: 12540 },
                { name: 'BSE Equity Feed', status: 'Active', latency: '0.7ms', messages: 8930 },
                { name: 'NSE Derivatives', status: 'Active', latency: '0.6ms', messages: 15420 },
                { name: 'Currency Feed', status: 'Active', latency: '0.4ms', messages: 3240 },
                { name: 'Commodity Feed', status: 'Warning', latency: '1.2ms', messages: 2150 },
              ].map((feed) => (
                <div key={feed.name} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <div className="text-sm font-medium leading-normal">{feed.name}</div>
                    <div className="text-sm font-normal leading-normal text-muted-foreground">
                      Latency: {feed.latency} | Messages: {feed.messages.toLocaleString()}/sec
                    </div>
                  </div>
                  <Badge className={`${feed.status === 'Active' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'} text-xs font-medium leading-normal`}>
                    {feed.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="p-6">
          <CardHeader className="p-0 pb-4">
            <CardTitle className="text-base font-medium leading-tight">Feed Analytics</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="text-center py-8">
              <BarChart3 className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <p className="text-sm font-normal leading-normal text-muted-foreground">Real-time feed performance charts</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  // Developer Note: Screen 3.2.1 - Market Insights Analysis
  const renderMarketInsights = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <TrendingUp className="h-6 w-6 text-primary" />
        <h1 className="text-3xl font-medium leading-tight">Market Insights</h1>
      </div>
      <div>
        <p className="text-sm font-normal leading-normal text-muted-foreground">Advanced market analysis and insights</p>
      </div>

      <Card className="p-6">
        <CardHeader className="p-0 pb-4">
          <CardTitle className="text-base font-medium leading-tight">Market Overview</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="text-center py-8">
            <TrendingUp className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <p className="text-sm font-normal leading-normal text-muted-foreground">Market insights and analysis dashboard</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Developer Note: Screen 3.3.1 - Price Discovery Monitoring
  const renderPricing = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <LineChart className="h-6 w-6 text-primary" />
        <h1 className="text-3xl font-medium leading-tight">Price Discovery</h1>
      </div>
      <div>
        <p className="text-sm font-normal leading-normal text-muted-foreground">Monitor price discovery mechanisms</p>
      </div>

      <Card className="p-6">
        <CardHeader className="p-0 pb-4">
          <CardTitle className="text-base font-medium leading-tight">Price Discovery Engine</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="text-center py-8">
            <Database className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <p className="text-sm font-normal leading-normal text-muted-foreground">Price discovery monitoring and controls</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Developer Note: Screen 3.4.1 - Analytics Tools
  const renderAnalytics = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <BarChart3 className="h-6 w-6 text-primary" />
        <h1 className="text-3xl font-medium leading-tight">Analytics Tools</h1>
      </div>
      <div>
        <p className="text-sm font-normal leading-normal text-muted-foreground">Advanced analytics and reporting tools</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <CardHeader className="p-0 pb-4">
            <CardTitle className="text-base font-medium leading-tight">Data Export</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 p-0">
            <Button className="w-full justify-start text-sm font-medium leading-normal gap-2" variant="outline">
              <Download className="h-4 w-4" />
              Export Market Data
            </Button>
            <Button className="w-full justify-start text-sm font-medium leading-normal gap-2" variant="outline">
              <BarChart3 className="h-4 w-4" />
              Generate Reports
            </Button>
          </CardContent>
        </Card>

        <Card className="p-6">
          <CardHeader className="p-0 pb-4">
            <CardTitle className="text-base font-medium leading-tight">Real-time Analytics</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="text-center py-4">
              <Activity className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm font-normal leading-normal text-muted-foreground">Live analytics dashboard</p>
            </div>
          </CardContent>
        </Card>

        <Card className="p-6">
          <CardHeader className="p-0 pb-4">
            <CardTitle className="text-base font-medium leading-tight">Historical Analysis</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="text-center py-4">
              <Database className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm font-normal leading-normal text-muted-foreground">Historical data analysis</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  // Developer Info: Route to appropriate screen based on activeView with proper container
  return (
    <div className="p-6 space-y-6">
      {(() => {
        switch (activeView) {
          case 'feeds':        // Screen 3.1.1
            return renderDataFeeds();
          case 'insights':     // Screen 3.2.1
            return renderMarketInsights();
          case 'pricing':      // Screen 3.3.1
            return renderPricing();
          case 'analytics':    // Screen 3.4.1
            return renderAnalytics();
          default:
            return renderDataFeeds();
        }
      })()}
    </div>
  );
}