/**
 * SCREEN: 9.x.x
 * COMPONENT: PostListing (Trading Commencement & Ongoing Compliance)
 * DEPARTMENT: Post-Listing & Analytics
 * 
 * DESCRIPTION: Post-IPO operations including trading commencement and compliance calendar
 * LAST_MODIFIED: 2025-08-01
 * VERSION: 2.3.0
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - ShadCN UI (cards, badges, buttons, tables, calendar)
 * - Lucide React (icons)
 * - React (useState hook)
 * 
 * NOTES:
 * - Handles post-listing operations (trading, performance, compliance)
 * - v2.2.0: Removed Quarterly Results Filing to separate component (9.4.x)
 * - v2.3.0: Removed Investor Relations section (9.5.x)
 * - Screen 9.1.1: Trading commencement
 * - Screen 9.2.1: Market performance
 * - Screen 9.3.1: Ongoing compliance calendar
 * - Includes compliance drafting interface similar to DRHP Editor (4.1.1)
 * - Calendar-based compliance tracking for monthly view
 * - "Start Compliance" functionality for document drafting
 * - Explicit typography and spacing overrides per guidelines
 */

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { 
  Rocket, 
  TrendingUp, 
  Shield, 
  Users,
  CheckCircle,
  Clock,
  AlertTriangle,
  Building2,
  Calendar as CalendarIcon,
  Phone,
  Mail,
  FileText,
  Activity,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Plus,
  Edit3,
  Send,
  Save,
  Eye,
  X,
  Lightbulb,
  Crown,
  Search,
  ThumbsUp,
  ThumbsDown,
  Info,
  TrendingDown,
  Download,
  Upload,
  Share,
  Database,
  Calculator,
  Scale,
  Presentation,
  Video,
  Archive,
  Receipt
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { Checkbox } from "./ui/checkbox";
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

interface PostListingProps {
  activeView: string;
}

export function PostListing({ activeView }: PostListingProps) {
  const renderActiveView = () => {
    switch (activeView) {
      case 'trading':
        return <TradingCommencementView />;
      case 'performance':
        return <MarketPerformanceView />;
      case 'ongoing':
        return <OngoingComplianceView />;
      case 'compliance':
        return <ComplianceManagementView />;

      default:
        return <TradingCommencementView />;
    }
  };

  return renderActiveView();
}

function TradingCommencementView() {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header Section */}
      <div className="space-y-2">
        <h1 className="text-2xl font-medium leading-tight text-foreground">
          Trading Commencement
        </h1>
        <p className="text-sm font-normal leading-normal text-muted-foreground">
          Manage the transition from allocation to live trading on stock exchanges
        </p>
      </div>

      {/* Trading Status Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              Trading Status
            </CardTitle>
            <Rocket className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-medium leading-tight text-green-600">Live</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              NSE & BSE active
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              First Day Close
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-medium leading-tight text-blue-600">₹1,250</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              +25% from issue price
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              Trading Volume
            </CardTitle>
            <Activity className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-medium leading-tight text-purple-600">2.5M</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              Shares traded Day 1
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              Market Cap
            </CardTitle>
            <Building2 className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-medium leading-tight text-orange-600">₹5,000Cr</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              Current valuation
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Trading Timeline */}
      <Card className="p-4">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-medium leading-normal">
            Trading Commencement Timeline
          </CardTitle>
          <CardDescription className="text-sm font-normal leading-normal">
            Key milestones in the transition to live trading
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {[
              { title: "Final Allocation Completed", date: "Mar 15, 2025", status: "completed" },
              { title: "Listing Application Submitted", date: "Mar 18, 2025", status: "completed" },
              { title: "Trading Symbol Assigned", date: "Mar 20, 2025", status: "completed" },
              { title: "Market Making Arrangements", date: "Mar 21, 2025", status: "completed" },
              { title: "Trading Commencement", date: "Mar 22, 2025", status: "completed" },
              { title: "First Settlement Cycle", date: "Mar 25, 2025", status: "in-progress" },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {item.status === 'completed' ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <Clock className="h-4 w-4 text-orange-600" />
                  )}
                  <span className="text-sm font-normal leading-normal">{item.title}</span>
                </div>
                <span className="text-xs font-normal leading-normal text-muted-foreground">
                  {item.date}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function MarketPerformanceView() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('1D');

  // Mock stock price data
  const stockData = [
    { time: '09:15', price: 317.80 },
    { time: '09:30', price: 320.45 },
    { time: '09:45', price: 325.60 },
    { time: '10:00', price: 330.25 },
    { time: '10:15', price: 335.80 },
    { time: '10:30', price: 340.15 },
    { time: '10:45', price: 345.90 },
    { time: '11:00', price: 350.25 },
    { time: '11:15', price: 355.60 },
    { time: '11:30', price: 360.45 },
    { time: '11:45', price: 362.05 },
  ];

  const timeframes = ['1D', '1W', '1M', '3M', '6M', '1Y', '3Y', '5Y', 'All'];

  const currentPrice = 362.05;
  const previousClose = 317.90;
  const priceChange = currentPrice - previousClose;
  const percentChange = ((priceChange / previousClose) * 100);
  const isPositive = priceChange >= 0;

  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header Section */}
      <div className="space-y-2">
        <h1 className="text-2xl font-medium leading-tight text-foreground">
          Market Performance
        </h1>
        <p className="text-sm font-normal leading-normal text-muted-foreground">
          Track your company's stock performance since listing
        </p>
      </div>

      {/* Stock Price Chart */}
      <Card className="p-6">
        {/* Chart Header */}
        <div className="space-y-4 mb-6">
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-medium leading-tight text-foreground">
              ₹{currentPrice.toFixed(2)}
            </span>
            <span className={`text-base font-medium leading-normal ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {isPositive ? '+' : ''}{priceChange.toFixed(2)} ({percentChange.toFixed(2)}%) 1D
            </span>
          </div>
          <div className="text-sm font-normal leading-normal text-muted-foreground">
            ₹356.00 10:51 AM
          </div>
        </div>

        {/* Chart */}
        <div className="h-80 w-full mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={stockData}>
              <XAxis 
                dataKey="time" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#717182' }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#717182' }}
                domain={['dataMin - 5', 'dataMax + 5']}
              />
              <Line 
                type="monotone" 
                dataKey="price" 
                stroke="#22c55e" 
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: '#22c55e' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Chart Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Badge variant="outline" className="text-xs font-medium leading-normal">
              NSE
            </Badge>
          </div>
          
          <div className="flex items-center gap-2">
            {timeframes.map((timeframe) => (
              <Button
                key={timeframe}
                variant={selectedTimeframe === timeframe ? "default" : "ghost"}
                size="sm"
                onClick={() => setSelectedTimeframe(timeframe)}
                className="text-xs font-medium leading-normal h-8 px-3"
              >
                {timeframe}
              </Button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="text-xs font-medium leading-normal gap-1">
              <BarChart3 className="h-3 w-3" />
              Terminal
            </Button>
          </div>
        </div>
      </Card>

      {/* Performance Metrics */}
      <Card className="p-6">
        <div className="space-y-6">
          {/* Performance Header */}
          <div className="flex items-center gap-2">
            <h3 className="text-base font-medium leading-normal text-foreground">Performance</h3>
            <Info className="h-4 w-4 text-muted-foreground" />
          </div>

          {/* Price Ranges */}
          <div className="space-y-6">
            {/* Today's Range */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-normal leading-normal text-muted-foreground">Today's Low</p>
                  <p className="text-base font-medium leading-normal text-foreground">317.05</p>
                </div>
                <div className="space-y-1 text-right">
                  <p className="text-sm font-normal leading-normal text-muted-foreground">Today's High</p>
                  <p className="text-base font-medium leading-normal text-foreground">374.00</p>
                </div>
              </div>
              <div className="relative h-2 bg-gray-200 rounded-full">
                <div className="absolute h-2 bg-gradient-to-r from-red-400 to-green-500 rounded-full" style={{ width: '75%' }}></div>
                <div className="absolute h-3 w-3 bg-gray-600 rounded-full" style={{ left: '75%', top: '-2px', transform: 'translateX(-50%)' }}></div>
              </div>
            </div>

            {/* 52W Range */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-normal leading-normal text-muted-foreground">52W Low</p>
                  <p className="text-base font-medium leading-normal text-foreground">209.84</p>
                </div>
                <div className="space-y-1 text-right">
                  <p className="text-sm font-normal leading-normal text-muted-foreground">52W High</p>
                  <p className="text-base font-medium leading-normal text-foreground">462.40</p>
                </div>
              </div>
              <div className="relative h-2 bg-gray-200 rounded-full">
                <div className="absolute h-2 bg-gradient-to-r from-red-400 to-green-500 rounded-full" style={{ width: '60%' }}></div>
                <div className="absolute h-3 w-3 bg-gray-600 rounded-full" style={{ left: '60%', top: '-2px', transform: 'translateX(-50%)' }}></div>
              </div>
            </div>
          </div>

          {/* Trading Metrics Grid */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-6">
            <div className="space-y-1">
              <p className="text-sm font-normal leading-normal text-muted-foreground">Open</p>
              <p className="text-base font-medium leading-normal text-foreground">317.80</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-normal leading-normal text-muted-foreground">Prev. Close</p>
              <p className="text-base font-medium leading-normal text-foreground">317.90</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-normal leading-normal text-muted-foreground">Volume</p>
              <p className="text-base font-medium leading-normal text-foreground">2,33,28,878</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-normal leading-normal text-muted-foreground">Total traded value</p>
              <p className="text-base font-medium leading-normal text-foreground">845 Cr</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-normal leading-normal text-muted-foreground">Upper Circuit</p>
              <p className="text-base font-medium leading-normal text-foreground">434.45</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-normal leading-normal text-muted-foreground">Lower Circuit</p>
              <p className="text-base font-medium leading-normal text-foreground">289.65</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function OngoingComplianceView() {
  const [activeCompliance, setActiveCompliance] = useState<string | null>(null);
  const [isDrafting, setIsDrafting] = useState(false);
  const [draftContent, setDraftContent] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCalls, setActiveCalls] = useState<string[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  // Mock compliance data with dates
  const complianceItems = [
    { 
      id: '1',
      title: "Board Meeting Minutes", 
      dueDate: "2025-08-05", 
      status: "draft",
      type: "governance",
      description: "Board meeting minutes for quarterly review meeting",
      priority: "medium",
      category: "compliance"
    },
    { 
      id: '2',
      title: "Price Sensitive Information Disclosure", 
      dueDate: "2025-08-08", 
      status: "completed",
      type: "disclosure",
      description: "Disclosure regarding new product launch",
      priority: "medium",
      category: "compliance"
    },
    { 
      id: '3',
      title: "Related Party Transactions Report", 
      dueDate: "2025-08-12", 
      status: "in-review",
      type: "governance",
      description: "Quarterly related party transactions disclosure",
      priority: "high",
      category: "compliance"
    },
    { 
      id: '4',
      title: "Annual Compliance Certificate", 
      dueDate: "2025-08-20", 
      status: "pending",
      type: "regulatory",
      description: "Annual compliance certificate submission to SEBI",
      priority: "high",
      category: "compliance"
    },
    { 
      id: '5',
      title: "Q1 Earnings Call", 
      dueDate: "2025-08-20", 
      status: "upcoming",
      type: "earnings",
      description: "Quarterly earnings conference call with analysts and investors",
      priority: "high",
      category: "investor"
    },
    { 
      id: '6',
      title: "Shareholding Pattern Report", 
      dueDate: "2025-08-25", 
      status: "upcoming",
      type: "financial",
      description: "Monthly shareholding pattern submission",
      priority: "medium",
      category: "compliance"
    },
    { 
      id: '7',
      title: "Investor Conference", 
      dueDate: "2025-08-25", 
      status: "upcoming",
      type: "conference",
      description: "Annual investor conference presentation",
      priority: "medium",
      category: "investor"
    },
    { 
      id: '8',
      title: "Annual General Meeting", 
      dueDate: "2025-09-15", 
      status: "upcoming",
      type: "meeting",
      description: "Annual general meeting with shareholders",
      priority: "high",
      category: "investor"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-50 border-green-200';
      case 'in-review': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'draft': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'upcoming': return 'text-purple-600 bg-purple-50 border-purple-200';
      case 'pending': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-orange-600';
      case 'low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  const startCompliance = (complianceId: string) => {
    setActiveCompliance(complianceId);
    setIsDrafting(true);
    const compliance = complianceItems.find(item => item.id === complianceId);
    if (compliance) {
      setDraftContent(`[Draft for ${compliance.title}]\n\n${compliance.description}\n\nDraft content will be created here...`);
    }
  };

  const startInvestorCall = (itemId: string) => {
    const item = complianceItems.find(item => item.id === itemId);
    if (item) {
      // Add this item to active calls
      setActiveCalls(prev => [...prev, itemId]);
      
      // In a real implementation, this would:
      // 1. Start the platform's call recording system
      // 2. Set up AI transcript generation
      // 3. Create a compliance document template
      // 4. Send notifications to participants
      
      alert(`Starting recorded call for: ${item.title}\n\nFeatures enabled:\n• AI transcript recording\n• Automatic compliance generation\n• Company secretary approval workflow\n• Secure call recording storage\n• Real-time compliance monitoring`);
      
      // Update the item status to indicate call is in progress
      // This would typically update the backend state
      console.log(`Call started for ${item.title} - AI recording and compliance generation activated`);
    }
  };

  const closeDrafting = () => {
    setIsDrafting(false);
    setActiveCompliance(null);
    setDraftContent('');
  };

  // Render unique compliance screen based on type
  const renderUniqueComplianceScreen = (complianceItem: any, onClose: () => void) => {
    if (!complianceItem) return null;

    switch (complianceItem.type) {
      case 'governance':
        return <GovernanceComplianceScreen complianceItem={complianceItem} onClose={onClose} />;
      case 'disclosure':
        return <DisclosureComplianceScreen complianceItem={complianceItem} onClose={onClose} />;
      case 'regulatory':
        return <RegulatoryComplianceScreen complianceItem={complianceItem} onClose={onClose} />;
      case 'financial':
        return <FinancialComplianceScreen complianceItem={complianceItem} onClose={onClose} />;
      case 'earnings':
        return <EarningsComplianceScreen complianceItem={complianceItem} onClose={onClose} />;
      case 'conference':
        return <ConferenceComplianceScreen complianceItem={complianceItem} onClose={onClose} />;
      case 'meeting':
        return <MeetingComplianceScreen complianceItem={complianceItem} onClose={onClose} />;
      default:
        return <DefaultComplianceScreen complianceItem={complianceItem} onClose={onClose} />;
    }
  };

  // Filter and sort items
  const sortedItems = complianceItems
    .filter(item => {
      // Apply text search filter
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.type.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Apply type filter
      const matchesFilter = selectedFilter === 'all' || item.type === selectedFilter;
      
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

  if (isDrafting) {
    const activeComplianceItem = complianceItems.find(item => item.id === activeCompliance);
    
    // Render unique screen based on compliance type
    return renderUniqueComplianceScreen(activeComplianceItem, closeDrafting);
  }

  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header Section */}
      <div className="space-y-2">
        <h1 className="text-2xl font-medium leading-tight text-foreground">
          Ongoing Compliance
        </h1>
        <p className="text-sm font-normal leading-normal text-muted-foreground">
          Track and manage upcoming compliance requirements and regulatory events
        </p>
      </div>

      {/* Type Filter */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Label htmlFor="compliance-filter" className="text-sm font-medium leading-normal text-foreground">
            Filter by Type:
          </Label>
          <Select value={selectedFilter} onValueChange={setSelectedFilter}>
            <SelectTrigger className="w-48 text-sm font-normal leading-normal">
              <SelectValue placeholder="Select compliance type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all" className="text-sm font-normal leading-normal">All Types</SelectItem>
              <SelectItem value="governance" className="text-sm font-normal leading-normal">Governance</SelectItem>
              <SelectItem value="disclosure" className="text-sm font-normal leading-normal">Disclosure</SelectItem>
              <SelectItem value="regulatory" className="text-sm font-normal leading-normal">Regulatory</SelectItem>
              <SelectItem value="financial" className="text-sm font-normal leading-normal">Financial</SelectItem>
              <SelectItem value="earnings" className="text-sm font-normal leading-normal">Earnings</SelectItem>
              <SelectItem value="conference" className="text-sm font-normal leading-normal">Conference</SelectItem>
              <SelectItem value="meeting" className="text-sm font-normal leading-normal">Meeting</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs font-medium leading-normal">
            {sortedItems.length} of {complianceItems.length} items
          </Badge>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search compliance items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 text-sm font-normal leading-normal"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => {
              setSearchTerm('');
              setSelectedFilter('all');
            }}
            className="text-xs font-medium leading-normal gap-1"
          >
            <X className="h-3 w-3" />
            Clear Filters
          </Button>
        </div>
      </div>

      {/* Compliance Items List - Row Format */}
      <div className="space-y-4">
        {sortedItems.map((item) => {
          const daysUntilDue = Math.ceil((new Date(item.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
          const isOverdue = daysUntilDue < 0;
          const isDueSoon = daysUntilDue <= 7 && daysUntilDue >= 0;

          return (
            <Card key={item.id} className="p-0 overflow-hidden hover:shadow-md transition-shadow duration-200">
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-3">
                    {/* Title and Status Row */}
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-base font-medium leading-normal text-foreground">
                        {item.title}
                      </h3>
                      <Badge className={`text-xs font-medium leading-normal ${getStatusColor(item.status)}`}>
                        {item.status}
                      </Badge>
                      <Badge variant="outline" className="text-xs font-medium leading-normal">
                        {item.type}
                      </Badge>
                      {item.category === 'investor' && (
                        <Badge variant="secondary" className="text-xs font-medium leading-normal bg-teal-100 text-teal-700 border-teal-200">
                          Investor Relations
                        </Badge>
                      )}
                      {activeCalls.includes(item.id) && (
                        <Badge className="text-xs font-medium leading-normal bg-red-600 text-white border-red-600 animate-pulse">
                          🔴 Recording
                        </Badge>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-sm font-normal leading-normal text-muted-foreground">
                      {item.description}
                    </p>

                    {/* Date and Priority Row */}
                    <div className="flex items-center gap-6 text-sm font-normal leading-normal">
                      <div className="flex items-center gap-2">
                        <CalendarIcon className="h-4 w-4" />
                        <span className={`${isOverdue ? 'text-red-600 font-medium' : isDueSoon ? 'text-orange-600 font-medium' : ''}`}>
                          Due: {new Date(item.dueDate).toLocaleDateString('en-US', { 
                            weekday: 'short', 
                            month: 'short', 
                            day: 'numeric', 
                            year: 'numeric' 
                          })}
                        </span>
                        {isOverdue && (
                          <Badge variant="destructive" className="text-xs font-medium leading-normal">
                            Overdue
                          </Badge>
                        )}
                        {isDueSoon && !isOverdue && (
                          <Badge variant="secondary" className="text-xs font-medium leading-normal bg-orange-100 text-orange-700 border-orange-200">
                            Due Soon
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <AlertTriangle className={`h-4 w-4 ${getPriorityColor(item.priority)}`} />
                        <span className={getPriorityColor(item.priority)}>
                          {item.priority.charAt(0).toUpperCase() + item.priority.slice(1)} Priority
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 ml-4">
                    {item.category === 'compliance' && (item.status === 'draft' || item.status === 'pending' || item.status === 'upcoming') && (
                      <Button
                        size="sm"
                        onClick={() => startCompliance(item.id)}
                        className="text-xs font-medium leading-normal gap-1"
                      >
                        <Edit3 className="h-3 w-3" />
                        Start Compliance
                      </Button>
                    )}
                    {item.status === 'in-review' && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs font-medium leading-normal gap-1"
                      >
                        <Eye className="h-3 w-3" />
                        Review
                      </Button>
                    )}
                    {item.status === 'completed' && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs font-medium leading-normal gap-1"
                      >
                        <Eye className="h-3 w-3" />
                        View
                      </Button>
                    )}
                    {item.category === 'investor' && item.status === 'upcoming' && ['earnings', 'conference', 'meeting'].includes(item.type) && (
                      activeCalls.includes(item.id) ? (
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => setActiveCalls(prev => prev.filter(id => id !== item.id))}
                          className="text-xs font-medium leading-normal gap-1"
                        >
                          <Phone className="h-3 w-3" />
                          End Call
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          onClick={() => startInvestorCall(item.id)}
                          className="text-xs font-medium leading-normal gap-1 bg-teal-600 hover:bg-teal-700 text-white"
                        >
                          <Phone className="h-3 w-3" />
                          Start Call
                        </Button>
                      )
                    )}
                    {item.category === 'investor' && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs font-medium leading-normal gap-1"
                      >
                        <Users className="h-3 w-3" />
                        Manage
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Summary Footer */}
      <Card className="p-4 bg-muted/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6 text-sm font-normal leading-normal">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-red-500"></div>
              <span>
                {sortedItems.filter(item => {
                  const daysUntilDue = Math.ceil((new Date(item.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                  return daysUntilDue < 0;
                }).length} Overdue
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-orange-500"></div>
              <span>
                {sortedItems.filter(item => {
                  const daysUntilDue = Math.ceil((new Date(item.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                  return daysUntilDue <= 7 && daysUntilDue >= 0;
                }).length} Due This Week
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500"></div>
              <span>
                {sortedItems.filter(item => item.status === 'completed').length} Completed
              </span>
            </div>
            {selectedFilter !== 'all' && (
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                <span>
                  Filtered by: {selectedFilter.charAt(0).toUpperCase() + selectedFilter.slice(1)}
                </span>
              </div>
            )}
          </div>
          <Button variant="outline" size="sm" className="text-xs font-medium leading-normal gap-1">
            <FileText className="h-3 w-3" />
            Export Report
          </Button>
        </div>
      </Card>
    </div>
  );
}

// Screen 9.3.1 - Simplified Compliance Management View (without Quarterly Results)
function ComplianceManagementView() {
  const [selectedCompliance, setSelectedCompliance] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const complianceItems = [
    {
      id: 'annual-report',
      title: 'Annual Report Filing',
      description: 'Submit comprehensive annual report for FY24',
      type: 'regulatory',
      status: 'completed',
      dueDate: '2025-07-30',
      priority: 'high',
      submittedBy: 'John Doe',
      submittedDate: '2025-07-28'
    },
    {
      id: 'corporate-governance',
      title: 'Corporate Governance Report',
      description: 'Submit corporate governance compliance report',
      type: 'governance',
      status: 'in-progress',
      dueDate: '2025-08-20',
      priority: 'medium',
      submittedBy: null,
      submittedDate: null
    },
    {
      id: 'investor-grievance',
      title: 'Investor Grievance Report',
      description: 'Submit quarterly investor grievance summary',
      type: 'investor',
      status: 'upcoming',
      dueDate: '2025-08-10',
      priority: 'medium',
      submittedBy: null,
      submittedDate: null
    },
    {
      id: 'shareholding-pattern',
      title: 'Shareholding Pattern',
      description: 'Submit updated shareholding pattern disclosure',
      type: 'disclosure',
      status: 'upcoming',
      dueDate: '2025-08-25',
      priority: 'high',
      submittedBy: null,
      submittedDate: null
    },
    {
      id: 'related-party',
      title: 'Related Party Transactions',
      description: 'Submit related party transactions disclosure',
      type: 'disclosure',
      status: 'completed',
      dueDate: '2025-07-15',
      priority: 'medium',
      submittedBy: 'Jane Smith',
      submittedDate: '2025-07-14'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-50 border-green-200';
      case 'in-review': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'draft': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'upcoming': return 'text-purple-600 bg-purple-50 border-purple-200';
      case 'pending': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  // Filter compliance items based on search
  const filteredCompliance = complianceItems.filter(item =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-1 h-screen overflow-hidden">
      {/* Main Compliance List */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-border bg-background px-6 py-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="h-6 w-6 text-primary" />
              <div>
                <h1 className="text-lg font-medium leading-normal text-foreground">
                  Compliance Management
                </h1>
                <p className="text-sm font-normal leading-normal text-muted-foreground">
                  Post-listing compliance filings and regulatory requirements
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="text-sm font-medium leading-normal gap-2">
                <Plus className="h-4 w-4" />
                New Filing
              </Button>
              <Button size="sm" className="text-sm font-medium leading-normal gap-2">
                <FileText className="h-4 w-4" />
                Generate Report
              </Button>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search compliance items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 text-sm font-normal leading-normal"
              />
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs font-medium leading-normal">
                {filteredCompliance.length} items
              </Badge>
            </div>
          </div>
        </div>

        {/* Compliance Items List */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-4">
            {filteredCompliance.map((item) => (
              <Card key={item.id} className="p-0 overflow-hidden hover:shadow-md transition-shadow duration-200">
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3">
                        <h3 className="text-base font-medium leading-normal text-foreground">
                          {item.title}
                        </h3>
                        <Badge className={`text-xs font-medium leading-normal ${getStatusColor(item.status)}`}>
                          {item.status}
                        </Badge>
                        <Badge variant="outline" className="text-xs font-medium leading-normal">
                          {item.type}
                        </Badge>
                      </div>
                      <p className="text-sm font-normal leading-normal text-muted-foreground">
                        {item.description}
                      </p>
                      <div className="flex items-center gap-4 text-sm font-normal leading-normal">
                        <div className="flex items-center gap-1">
                          <CalendarIcon className="h-4 w-4" />
                          <span>Due: {item.dueDate}</span>
                        </div>
                        {item.submittedBy && (
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            <span>By: {item.submittedBy}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.status === 'upcoming' && (
                        <Button
                          size="sm"
                          className="text-xs font-medium leading-normal gap-1"
                        >
                          <BarChart3 className="h-3 w-3" />
                          Start Filing
                        </Button>
                      )}
                      {item.status === 'in-progress' && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs font-medium leading-normal gap-1"
                        >
                          <Edit3 className="h-3 w-3" />
                          Continue
                        </Button>
                      )}
                      {item.status === 'completed' && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs font-medium leading-normal gap-1"
                        >
                          <Eye className="h-3 w-3" />
                          View
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Compliance Details Sidebar */}
      <div className="w-80 border-l border-border bg-muted/30 flex flex-col">
        <div className="p-4 border-b border-border">
          <h3 className="text-sm font-medium leading-normal text-foreground">
            Compliance Overview
          </h3>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-6">
            {/* Status Summary */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium leading-normal text-foreground">Status Summary</h4>
              <div className="space-y-2">
                {[
                  { status: 'completed', count: 2, color: 'bg-green-500' },
                  { status: 'in-progress', count: 1, color: 'bg-orange-500' },
                  { status: 'upcoming', count: 2, color: 'bg-blue-500' }
                ].map((stat) => (
                  <div key={stat.status} className="flex items-center justify-between p-2 rounded bg-background">
                    <div className="flex items-center gap-2">
                      <div className={`h-2 w-2 rounded-full ${stat.color}`}></div>
                      <span className="text-sm font-normal leading-normal capitalize">{stat.status}</span>
                    </div>
                    <Badge variant="secondary" className="text-xs font-medium leading-normal">
                      {stat.count}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Deadlines */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium leading-normal text-foreground">Upcoming Deadlines</h4>
              <div className="space-y-2">
                {complianceItems
                  .filter(item => item.status === 'upcoming')
                  .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
                  .slice(0, 3)
                  .map((item) => (
                    <div key={item.id} className="p-2 rounded bg-background space-y-1">
                      <p className="text-sm font-medium leading-normal">{item.title}</p>
                      <p className="text-xs font-normal leading-normal text-muted-foreground">
                        Due: {item.dueDate}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}

// UNIQUE COMPLIANCE SCREENS (9.3.1.x - Different screens for each compliance type)

// Screen 9.3.1.1 - Governance Compliance (Board Meetings, Related Party Transactions)
function GovernanceComplianceScreen({ complianceItem, onClose }: { complianceItem: any, onClose: () => void }) {
  const [meetingData, setMeetingData] = useState({
    meetingDate: '2025-08-05',
    meetingTime: '10:00',
    venue: 'Board Room, TechCorp Solutions',
    chairperson: 'John Smith',
    attendees: [],
    agenda: '',
    resolutions: [],
    relatedPartyTransactions: []
  });

  return (
    <div className="flex flex-1 h-screen overflow-hidden">
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-border bg-background px-6 py-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Scale className="h-6 w-6 text-purple-600" />
              <div>
                <h1 className="text-lg font-medium leading-normal text-foreground">
                  {complianceItem.title}
                </h1>
                <p className="text-sm font-normal leading-normal text-muted-foreground">
                  Board Meeting Minutes & Governance Documentation
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="text-xs font-medium leading-normal gap-1">
                <Save className="h-3 w-3" />
                Save Draft
              </Button>
              <Button size="sm" className="text-xs font-medium leading-normal gap-1">
                <Send className="h-3 w-3" />
                Submit for Review
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Meeting Information */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  Meeting Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Meeting Date</Label>
                    <Input 
                      type="date" 
                      value={meetingData.meetingDate}
                      onChange={(e) => setMeetingData({...meetingData, meetingDate: e.target.value})}
                      className="text-sm font-normal leading-normal"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Meeting Time</Label>
                    <Input 
                      type="time" 
                      value={meetingData.meetingTime}
                      onChange={(e) => setMeetingData({...meetingData, meetingTime: e.target.value})}
                      className="text-sm font-normal leading-normal"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Venue</Label>
                    <Input 
                      value={meetingData.venue}
                      onChange={(e) => setMeetingData({...meetingData, venue: e.target.value})}
                      className="text-sm font-normal leading-normal"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Chairperson</Label>
                    <Select>
                      <SelectTrigger className="text-sm font-normal leading-normal">
                        <SelectValue placeholder="Select chairperson" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="john-smith" className="text-sm font-normal leading-normal">John Smith - Chairman</SelectItem>
                        <SelectItem value="jane-doe" className="text-sm font-normal leading-normal">Jane Doe - Independent Director</SelectItem>
                        <SelectItem value="robert-kumar" className="text-sm font-normal leading-normal">Robert Kumar - Managing Director</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Agenda Items */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  Meeting Agenda
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    'Confirmation of minutes of previous meeting',
                    'Review of quarterly financial performance',
                    'Approval of related party transactions',
                    'Corporate governance compliance review',
                    'Risk management assessment',
                    'Any other business'
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 border border-border rounded-md">
                      <span className="text-sm font-medium leading-normal text-muted-foreground w-8">
                        {index + 1}.
                      </span>
                      <span className="text-sm font-normal leading-normal flex-1">{item}</span>
                      <Button variant="outline" size="sm" className="text-xs font-medium leading-normal">
                        Edit
                      </Button>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="text-sm font-medium leading-normal gap-2">
                  <Plus className="h-4 w-4" />
                  Add Agenda Item
                </Button>
              </CardContent>
            </Card>

            {/* Directors Attendance */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  Directors Attendance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    { name: 'John Smith', role: 'Chairman & Independent Director', present: true },
                    { name: 'Jane Doe', role: 'Independent Director', present: true },
                    { name: 'Robert Kumar', role: 'Managing Director', present: true },
                    { name: 'Sarah Wilson', role: 'Executive Director', present: false },
                    { name: 'Michael Brown', role: 'Independent Director', present: true }
                  ].map((director, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-border rounded-md">
                      <div className="flex items-center gap-3">
                        <Checkbox 
                          checked={director.present}
                          className="h-4 w-4"
                        />
                        <div>
                          <p className="text-sm font-medium leading-normal">{director.name}</p>
                          <p className="text-xs font-normal leading-normal text-muted-foreground">{director.role}</p>
                        </div>
                      </div>
                      <Badge 
                        variant={director.present ? "secondary" : "outline"}
                        className={`text-xs font-medium leading-normal ${
                          director.present ? 'bg-green-50 text-green-700 border-green-200' : ''
                        }`}
                      >
                        {director.present ? 'Present' : 'Absent'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Resolutions */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  Resolutions Passed
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea 
                  placeholder="Enter resolutions passed in the meeting..."
                  className="min-h-[200px] text-sm font-normal leading-normal"
                />
                <div className="flex items-center gap-2">
                  <Button size="sm" className="text-xs font-medium leading-normal gap-1">
                    <Plus className="h-3 w-3" />
                    Add Resolution
                  </Button>
                  <Button variant="outline" size="sm" className="text-xs font-medium leading-normal gap-1">
                    <FileText className="h-3 w-3" />
                    Template
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Compliance Sidebar */}
      <div className="w-80 border-l border-border bg-muted/30 flex flex-col">
        <div className="p-4 border-b border-border">
          <h3 className="text-sm font-medium leading-normal text-foreground">
            Governance Checklist
          </h3>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-4">
            {[
              { item: 'Quorum requirements met', completed: true },
              { item: 'Proper notice given to all directors', completed: true },
              { item: 'Agenda shared in advance', completed: true },
              { item: 'Related party transactions disclosed', completed: false },
              { item: 'Risk assessment reviewed', completed: false },
              { item: 'Compliance certificates obtained', completed: false }
            ].map((check, index) => (
              <div key={index} className="flex items-center gap-3 p-2 rounded bg-background">
                <Checkbox checked={check.completed} className="h-4 w-4" />
                <span className={`text-sm font-normal leading-normal ${
                  check.completed ? 'text-muted-foreground line-through' : ''
                }`}>
                  {check.item}
                </span>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}

// Screen 9.3.1.2 - Disclosure Compliance (Price Sensitive Information, Shareholding Patterns)
function DisclosureComplianceScreen({ complianceItem, onClose }: { complianceItem: any, onClose: () => void }) {
  const [disclosureData, setDisclosureData] = useState({
    disclosureType: 'price-sensitive',
    disclosureDate: '2025-08-08',
    eventDescription: '',
    financialImpact: '',
    attachments: []
  });

  return (
    <div className="flex flex-1 h-screen overflow-hidden">
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-border bg-background px-6 py-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Share className="h-6 w-6 text-blue-600" />
              <div>
                <h1 className="text-lg font-medium leading-normal text-foreground">
                  {complianceItem.title}
                </h1>
                <p className="text-sm font-normal leading-normal text-muted-foreground">
                  Price Sensitive Information & Material Event Disclosure
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="text-xs font-medium leading-normal gap-1">
                <Eye className="h-3 w-3" />
                Preview
              </Button>
              <Button size="sm" className="text-xs font-medium leading-normal gap-1">
                <Send className="h-3 w-3" />
                Submit to Exchange
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Disclosure Type Selection */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  Disclosure Type
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <Button 
                    variant={disclosureData.disclosureType === 'price-sensitive' ? 'default' : 'outline'}
                    className="text-sm font-medium leading-normal gap-2 h-auto p-4"
                    onClick={() => setDisclosureData({...disclosureData, disclosureType: 'price-sensitive'})}
                  >
                    <AlertTriangle className="h-4 w-4" />
                    <div className="text-left">
                      <div>Price Sensitive Information</div>
                      <div className="text-xs font-normal opacity-70">Material events affecting stock price</div>
                    </div>
                  </Button>
                  <Button 
                    variant={disclosureData.disclosureType === 'shareholding' ? 'default' : 'outline'}
                    className="text-sm font-medium leading-normal gap-2 h-auto p-4"
                    onClick={() => setDisclosureData({...disclosureData, disclosureType: 'shareholding'})}
                  >
                    <Database className="h-4 w-4" />
                    <div className="text-left">
                      <div>Shareholding Pattern</div>
                      <div className="text-xs font-normal opacity-70">Monthly shareholding disclosure</div>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Event Information */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  Event Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Event Date</Label>
                    <Input 
                      type="date" 
                      value={disclosureData.disclosureDate}
                      onChange={(e) => setDisclosureData({...disclosureData, disclosureDate: e.target.value})}
                      className="text-sm font-normal leading-normal"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Disclosure Category</Label>
                    <Select>
                      <SelectTrigger className="text-sm font-normal leading-normal">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="business-update" className="text-sm font-normal leading-normal">Business Update</SelectItem>
                        <SelectItem value="financial-results" className="text-sm font-normal leading-normal">Financial Results</SelectItem>
                        <SelectItem value="regulatory-approval" className="text-sm font-normal leading-normal">Regulatory Approval</SelectItem>
                        <SelectItem value="corporate-action" className="text-sm font-normal leading-normal">Corporate Action</SelectItem>
                        <SelectItem value="legal-matter" className="text-sm font-normal leading-normal">Legal Matter</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label className="text-sm font-medium leading-normal text-foreground">Event Description</Label>
                  <Textarea 
                    placeholder="Provide detailed description of the event or information to be disclosed..."
                    className="min-h-[150px] text-sm font-normal leading-normal"
                    value={disclosureData.eventDescription}
                    onChange={(e) => setDisclosureData({...disclosureData, eventDescription: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium leading-normal text-foreground">Financial Impact Assessment</Label>
                  <Textarea 
                    placeholder="Describe the potential financial impact on the company..."
                    className="min-h-[100px] text-sm font-normal leading-normal"
                    value={disclosureData.financialImpact}
                    onChange={(e) => setDisclosureData({...disclosureData, financialImpact: e.target.value})}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Supporting Documents */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  Supporting Documents
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-4" />
                  <p className="text-sm font-medium leading-normal text-foreground mb-2">
                    Upload Supporting Documents
                  </p>
                  <p className="text-xs font-normal leading-normal text-muted-foreground mb-4">
                    PDF, DOC, XLS files up to 10MB each
                  </p>
                  <Button variant="outline" className="text-sm font-medium leading-normal gap-2">
                    <Upload className="h-4 w-4" />
                    Choose Files
                  </Button>
                </div>
                
                {/* Document List */}
                <div className="space-y-2">
                  {[
                    { name: 'Board Resolution.pdf', size: '2.1 MB', uploaded: true },
                    { name: 'Financial Impact Analysis.xlsx', size: '1.8 MB', uploaded: true },
                    { name: 'Legal Opinion.pdf', size: '3.2 MB', uploaded: false }
                  ].map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-border rounded-md">
                      <div className="flex items-center gap-3">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium leading-normal">{doc.name}</p>
                          <p className="text-xs font-normal leading-normal text-muted-foreground">{doc.size}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant={doc.uploaded ? "secondary" : "outline"}
                          className={`text-xs font-medium leading-normal ${
                            doc.uploaded ? 'bg-green-50 text-green-700 border-green-200' : ''
                          }`}
                        >
                          {doc.uploaded ? 'Uploaded' : 'Pending'}
                        </Badge>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Exchange Requirements Sidebar */}
      <div className="w-80 border-l border-border bg-muted/30 flex flex-col">
        <div className="p-4 border-b border-border">
          <h3 className="text-sm font-medium leading-normal text-foreground">
            Exchange Requirements
          </h3>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-4">
            <div className="space-y-2">
              <h4 className="text-sm font-medium leading-normal text-foreground">Submission Timeline</h4>
              <div className="p-3 rounded bg-orange-50 border border-orange-200">
                <p className="text-xs font-normal leading-normal text-orange-700">
                  Disclosure must be submitted within 30 minutes of the event or decision
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium leading-normal text-foreground">Required Fields</h4>
              <div className="space-y-2">
                {[
                  { field: 'Event description', completed: true },
                  { field: 'Financial impact', completed: false },
                  { field: 'Board resolution', completed: true },
                  { field: 'Management commentary', completed: false }
                ].map((req, index) => (
                  <div key={index} className="flex items-center gap-2 text-xs font-normal leading-normal">
                    <div className={`h-2 w-2 rounded-full ${req.completed ? 'bg-green-500' : 'bg-orange-500'}`}></div>
                    <span className={req.completed ? 'text-muted-foreground' : ''}>{req.field}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium leading-normal text-foreground">Exchange Contacts</h4>
              <div className="space-y-2 text-xs font-normal leading-normal">
                <div className="p-2 rounded bg-background">
                  <p className="font-medium text-foreground">NSE</p>
                  <p className="text-muted-foreground">listing@nse.co.in</p>
                </div>
                <div className="p-2 rounded bg-background">
                  <p className="font-medium text-foreground">BSE</p>
                  <p className="text-muted-foreground">corp.comm@bseindia.com</p>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}

// Screen 9.3.1.3 - Regulatory Compliance (SEBI Filings, Annual Certificates)
function RegulatoryComplianceScreen({ complianceItem, onClose }: { complianceItem: any, onClose: () => void }) {
  const [certificateData, setCertificateData] = useState({
    complianceOfficer: 'John Doe',
    certificateType: 'annual',
    period: 'FY 2024-25',
    violations: 'none',
    penaltiesImposed: 'none'
  });

  return (
    <div className="flex flex-1 h-screen overflow-hidden">
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-border bg-background px-6 py-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="h-6 w-6 text-red-600" />
              <div>
                <h1 className="text-lg font-medium leading-normal text-foreground">
                  {complianceItem.title}
                </h1>
                <p className="text-sm font-normal leading-normal text-muted-foreground">
                  SEBI Regulatory Compliance Certificate Submission
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="text-xs font-medium leading-normal gap-1">
                <Download className="h-3 w-3" />
                Download Template
              </Button>
              <Button size="sm" className="text-xs font-medium leading-normal gap-1">
                <Send className="h-3 w-3" />
                Submit to SEBI
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Certificate Details */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  Compliance Certificate Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Certificate Type</Label>
                    <Select>
                      <SelectTrigger className="text-sm font-normal leading-normal">
                        <SelectValue placeholder="Select certificate type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="annual" className="text-sm font-normal leading-normal">Annual Compliance Certificate</SelectItem>
                        <SelectItem value="quarterly" className="text-sm font-normal leading-normal">Quarterly Compliance Certificate</SelectItem>
                        <SelectItem value="specific" className="text-sm font-normal leading-normal">Specific Event Certificate</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Reporting Period</Label>
                    <Select>
                      <SelectTrigger className="text-sm font-normal leading-normal">
                        <SelectValue placeholder="Select period" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fy2024-25" className="text-sm font-normal leading-normal">FY 2024-25</SelectItem>
                        <SelectItem value="q1-2025" className="text-sm font-normal leading-normal">Q1 2025</SelectItem>
                        <SelectItem value="q2-2025" className="text-sm font-normal leading-normal">Q2 2025</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Compliance Officer</Label>
                    <Input 
                      value={certificateData.complianceOfficer}
                      onChange={(e) => setCertificateData({...certificateData, complianceOfficer: e.target.value})}
                      className="text-sm font-normal leading-normal"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Submission Date</Label>
                    <Input 
                      type="date" 
                      className="text-sm font-normal leading-normal"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Compliance Checklist */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  SEBI Compliance Checklist
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    { item: 'Minimum Public Shareholding (25%) maintained', regulation: 'Rule 19A', compliant: true },
                    { item: 'Board composition as per SEBI requirements', regulation: 'Rule 17.1', compliant: true },
                    { item: 'Independent Directors appointment criteria met', regulation: 'Rule 16.1', compliant: true },
                    { item: 'Audit Committee constitution compliance', regulation: 'Rule 18', compliant: true },
                    { item: 'Related Party Transaction approvals obtained', regulation: 'Rule 23', compliant: false },
                    { item: 'Insider Trading Code implementation', regulation: 'PIT Regulations', compliant: true },
                    { item: 'Corporate Governance Report submission', regulation: 'Rule 27', compliant: false },
                    { item: 'Material Event disclosures made timely', regulation: 'Rule 30', compliant: true }
                  ].map((check, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-border rounded-md">
                      <div className="flex items-center gap-3">
                        <Checkbox checked={check.compliant} className="h-4 w-4" />
                        <div>
                          <p className="text-sm font-medium leading-normal">{check.item}</p>
                          <p className="text-xs font-normal leading-normal text-muted-foreground">{check.regulation}</p>
                        </div>
                      </div>
                      <Badge 
                        variant={check.compliant ? "secondary" : "destructive"}
                        className={`text-xs font-medium leading-normal ${
                          check.compliant 
                            ? 'bg-green-50 text-green-700 border-green-200' 
                            : 'bg-red-50 text-red-700 border-red-200'
                        }`}
                      >
                        {check.compliant ? 'Compliant' : 'Non-Compliant'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Violations & Penalties */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  Violations & Penalties Declaration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">
                      Details of violations during the period (if any)
                    </Label>
                    <Textarea 
                      placeholder="Describe any regulatory violations or non-compliance events..."
                      className="min-h-[100px] text-sm font-normal leading-normal"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">
                      Penalties imposed by regulatory authorities (if any)
                    </Label>
                    <Textarea 
                      placeholder="Details of penalties, fines, or sanctions imposed..."
                      className="min-h-[100px] text-sm font-normal leading-normal"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">
                      Corrective actions taken
                    </Label>
                    <Textarea 
                      placeholder="Describe corrective measures implemented to address violations..."
                      className="min-h-[100px] text-sm font-normal leading-normal"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Certification */}
            <Card className="p-6 bg-blue-50 border-blue-200">
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Checkbox className="h-4 w-4 mt-1" />
                  <div className="space-y-2">
                    <p className="text-sm font-medium leading-normal text-foreground">
                      Compliance Officer Certification
                    </p>
                    <p className="text-sm font-normal leading-normal text-muted-foreground">
                      I hereby certify that the company has complied with all applicable SEBI regulations 
                      and listing agreement requirements during the specified period, and all disclosures 
                      made are true and accurate to the best of my knowledge.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* SEBI Regulations Sidebar */}
      <div className="w-80 border-l border-border bg-muted/30 flex flex-col">
        <div className="p-4 border-b border-border">
          <h3 className="text-sm font-medium leading-normal text-foreground">
            SEBI Guidelines
          </h3>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-4">
            <div className="space-y-2">
              <h4 className="text-sm font-medium leading-normal text-foreground">Key Regulations</h4>
              <div className="space-y-2 text-xs font-normal leading-normal">
                <div className="p-2 rounded bg-background">
                  <p className="font-medium text-foreground">LODR Regulations</p>
                  <p className="text-muted-foreground">Listing Obligations & Disclosure Requirements</p>
                </div>
                <div className="p-2 rounded bg-background">
                  <p className="font-medium text-foreground">PIT Regulations</p>
                  <p className="text-muted-foreground">Prohibition of Insider Trading</p>
                </div>
                <div className="p-2 rounded bg-background">
                  <p className="font-medium text-foreground">SAST Regulations</p>
                  <p className="text-muted-foreground">Substantial Acquisition of Shares</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium leading-normal text-foreground">Submission Details</h4>
              <div className="p-3 rounded bg-background space-y-1 text-xs font-normal leading-normal">
                <p><span className="font-medium">Due Date:</span> Within 60 days of year-end</p>
                <p><span className="font-medium">Format:</span> Prescribed SEBI format</p>
                <p><span className="font-medium">Signed by:</span> Compliance Officer</p>
                <p><span className="font-medium">Board approval:</span> Required</p>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium leading-normal text-foreground">Contact Information</h4>
              <div className="p-3 rounded bg-background space-y-1 text-xs font-normal leading-normal">
                <p className="font-medium text-foreground">SEBI Helpdesk</p>
                <p className="text-muted-foreground">sebi@sebi.gov.in</p>
                <p className="text-muted-foreground">1800-266-7575</p>
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}

// Screen 9.3.1.4 - Financial Compliance (Shareholding Pattern Submissions)
function FinancialComplianceScreen({ complianceItem, onClose }: { complianceItem: any, onClose: () => void }) {
  const [shareholdingData, setShareholdingData] = useState({
    reportingDate: '2025-08-25',
    totalShares: '5000000',
    categories: [
      { category: 'Promoters', shares: '3101500', percentage: '62.03' },
      { category: 'Retail and Others', shares: '1444500', percentage: '28.89' },
      { category: 'Other Domestic Institutions', shares: '341500', percentage: '6.83' },
      { category: 'Foreign Institutional Investors', shares: '112500', percentage: '2.25' }
    ]
  });

  const updateShareholdingCategory = (index: number, field: 'shares' | 'percentage', value: string) => {
    setShareholdingData(prev => ({
      ...prev,
      categories: prev.categories.map((cat, i) => 
        i === index ? { ...cat, [field]: value } : cat
      )
    }));
  };

  return (
    <div className="flex flex-1 h-screen overflow-hidden">
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-border bg-background px-6 py-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Database className="h-6 w-6 text-green-600" />
              <div>
                <h1 className="text-lg font-medium leading-normal text-foreground">
                  {complianceItem.title}
                </h1>
                <p className="text-sm font-normal leading-normal text-muted-foreground">
                  Monthly Shareholding Pattern Disclosure to Stock Exchanges
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="text-xs font-medium leading-normal gap-1">
                <Calculator className="h-3 w-3" />
                Auto Calculate
              </Button>
              <Button size="sm" className="text-xs font-medium leading-normal gap-1">
                <Send className="h-3 w-3" />
                Submit Report
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Report Header */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  Report Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Reporting Date</Label>
                    <Input 
                      type="date" 
                      value={shareholdingData.reportingDate}
                      onChange={(e) => setShareholdingData({...shareholdingData, reportingDate: e.target.value})}
                      className="text-sm font-normal leading-normal"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Total Paid-up Capital</Label>
                    <Input 
                      value={shareholdingData.totalShares}
                      onChange={(e) => setShareholdingData({...shareholdingData, totalShares: e.target.value})}
                      className="text-sm font-normal leading-normal"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Face Value per Share</Label>
                    <Input 
                      value="₹10"
                      readOnly
                      className="text-sm font-normal leading-normal"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Shareholding Pattern Table */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  Shareholding Pattern Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-b border-border">
                        <TableHead className="text-sm font-medium leading-normal text-foreground">Category</TableHead>
                        <TableHead className="text-sm font-medium leading-normal text-foreground">No. of Shares</TableHead>
                        <TableHead className="text-sm font-medium leading-normal text-foreground">Percentage (%)</TableHead>
                        <TableHead className="text-sm font-medium leading-normal text-foreground">Previous Quarter</TableHead>
                        <TableHead className="text-sm font-medium leading-normal text-foreground">Change</TableHead>
                        <TableHead className="text-sm font-medium leading-normal text-foreground">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {shareholdingData.categories.map((item, index) => (
                        <TableRow key={index} className="border-b border-border">
                          <TableCell className="text-sm font-medium leading-normal text-foreground">
                            {item.category}
                          </TableCell>
                          <TableCell>
                            <Input 
                              value={item.shares}
                              onChange={(e) => updateShareholdingCategory(index, 'shares', e.target.value)}
                              className="text-sm font-normal leading-normal w-32"
                            />
                          </TableCell>
                          <TableCell>
                            <Input 
                              value={item.percentage}
                              onChange={(e) => updateShareholdingCategory(index, 'percentage', e.target.value)}
                              className="text-sm font-normal leading-normal w-20"
                            />
                          </TableCell>
                          <TableCell className="text-sm font-normal leading-normal text-muted-foreground">
                            {index === 0 ? '65.80%' : index === 1 ? '25.45%' : index === 2 ? '6.50%' : '2.25%'}
                          </TableCell>
                          <TableCell>
                            <Badge 
                              variant={index === 0 || index === 1 ? "secondary" : "outline"}
                              className={`text-xs font-medium leading-normal ${
                                index === 0 ? 'bg-red-50 text-red-700 border-red-200' : 
                                index === 1 ? 'bg-green-50 text-green-700 border-green-200' : ''
                              }`}
                            >
                              {index === 0 ? '-3.77%' : index === 1 ? '+3.44%' : index === 2 ? '+0.33%' : '0.00%'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button variant="outline" size="sm" className="text-xs font-medium leading-normal">
                              Edit
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-normal text-foreground">Total Verification</p>
                    <p className="text-xs font-normal leading-normal text-muted-foreground">
                      Sum of all categories should equal 100%
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-medium leading-normal text-foreground">100.00%</span>
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Promoter Details */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  Promoter Shareholding Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-b border-border">
                        <TableHead className="text-sm font-medium leading-normal text-foreground">Promoter Name</TableHead>
                        <TableHead className="text-sm font-medium leading-normal text-foreground">No. of Shares</TableHead>
                        <TableHead className="text-sm font-medium leading-normal text-foreground">Percentage</TableHead>
                        <TableHead className="text-sm font-medium leading-normal text-foreground">Pledged Shares</TableHead>
                        <TableHead className="text-sm font-medium leading-normal text-foreground">Lock-in Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        { name: 'TechCorp Holdings Pvt Ltd', shares: '2,480,000', percentage: '49.60%', pledged: '0', lockIn: 'Yes' },
                        { name: 'John Smith', shares: '310,750', percentage: '6.22%', pledged: '0', lockIn: 'Yes' },
                        { name: 'Jane Doe', shares: '310,750', percentage: '6.21%', pledged: '50,000', lockIn: 'Yes' }
                      ].map((promoter, index) => (
                        <TableRow key={index} className="border-b border-border">
                          <TableCell className="text-sm font-medium leading-normal text-foreground">
                            {promoter.name}
                          </TableCell>
                          <TableCell className="text-sm font-normal leading-normal text-foreground">
                            {promoter.shares}
                          </TableCell>
                          <TableCell className="text-sm font-normal leading-normal text-foreground">
                            {promoter.percentage}
                          </TableCell>
                          <TableCell className="text-sm font-normal leading-normal text-foreground">
                            {promoter.pledged}
                          </TableCell>
                          <TableCell>
                            <Badge 
                              variant="secondary"
                              className="text-xs font-medium leading-normal bg-blue-50 text-blue-700 border-blue-200"
                            >
                              {promoter.lockIn}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* Compliance Verification */}
            <Card className="p-6 bg-green-50 border-green-200">
              <CardContent className="space-y-4">
                <h3 className="text-base font-medium leading-normal text-foreground">
                  Regulatory Compliance Check
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-normal leading-normal">Minimum public shareholding (25%) maintained</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-normal leading-normal">Promoter lock-in period compliance</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-normal leading-normal">Total shareholding adds up to 100%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-normal leading-normal">No regulatory violations detected</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Data Validation Sidebar */}
      <div className="w-80 border-l border-border bg-muted/30 flex flex-col">
        <div className="p-4 border-b border-border">
          <h3 className="text-sm font-medium leading-normal text-foreground">
            Data Validation
          </h3>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-4">
            <div className="space-y-2">
              <h4 className="text-sm font-medium leading-normal text-foreground">Validation Rules</h4>
              <div className="space-y-2">
                {[
                  { rule: 'Total percentage = 100%', status: 'passed' },
                  { rule: 'Public shareholding ≥ 25%', status: 'passed' },
                  { rule: 'Promoter shareholding ≤ 75%', status: 'passed' },
                  { rule: 'Individual FII ≤ 10%', status: 'passed' },
                  { rule: 'Total FII ≤ 24%', status: 'passed' }
                ].map((validation, index) => (
                  <div key={index} className="flex items-center gap-2 p-2 rounded bg-background">
                    <div className={`h-2 w-2 rounded-full ${
                      validation.status === 'passed' ? 'bg-green-500' : 'bg-red-500'
                    }`}></div>
                    <span className="text-xs font-normal leading-normal">{validation.rule}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium leading-normal text-foreground">Previous Submissions</h4>
              <div className="space-y-2">
                {[
                  { date: 'Jun 2025', status: 'Submitted' },
                  { date: 'May 2025', status: 'Submitted' },
                  { date: 'Apr 2025', status: 'Submitted' }
                ].map((submission, index) => (
                  <div key={index} className="flex items-center justify-between p-2 rounded bg-background text-xs font-normal leading-normal">
                    <span>{submission.date}</span>
                    <Badge variant="secondary" className="text-xs font-medium leading-normal bg-green-50 text-green-700 border-green-200">
                      {submission.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium leading-normal text-foreground">Exchange Submission</h4>
              <div className="p-3 rounded bg-background space-y-2 text-xs font-normal leading-normal">
                <div className="flex items-center justify-between">
                  <span>NSE Portal</span>
                  <Badge variant="outline" className="text-xs font-medium leading-normal">Ready</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>BSE Listing Centre</span>
                  <Badge variant="outline" className="text-xs font-medium leading-normal">Ready</Badge>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}

// Screen 9.3.1.5 - Earnings Compliance (Earnings Call Management)
function EarningsComplianceScreen({ complianceItem, onClose }: { complianceItem: any, onClose: () => void }) {
  const [callData, setCallData] = useState({
    callDate: '2025-08-20',
    callTime: '16:00',
    duration: '60',
    participants: [],
    presenters: ['CEO', 'CFO', 'Head of IR'],
    isRecording: false
  });

  return (
    <div className="flex flex-1 h-screen overflow-hidden">
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-border bg-background px-6 py-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Phone className="h-6 w-6 text-teal-600" />
              <div>
                <h1 className="text-lg font-medium leading-normal text-foreground">
                  {complianceItem.title}
                </h1>
                <p className="text-sm font-normal leading-normal text-muted-foreground">
                  Quarterly Earnings Conference Call Setup & Management
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="text-xs font-medium leading-normal gap-1">
                <Video className="h-3 w-3" />
                Test Connection
              </Button>
              <Button size="sm" className="text-xs font-medium leading-normal gap-1">
                <Phone className="h-3 w-3" />
                Start Call
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Call Setup */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  Call Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Call Date</Label>
                    <Input 
                      type="date" 
                      value={callData.callDate}
                      onChange={(e) => setCallData({...callData, callDate: e.target.value})}
                      className="text-sm font-normal leading-normal"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Call Time (IST)</Label>
                    <Input 
                      type="time" 
                      value={callData.callTime}
                      onChange={(e) => setCallData({...callData, callTime: e.target.value})}
                      className="text-sm font-normal leading-normal"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Duration (minutes)</Label>
                    <Input 
                      value={callData.duration}
                      onChange={(e) => setCallData({...callData, duration: e.target.value})}
                      className="text-sm font-normal leading-normal"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium leading-normal text-foreground">Call Details</Label>
                  <div className="p-4 bg-muted/30 rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-normal leading-normal">Dial-in Number (India)</span>
                      <span className="text-sm font-medium leading-normal">+91-22-6280-1469</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-normal leading-normal">Dial-in Number (International)</span>
                      <span className="text-sm font-medium leading-normal">+91-22-7115-8042</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-normal leading-normal">Conference ID</span>
                      <span className="text-sm font-medium leading-normal">TECH2025Q1</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Presenters & Participants */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="p-6">
                <CardHeader className="pb-4">
                  <CardTitle className="text-base font-medium leading-normal text-foreground">
                    Company Presenters
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {[
                      { name: 'John Smith', role: 'Chief Executive Officer', status: 'confirmed' },
                      { name: 'Sarah Wilson', role: 'Chief Financial Officer', status: 'confirmed' },
                      { name: 'Michael Brown', role: 'Head of Investor Relations', status: 'confirmed' },
                      { name: 'Dr. Jane Doe', role: 'Chief Technology Officer', status: 'tentative' }
                    ].map((presenter, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-border rounded-md">
                        <div>
                          <p className="text-sm font-medium leading-normal">{presenter.name}</p>
                          <p className="text-xs font-normal leading-normal text-muted-foreground">{presenter.role}</p>
                        </div>
                        <Badge 
                          variant={presenter.status === 'confirmed' ? "secondary" : "outline"}
                          className={`text-xs font-medium leading-normal ${
                            presenter.status === 'confirmed' 
                              ? 'bg-green-50 text-green-700 border-green-200' 
                              : 'bg-orange-50 text-orange-700 border-orange-200'
                          }`}
                        >
                          {presenter.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardHeader className="pb-4">
                  <CardTitle className="text-base font-medium leading-normal text-foreground">
                    Expected Participants
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {[
                      { name: 'Institutional Investors', count: '45+', type: 'institutional' },
                      { name: 'Research Analysts', count: '25+', type: 'analysts' },
                      { name: 'Retail Investors', count: '150+', type: 'retail' },
                      { name: 'Media Representatives', count: '8', type: 'media' }
                    ].map((group, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-border rounded-md">
                        <div>
                          <p className="text-sm font-medium leading-normal">{group.name}</p>
                          <p className="text-xs font-normal leading-normal text-muted-foreground">{group.type}</p>
                        </div>
                        <Badge variant="outline" className="text-xs font-medium leading-normal">
                          {group.count}
                        </Badge>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
                    <p className="text-sm font-medium leading-normal text-blue-900">Total Expected: 230+ participants</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Call Agenda */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  Call Agenda & Script
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    { time: '16:00-16:05', section: 'Welcome & Safe Harbor Statement', presenter: 'Head of IR' },
                    { time: '16:05-16:20', section: 'Business Overview & Key Highlights', presenter: 'CEO' },
                    { time: '16:20-16:35', section: 'Financial Performance Review', presenter: 'CFO' },
                    { time: '16:35-16:40', section: 'Strategic Initiatives & Outlook', presenter: 'CEO' },
                    { time: '16:40-16:55', section: 'Q&A Session', presenter: 'All' },
                    { time: '16:55-17:00', section: 'Closing Remarks', presenter: 'Head of IR' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-border rounded-md">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-medium leading-normal text-muted-foreground">{item.time}</span>
                          <span className="text-sm font-medium leading-normal">{item.section}</span>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs font-medium leading-normal">
                        {item.presenter}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recording & Compliance */}
            <Card className="p-6 bg-red-50 border-red-200">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  Recording & Compliance Notice
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-4 w-4 text-red-600 mt-1" />
                  <div className="space-y-2">
                    <p className="text-sm font-medium leading-normal text-foreground">
                      Important: This call will be recorded for compliance purposes
                    </p>
                    <p className="text-sm font-normal leading-normal text-muted-foreground">
                      All participants will be notified that the call is being recorded. The recording will be available 
                      on the company website within 24 hours and transcripts will be generated automatically for 
                      regulatory filing purposes.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox className="h-4 w-4" />
                  <span className="text-sm font-normal leading-normal">
                    I confirm that all regulatory requirements for earnings call recording and disclosure have been reviewed
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Live Call Controls Sidebar */}
      <div className="w-80 border-l border-border bg-muted/30 flex flex-col">
        <div className="p-4 border-b border-border">
          <h3 className="text-sm font-medium leading-normal text-foreground">
            Call Controls
          </h3>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-4">
            <div className="space-y-2">
              <h4 className="text-sm font-medium leading-normal text-foreground">Audio Controls</h4>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start text-sm font-medium leading-normal gap-2">
                  <Phone className="h-4 w-4" />
                  Mute All Participants
                </Button>
                <Button variant="outline" className="w-full justify-start text-sm font-medium leading-normal gap-2">
                  <Video className="h-4 w-4" />
                  Start Recording
                </Button>
                <Button variant="outline" className="w-full justify-start text-sm font-medium leading-normal gap-2">
                  <Users className="h-4 w-4" />
                  View Participants
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium leading-normal text-foreground">Live Stats</h4>
              <div className="space-y-2 text-sm font-normal leading-normal">
                <div className="flex items-center justify-between p-2 rounded bg-background">
                  <span>Connected</span>
                  <span className="font-medium">234</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-background">
                  <span>On Hold</span>
                  <span className="font-medium">12</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-background">
                  <span>Duration</span>
                  <span className="font-medium">00:45:32</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium leading-normal text-foreground">Q&A Queue</h4>
              <div className="space-y-2">
                {[
                  { name: 'Morgan Stanley', question: 'Revenue guidance for Q2?' },
                  { name: 'Goldman Sachs', question: 'Margin improvement timeline?' },
                  { name: 'CLSA', question: 'Expansion plans for FY26?' }
                ].map((qa, index) => (
                  <div key={index} className="p-2 rounded bg-background">
                    <p className="text-xs font-medium leading-normal">{qa.name}</p>
                    <p className="text-xs font-normal leading-normal text-muted-foreground">{qa.question}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}

// Screen 9.3.1.6 - Conference Compliance (Investor Conference Management)
function ConferenceComplianceScreen({ complianceItem, onClose }: { complianceItem: any, onClose: () => void }) {
  return (
    <div className="flex flex-1 h-screen overflow-hidden">
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-border bg-background px-6 py-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Presentation className="h-6 w-6 text-orange-600" />
              <div>
                <h1 className="text-lg font-medium leading-normal text-foreground">
                  {complianceItem.title}
                </h1>
                <p className="text-sm font-normal leading-normal text-muted-foreground">
                  Annual Investor Conference Event Management & Compliance
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="text-xs font-medium leading-normal gap-1">
                <Share className="h-3 w-3" />
                Send Invitations
              </Button>
              <Button size="sm" className="text-xs font-medium leading-normal gap-1">
                <Calendar className="h-3 w-3" />
                Schedule Event
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Event Details */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  Conference Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Event Date</Label>
                    <Input type="date" defaultValue="2025-08-25" className="text-sm font-normal leading-normal" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Event Time</Label>
                    <Input type="time" defaultValue="14:00" className="text-sm font-normal leading-normal" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Venue</Label>
                    <Input defaultValue="Grand Ballroom, Hotel Taj Palace, Mumbai" className="text-sm font-normal leading-normal" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Expected Attendees</Label>
                    <Input value="150+" readOnly className="text-sm font-normal leading-normal" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Presentation Materials */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  Presentation Materials
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    { name: 'Company Overview Presentation.pptx', status: 'ready', size: '15.2 MB' },
                    { name: 'Financial Highlights Q1 FY25.pdf', status: 'ready', size: '3.8 MB' },
                    { name: 'Strategic Roadmap 2025-27.pptx', status: 'in-review', size: '8.5 MB' },
                    { name: 'Product Demo Video.mp4', status: 'pending', size: '125.6 MB' }
                  ].map((material, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-border rounded-md">
                      <div className="flex items-center gap-3">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium leading-normal">{material.name}</p>
                          <p className="text-xs font-normal leading-normal text-muted-foreground">{material.size}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant={material.status === 'ready' ? "secondary" : material.status === 'in-review' ? 'outline' : 'destructive'}
                          className={`text-xs font-medium leading-normal ${
                            material.status === 'ready' 
                              ? 'bg-green-50 text-green-700 border-green-200' 
                              : material.status === 'in-review'
                              ? 'bg-orange-50 text-orange-700 border-orange-200'
                              : ''
                          }`}
                        >
                          {material.status}
                        </Badge>
                        <Button variant="outline" size="sm" className="text-xs font-medium leading-normal">
                          Edit
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="text-sm font-medium leading-normal gap-2">
                  <Plus className="h-4 w-4" />
                  Add Material
                </Button>
              </CardContent>
            </Card>

            {/* Attendee Management */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  Attendee Registration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="text-center p-4 border border-border rounded-lg">
                    <div className="text-2xl font-medium leading-tight text-blue-600">87</div>
                    <div className="text-sm font-normal leading-normal text-muted-foreground">Confirmed</div>
                  </div>
                  <div className="text-center p-4 border border-border rounded-lg">
                    <div className="text-2xl font-medium leading-tight text-orange-600">34</div>
                    <div className="text-sm font-normal leading-normal text-muted-foreground">Pending Response</div>
                  </div>
                  <div className="text-center p-4 border border-border rounded-lg">
                    <div className="text-2xl font-medium leading-tight text-red-600">12</div>
                    <div className="text-sm font-normal leading-normal text-muted-foreground">Declined</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-medium leading-normal text-foreground">Key Attendees</h4>
                  {[
                    { name: 'Rajesh Kumar', organization: 'HDFC Mutual Fund', category: 'Institutional', status: 'confirmed' },
                    { name: 'Sarah Thompson', organization: 'Morgan Stanley', category: 'Research Analyst', status: 'confirmed' },
                    { name: 'Dr. Michael Chen', organization: 'Fidelity International', category: 'Portfolio Manager', status: 'pending' },
                    { name: 'Priya Sharma', organization: 'ICICI Prudential', category: 'Fund Manager', status: 'confirmed' }
                  ].map((attendee, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-border rounded-md">
                      <div>
                        <p className="text-sm font-medium leading-normal">{attendee.name}</p>
                        <p className="text-xs font-normal leading-normal text-muted-foreground">
                          {attendee.organization} • {attendee.category}
                        </p>
                      </div>
                      <Badge 
                        variant={attendee.status === 'confirmed' ? "secondary" : "outline"}
                        className={`text-xs font-medium leading-normal ${
                          attendee.status === 'confirmed' 
                            ? 'bg-green-50 text-green-700 border-green-200' 
                            : 'bg-orange-50 text-orange-700 border-orange-200'
                        }`}
                      >
                        {attendee.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Event Management Sidebar */}
      <div className="w-80 border-l border-border bg-muted/30 flex flex-col">
        <div className="p-4 border-b border-border">
          <h3 className="text-sm font-medium leading-normal text-foreground">
            Event Checklist
          </h3>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-4">
            {[
              { task: 'Venue booking confirmed', completed: true },
              { task: 'Invitations sent to target list', completed: true },
              { task: 'Presentation materials ready', completed: false },
              { task: 'AV equipment testing', completed: false },
              { task: 'Catering arrangements', completed: true },
              { task: 'Media coverage setup', completed: false },
              { task: 'Registration desk setup', completed: false },
              { task: 'Compliance documentation', completed: false }
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3 p-2 rounded bg-background">
                <Checkbox checked={item.completed} className="h-4 w-4" />
                <span className={`text-sm font-normal leading-normal ${
                  item.completed ? 'text-muted-foreground line-through' : ''
                }`}>
                  {item.task}
                </span>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}

// Screen 9.3.1.7 - Meeting Compliance (AGM Management)
function MeetingComplianceScreen({ complianceItem, onClose }: { complianceItem: any, onClose: () => void }) {
  return (
    <div className="flex flex-1 h-screen overflow-hidden">
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-border bg-background px-6 py-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Building2 className="h-6 w-6 text-indigo-600" />
              <div>
                <h1 className="text-lg font-medium leading-normal text-foreground">
                  {complianceItem.title}
                </h1>
                <p className="text-sm font-normal leading-normal text-muted-foreground">
                  Annual General Meeting Planning & Execution Management
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="text-xs font-medium leading-normal gap-1">
                <FileText className="h-3 w-3" />
                AGM Notice
              </Button>
              <Button size="sm" className="text-xs font-medium leading-normal gap-1">
                <Send className="h-3 w-3" />
                Send Notice
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* AGM Details */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  AGM Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Meeting Date</Label>
                    <Input type="date" defaultValue="2025-09-15" className="text-sm font-normal leading-normal" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Meeting Time</Label>
                    <Input type="time" defaultValue="11:00" className="text-sm font-normal leading-normal" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Venue</Label>
                    <Input defaultValue="Conference Hall, TechCorp Solutions" className="text-sm font-normal leading-normal" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium leading-normal text-foreground">Financial Year</Label>
                    <Input value="2024-25" readOnly className="text-sm font-normal leading-normal" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Agenda Items */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  AGM Agenda
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    { item: 'Adoption of Audited Financial Statements for FY 2024-25', type: 'ordinary', required: true },
                    { item: 'Declaration of Final Dividend @ ₹5 per share', type: 'ordinary', required: false },
                    { item: 'Re-appointment of Mr. John Smith as Director', type: 'ordinary', required: true },
                    { item: 'Appointment of Statutory Auditors', type: 'ordinary', required: true },
                    { item: 'Approval of Related Party Transactions', type: 'special', required: true },
                    { item: 'Amendment to Articles of Association', type: 'special', required: false }
                  ].map((agenda, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-border rounded-md">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-medium leading-normal text-muted-foreground">
                            {index + 1}.
                          </span>
                          <span className="text-sm font-medium leading-normal">{agenda.item}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant={agenda.type === 'ordinary' ? "secondary" : "outline"}
                          className={`text-xs font-medium leading-normal ${
                            agenda.type === 'ordinary' 
                              ? 'bg-blue-50 text-blue-700 border-blue-200' 
                              : 'bg-purple-50 text-purple-700 border-purple-200'
                          }`}
                        >
                          {agenda.type}
                        </Badge>
                        {agenda.required && (
                          <Badge variant="destructive" className="text-xs font-medium leading-normal">
                            Required
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="text-sm font-medium leading-normal gap-2">
                  <Plus className="h-4 w-4" />
                  Add Agenda Item
                </Button>
              </CardContent>
            </Card>

            {/* Shareholder Information */}
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  Shareholder Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-4">
                  <div className="text-center p-4 border border-border rounded-lg">
                    <div className="text-2xl font-medium leading-tight text-green-600">2,847</div>
                    <div className="text-sm font-normal leading-normal text-muted-foreground">Total Shareholders</div>
                  </div>
                  <div className="text-center p-4 border border-border rounded-lg">
                    <div className="text-2xl font-medium leading-tight text-blue-600">156</div>
                    <div className="text-sm font-normal leading-normal text-muted-foreground">Expected Attendees</div>
                  </div>
                  <div className="text-center p-4 border border-border rounded-lg">
                    <div className="text-2xl font-medium leading-tight text-purple-600">89%</div>
                    <div className="text-sm font-normal leading-normal text-muted-foreground">Proxy Votes</div>
                  </div>
                  <div className="text-center p-4 border border-border rounded-lg">
                    <div className="text-2xl font-medium leading-tight text-orange-600">45</div>
                    <div className="text-sm font-normal leading-normal text-muted-foreground">Days Notice Period</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-medium leading-normal text-foreground">Notice Distribution</h4>
                  <div className="space-y-2">
                    {[
                      { method: 'Email to all registered shareholders', status: 'completed', date: '2025-07-31' },
                      { method: 'Physical notice to registered addresses', status: 'in-progress', date: '2025-08-02' },
                      { method: 'Publication in newspapers', status: 'scheduled', date: '2025-08-05' },
                      { method: 'Website publication', status: 'completed', date: '2025-07-31' }
                    ].map((notice, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-border rounded-md">
                        <div>
                          <p className="text-sm font-medium leading-normal">{notice.method}</p>
                          <p className="text-xs font-normal leading-normal text-muted-foreground">{notice.date}</p>
                        </div>
                        <Badge 
                          variant={notice.status === 'completed' ? "secondary" : notice.status === 'in-progress' ? 'outline' : 'destructive'}
                          className={`text-xs font-medium leading-normal ${
                            notice.status === 'completed' 
                              ? 'bg-green-50 text-green-700 border-green-200' 
                              : notice.status === 'in-progress'
                              ? 'bg-orange-50 text-orange-700 border-orange-200'
                              : ''
                          }`}
                        >
                          {notice.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Compliance Requirements */}
            <Card className="p-6 bg-amber-50 border-amber-200">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-medium leading-normal text-foreground">
                  Regulatory Compliance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    { requirement: '45 days notice period maintained', status: 'compliant' },
                    { requirement: 'Quorum requirement (5% of shareholders)', status: 'pending' },
                    { requirement: 'Special resolution requires 75% majority', status: 'noted' },
                    { requirement: 'Annual report dispatched to shareholders', status: 'compliant' },
                    { requirement: 'E-voting facility provided', status: 'setup' },
                    { requirement: 'Scrutinizer appointed for voting', status: 'pending' }
                  ].map((req, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 rounded bg-background">
                      <div className={`h-2 w-2 rounded-full ${
                        req.status === 'compliant' ? 'bg-green-500' : 
                        req.status === 'pending' ? 'bg-orange-500' : 
                        req.status === 'setup' ? 'bg-blue-500' : 'bg-gray-500'
                      }`}></div>
                      <span className="text-sm font-normal leading-normal flex-1">{req.requirement}</span>
                      <Badge variant="outline" className="text-xs font-medium leading-normal">
                        {req.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* AGM Management Sidebar */}
      <div className="w-80 border-l border-border bg-muted/30 flex flex-col">
        <div className="p-4 border-b border-border">
          <h3 className="text-sm font-medium leading-normal text-foreground">
            AGM Timeline
          </h3>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-4">
            {[
              { date: 'Jul 31', task: 'Board approval for AGM', status: 'completed' },
              { date: 'Aug 1', task: 'Notice drafting', status: 'completed' },
              { date: 'Aug 2', task: 'Notice dispatch', status: 'in-progress' },
              { date: 'Aug 5', task: 'Newspaper publication', status: 'pending' },
              { date: 'Aug 10', task: 'E-voting opens', status: 'pending' },
              { date: 'Sep 14', task: 'E-voting closes', status: 'pending' },
              { date: 'Sep 15', task: 'AGM day', status: 'pending' },
              { date: 'Sep 16', task: 'Results declaration', status: 'pending' }
            ].map((milestone, index) => (
              <div key={index} className="flex items-center gap-3 p-2 rounded bg-background">
                <div className={`h-2 w-2 rounded-full ${
                  milestone.status === 'completed' ? 'bg-green-500' : 
                  milestone.status === 'in-progress' ? 'bg-orange-500' : 'bg-gray-300'
                }`}></div>
                <div className="flex-1">
                  <p className="text-xs font-medium leading-normal">{milestone.date}</p>
                  <p className="text-xs font-normal leading-normal text-muted-foreground">{milestone.task}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}

// Default Compliance Screen for unknown types
function DefaultComplianceScreen({ complianceItem, onClose }: { complianceItem: any, onClose: () => void }) {
  return (
    <div className="flex flex-1 h-screen overflow-hidden">
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="text-center space-y-4">
          <Shield className="h-12 w-12 text-muted-foreground mx-auto" />
          <h1 className="text-lg font-medium leading-normal text-foreground">
            {complianceItem.title}
          </h1>
          <p className="text-sm font-normal leading-normal text-muted-foreground">
            Specialized compliance screen for this type is under development.
          </p>
          <Button onClick={onClose} className="text-sm font-medium leading-normal gap-2">
            <X className="h-4 w-4" />
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}