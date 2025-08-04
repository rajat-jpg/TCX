/**
 * SCREEN: 2.x.1 (Multi-screen component)
 * COMPONENT: TradingOperations
 * DEPARTMENT: Trading Operations
 * 
 * DESCRIPTION: Trading operations dashboard with order management, execution monitoring, and session control
 * LAST_MODIFIED: 2024-01-31
 * VERSION: 1.2.0
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - ShadCN UI (card, badge, button components)
 * - Lucide React (trading and operational icons)
 * 
 * NOTES:
 * - Multi-view component handling screens 2.1.1 - 2.4.1
 * - Real-time order and execution statistics
 * - Market maker performance monitoring
 * - Trading session management controls
 * - Optimized for high-frequency trading environment
 * - v1.2.0: Fixed layout overlap with proper container structure and explicit typography
 * 
 * SCREEN MAPPING:
 * - 2.1.1: Order Management
 * - 2.2.1: Trade Execution
 * - 2.3.1: Market Making
 * - 2.4.1: Session Control
 */

import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Activity, 
  TrendingUp, 
  BarChart3, 
  Settings,
  Play,
  Pause,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react';

interface TradingOperationsProps {
  activeView: string;
}

export function TradingOperations({ activeView }: TradingOperationsProps) {
  // Developer Note: Screen 2.1.1 - Order Management Dashboard
  const renderOrderManagement = () => (
    <div className="space-y-6">
      {/* Developer Info: Header with session controls */}
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="h-6 w-6 text-primary" />
            <h1 className="text-3xl font-medium leading-tight">Order Management</h1>
          </div>
          <p className="text-sm font-normal leading-normal text-muted-foreground">Manage and monitor trading orders</p>
        </div>
        <Button className="text-sm font-medium leading-normal gap-2 shrink-0">
          <Play className="h-4 w-4" />
          <span className="hidden sm:inline">Start Trading Session</span>
        </Button>
      </div>

      {/* Developer Info: Order statistics grid with explicit typography */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-0">
            <CardTitle className="text-sm font-medium leading-normal">Active Orders</CardTitle>
            <Activity className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent className="p-0 space-y-1">
            <div className="text-2xl font-medium leading-tight">2,847</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              <span className="text-chart-1 font-medium leading-normal">+12%</span> from yesterday
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-0">
            <CardTitle className="text-sm font-medium leading-normal">Executed Today</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent className="p-0 space-y-1">
            <div className="text-2xl font-medium leading-tight">15,230</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              <span className="text-chart-1 font-medium leading-normal">+8%</span> from yesterday
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-0">
            <CardTitle className="text-sm font-medium leading-normal">Pending Orders</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent className="p-0 space-y-1">
            <div className="text-2xl font-medium leading-tight">432</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              <span className="text-destructive font-medium leading-normal">-3%</span> from yesterday
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-0">
            <CardTitle className="text-sm font-medium leading-normal">Failed Orders</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent className="p-0 space-y-1">
            <div className="text-2xl font-medium leading-tight">23</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              <span className="text-chart-1 font-medium leading-normal">-15%</span> from yesterday
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Developer Info: Recent orders table with explicit spacing */}
      <Card className="p-6">
        <CardHeader className="p-0 pb-4">
          <CardTitle className="text-base font-medium leading-tight">Recent Orders</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="space-y-4">
            {[
              { id: 'ORD001', symbol: 'RELIANCE', type: 'BUY', qty: '1000', price: '2,450.50', status: 'Executed', time: '09:15:23' },
              { id: 'ORD002', symbol: 'TCS', type: 'SELL', qty: '500', price: '3,680.25', status: 'Pending', time: '09:14:15' },
              { id: 'ORD003', symbol: 'INFY', type: 'BUY', qty: '750', price: '1,520.80', status: 'Executed', time: '09:13:45' },
            ].map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium leading-normal">{order.id}</span>
                    <Badge variant="outline" className="text-xs font-medium leading-normal">{order.symbol}</Badge>
                    <Badge variant={order.type === 'BUY' ? 'default' : 'secondary'} className="text-xs font-medium leading-normal">{order.type}</Badge>
                  </div>
                  <div className="text-sm font-normal leading-normal text-muted-foreground">
                    Qty: {order.qty} @ ₹{order.price} | {order.time}
                  </div>
                </div>
                <Badge className={`${order.status === 'Executed' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'} text-xs font-medium leading-normal`}>
                  {order.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Developer Note: Screen 2.2.1 - Trade Execution Monitoring
  const renderTradeExecution = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <BarChart3 className="h-6 w-6 text-primary" />
        <h1 className="text-3xl font-medium leading-tight">Trade Execution</h1>
      </div>
      <div>
        <p className="text-sm font-normal leading-normal text-muted-foreground">Monitor trade execution and matching engine</p>
      </div>

      {/* Developer Info: Execution performance metrics with explicit spacing */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <CardHeader className="p-0 pb-4">
            <CardTitle className="text-base font-medium leading-tight">Execution Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 p-0">
            <div className="flex justify-between">
              <span className="text-sm font-normal leading-normal">Average Fill Time</span>
              <span className="text-sm font-medium leading-normal">0.23ms</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-normal leading-normal">Fill Rate</span>
              <span className="text-sm font-medium leading-normal">98.7%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-normal leading-normal">Slippage</span>
              <span className="text-sm font-medium leading-normal">0.02%</span>
            </div>
          </CardContent>
        </Card>

        <Card className="p-6">
          <CardHeader className="p-0 pb-4">
            <CardTitle className="text-base font-medium leading-tight">Market Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 p-0">
            <div className="flex justify-between">
              <span className="text-sm font-normal leading-normal">NSE</span>
              <Badge className="bg-green-500 text-white text-xs font-medium leading-normal">Active</Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-normal leading-normal">BSE</span>
              <Badge className="bg-green-500 text-white text-xs font-medium leading-normal">Active</Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-normal leading-normal">Matching Engine</span>
              <Badge className="bg-green-500 text-white text-xs font-medium leading-normal">Online</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="p-6">
          <CardHeader className="p-0 pb-4">
            <CardTitle className="text-base font-medium leading-tight">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 p-0">
            <Button className="w-full justify-start text-sm font-medium leading-normal gap-2" variant="outline">
              <Pause className="h-4 w-4" />
              Halt Trading
            </Button>
            <Button className="w-full justify-start text-sm font-medium leading-normal gap-2" variant="outline">
              <Settings className="h-4 w-4" />
              Configure Limits
            </Button>
            <Button className="w-full justify-start text-sm font-medium leading-normal gap-2" variant="outline">
              <BarChart3 className="h-4 w-4" />
              View Analytics
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  // Developer Note: Screen 2.3.1 - Market Making Operations
  const renderMarketMaking = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <TrendingUp className="h-6 w-6 text-primary" />
        <h1 className="text-3xl font-medium leading-tight">Market Making</h1>
      </div>
      <div>
        <p className="text-sm font-normal leading-normal text-muted-foreground">Manage market makers and liquidity provision</p>
      </div>

      <Card className="p-6">
        <CardHeader className="p-0 pb-4">
          <CardTitle className="text-base font-medium leading-tight">Market Maker Performance</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="text-center py-8">
            <TrendingUp className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <p className="text-sm font-normal leading-normal text-muted-foreground">Market making dashboard and analytics</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Developer Note: Screen 2.4.1 - Session Control Management
  const renderSessionControl = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <Clock className="h-6 w-6 text-primary" />
        <h1 className="text-3xl font-medium leading-tight">Session Control</h1>
      </div>
      <div>
        <p className="text-sm font-normal leading-normal text-muted-foreground">Control trading sessions and market timings</p>
      </div>

      <Card className="p-6">
        <CardHeader className="p-0 pb-4">
          <CardTitle className="text-base font-medium leading-tight">Trading Sessions</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="text-center py-8">
            <Clock className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <p className="text-sm font-normal leading-normal text-muted-foreground">Session management controls</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Developer Info: Route to appropriate screen based on activeView with proper container
  return (
    <div className="p-6 space-y-6">
      {(() => {
        switch (activeView) {
          case 'orders':         // Screen 2.1.1
            return renderOrderManagement();
          case 'execution':      // Screen 2.2.1
            return renderTradeExecution();
          case 'market-making':  // Screen 2.3.1
            return renderMarketMaking();
          case 'sessions':       // Screen 2.4.1
            return renderSessionControl();
          default:
            return renderOrderManagement();
        }
      })()}
    </div>
  );
}