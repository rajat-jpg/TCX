/**
 * SCREEN: 9.6.x - 9.9.x
 * COMPONENT: IPOAnalytics (Performance Reports & Market Insights)
 * DEPARTMENT: Post-Listing & Analytics
 * 
 * DESCRIPTION: Comprehensive analytics and reporting for IPO performance and market insights
 * LAST_MODIFIED: 2025-08-01
 * VERSION: 2.1.0
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - ShadCN UI (cards, charts, tables, buttons)
 * - Lucide React (icons)
 * - Table component for peer comparison data
 * 
 * NOTES:
 * - v2.0.0: Merged into Post-Listing & Analytics department (Department 9)
 * - v2.1.0: Added comprehensive peer review graphs and valuation comparison tables (9.7.1)
 * - Handles analytics views: analytics (9.6), reports (9.7), insights (9.8), settings (9.9)
 * - Screen 9.7.1: Performance Reports with peer analysis, similar stocks, sector benchmarking
 * - Provides comprehensive IPO performance analysis and market intelligence
 * - Real-time market data integration and historical performance tracking
 * - Explicit typography and spacing overrides per guidelines
 */

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { 
  BarChart3, 
  FileText, 
  PieChart, 
  Settings,
  TrendingUp,
  TrendingDown,
  Activity,
  Users,
  DollarSign,
  Download,
  Filter,
  Calendar,
  Eye,
  BookmarkPlus,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Target,
  Info,
  Share2,
  Building,
  UserCheck
} from "lucide-react";
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import shareholdingImage from "figma:asset/da53bd564e310eb27eccac716b733f9611f3562e.png";

interface IPOAnalyticsProps {
  activeView: string;
}

export function IPOAnalytics({ activeView }: IPOAnalyticsProps) {
  const renderActiveView = () => {
    switch (activeView) {
      case 'analytics':
        return <IPOAnalyticsView />;
      case 'reports':
        return <PerformanceReportsView />;
      case 'insights':
        return <MarketInsightsView />;
      case 'settings':
        return <AnalyticsSettingsView />;
      default:
        return <IPOAnalyticsView />;
    }
  };

  return renderActiveView();
}

function IPOAnalyticsView() {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header Section */}
      <div className="space-y-2">
        <h1 className="text-2xl font-medium leading-tight text-foreground">
          IPO Analytics
        </h1>
        <p className="text-sm font-normal leading-normal text-muted-foreground">
          Comprehensive performance analysis and market intelligence dashboard
        </p>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              Total Returns
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-medium leading-tight text-green-600">+24.8%</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              Since listing
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              Trading Volume
            </CardTitle>
            <Activity className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-medium leading-tight text-blue-600">1.2M</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              Daily average
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              Market Cap
            </CardTitle>
            <DollarSign className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-medium leading-tight text-purple-600">₹5,240Cr</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              Current valuation
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              Investor Interest
            </CardTitle>
            <Users className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-medium leading-tight text-orange-600">95%</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              Satisfaction score
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Performance Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-4">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-medium leading-normal">
              Stock Price Performance
            </CardTitle>
            <CardDescription className="text-sm font-normal leading-normal">
              Price movement since listing
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="h-32 bg-muted rounded-md flex items-center justify-center">
              <p className="text-sm font-normal leading-normal text-muted-foreground">
                Stock price chart would be displayed here
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-medium leading-normal">
              Volume Analysis
            </CardTitle>
            <CardDescription className="text-sm font-normal leading-normal">
              Trading volume trends
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="h-32 bg-muted rounded-md flex items-center justify-center">
              <p className="text-sm font-normal leading-normal text-muted-foreground">
                Volume chart would be displayed here
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function PerformanceReportsView() {
  // Shareholding pattern data over time
  const shareholdingData = [
    {
      period: "Jun '24",
      date: "Jun 2024",
      isActive: false,
      shareholders: [
        { category: "Promoters", percentage: 75.25, shares: "3,76,25,000" },
        { category: "Retail And Others", percentage: 18.50, shares: "92,50,000" },
        { category: "Other Domestic Institutions", percentage: 4.15, shares: "20,75,000" },
        { category: "Foreign Institutional Investors", percentage: 2.10, shares: "10,50,000" }
      ]
    },
    {
      period: "Sep '24",
      date: "Sep 2024",
      isActive: false,
      shareholders: [
        { category: "Promoters", percentage: 72.85, shares: "3,64,25,000" },
        { category: "Retail And Others", percentage: 19.75, shares: "98,75,000" },
        { category: "Other Domestic Institutions", percentage: 5.20, shares: "26,00,000" },
        { category: "Foreign Institutional Investors", percentage: 2.20, shares: "11,00,000" }
      ]
    },
    {
      period: "Dec '24",
      date: "Dec 2024",
      isActive: false,
      shareholders: [
        { category: "Promoters", percentage: 69.15, shares: "3,45,75,000" },
        { category: "Retail And Others", percentage: 22.40, shares: "1,12,00,000" },
        { category: "Other Domestic Institutions", percentage: 6.25, shares: "31,25,000" },
        { category: "Foreign Institutional Investors", percentage: 2.20, shares: "11,00,000" }
      ]
    },
    {
      period: "Mar '25",
      date: "Mar 2025",
      isActive: false,
      shareholders: [
        { category: "Promoters", percentage: 65.80, shares: "3,29,00,000" },
        { category: "Retail And Others", percentage: 25.45, shares: "1,27,25,000" },
        { category: "Other Domestic Institutions", percentage: 6.50, shares: "32,50,000" },
        { category: "Foreign Institutional Investors", percentage: 2.25, shares: "11,25,000" }
      ]
    },
    {
      period: "Jun '25",
      date: "Jun 2025",
      isActive: true,
      shareholders: [
        { category: "Promoters", percentage: 62.03, shares: "3,10,15,000" },
        { category: "Retail And Others", percentage: 28.89, shares: "1,44,45,000" },
        { category: "Other Domestic Institutions", percentage: 6.83, shares: "34,15,000" },
        { category: "Foreign Institutional Investors", percentage: 2.25, shares: "11,25,000" }
      ]
    }
  ];

  const [selectedPeriod, setSelectedPeriod] = useState("Jun '25");
  
  const currentPeriodData = shareholdingData.find(data => data.period === selectedPeriod) || shareholdingData[shareholdingData.length - 1];

  const getShareholderIcon = (category: string) => {
    switch (category) {
      case "Promoters": return Building;
      case "Retail And Others": return Users;
      case "Other Domestic Institutions": return UserCheck;
      case "Foreign Institutional Investors": return Share2;
      default: return Users;
    }
  };

  const getShareholderColor = (category: string) => {
    switch (category) {
      case "Promoters": return "bg-green-500";
      case "Retail And Others": return "bg-blue-500";
      case "Other Domestic Institutions": return "bg-purple-500";
      case "Foreign Institutional Investors": return "bg-orange-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-2xl font-medium leading-tight text-foreground">
            Performance Reports
          </h1>
          <p className="text-sm font-normal leading-normal text-muted-foreground">
            Comprehensive peer analysis and valuation benchmarking
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="text-sm font-medium leading-normal gap-2">
            <Download className="h-4 w-4" />
            Export Data
          </Button>
          <Button className="text-sm font-medium leading-normal gap-2">
            <FileText className="h-4 w-4" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Key Performance Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              Sector Rank
            </CardTitle>
            <Target className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-medium leading-tight text-blue-600">#3</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              of 15 peers
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              Valuation Premium
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-medium leading-tight text-green-600">+15.2%</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              vs sector average
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              P/E Multiple
            </CardTitle>
            <BarChart3 className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-medium leading-tight text-purple-600">28.5x</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              FY25E earnings
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              Analyst Rating
            </CardTitle>
            <Users className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-medium leading-tight text-orange-600">4.2</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              Buy: 8, Hold: 3
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Shareholding Pattern Analysis */}
      <Card className="p-6">
        <CardHeader className="pb-6">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base font-medium leading-normal text-foreground">
                Shareholding Pattern
              </CardTitle>
              <CardDescription className="text-sm font-normal leading-normal text-muted-foreground">
                Evolution of shareholder composition since IPO listing
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-32 text-sm font-normal leading-normal">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {shareholdingData.map((period) => (
                    <SelectItem key={period.period} value={period.period} className="text-sm font-normal leading-normal">
                      {period.period}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm" className="text-xs font-medium leading-normal gap-1">
                <Download className="h-3 w-3" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Time Period Selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {shareholdingData.map((period) => (
              <Button
                key={period.period}
                variant={selectedPeriod === period.period ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedPeriod(period.period)}
                className={`text-xs font-medium leading-normal whitespace-nowrap ${
                  selectedPeriod === period.period 
                    ? "bg-primary text-primary-foreground" 
                    : "hover:bg-accent"
                }`}
              >
                {period.period}
              </Button>
            ))}
          </div>

          {/* Current Period Summary */}
          <div className="grid gap-4 md:grid-cols-4">
            {currentPeriodData.shareholders.map((shareholder, index) => {
              const IconComponent = getShareholderIcon(shareholder.category);
              return (
                <Card key={index} className="p-4 bg-muted/30">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2 rounded-full ${getShareholderColor(shareholder.category)}`}>
                      <IconComponent className="h-4 w-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium leading-normal text-foreground">
                        {shareholder.category}
                      </p>
                      <p className="text-xs font-normal leading-normal text-muted-foreground">
                        {shareholder.shares} shares
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-medium leading-tight text-foreground">
                        {shareholder.percentage}%
                      </span>
                    </div>
                    <div className="w-full bg-border rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${getShareholderColor(shareholder.category)}`}
                        style={{ width: `${Math.min(shareholder.percentage, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Shareholding Visualization */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium leading-normal text-foreground">
                Shareholding Distribution - {currentPeriodData.date}
              </h4>
              <div className="flex items-center gap-2">
                <Info className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs font-normal leading-normal text-muted-foreground">
                  Based on latest filing data
                </span>
              </div>
            </div>
            
            <div className="space-y-3">
              {currentPeriodData.shareholders.map((shareholder, index) => {
                const IconComponent = getShareholderIcon(shareholder.category);
                return (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${getShareholderColor(shareholder.category)}`}></div>
                        <span className="text-sm font-normal leading-normal text-foreground">
                          {shareholder.category}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-medium leading-normal text-foreground">
                          {shareholder.percentage}%
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3"></div>
                      <div className="flex-1 bg-border rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${getShareholderColor(shareholder.category)}`}
                          style={{ width: `${shareholder.percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-normal leading-normal text-muted-foreground w-20 text-right">
                        {shareholder.shares}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Historical Trend Analysis */}
          <div className="border-t border-border pt-4">
            <h4 className="text-sm font-medium leading-normal text-foreground mb-4">
              Shareholding Trend Analysis
            </h4>
            <div className="space-y-3">
              {currentPeriodData.shareholders.map((currentShareholder, index) => {
                const previousPeriodData = shareholdingData[shareholdingData.length - 2];
                const previousShareholder = previousPeriodData?.shareholders.find(
                  s => s.category === currentShareholder.category
                );
                const change = previousShareholder ? 
                  (currentShareholder.percentage - previousShareholder.percentage).toFixed(2) : "0.00";
                const isPositive = parseFloat(change) >= 0;
                
                return (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/20">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${getShareholderColor(currentShareholder.category)}`}></div>
                      <span className="text-sm font-normal leading-normal text-foreground">
                        {currentShareholder.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium leading-normal text-foreground">
                        {currentShareholder.percentage}%
                      </span>
                      <div className="flex items-center gap-1">
                        {isPositive ? (
                          <ArrowUpRight className="h-3 w-3 text-green-600" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3 text-red-600" />
                        )}
                        <span className={`text-xs font-normal leading-normal ${
                          isPositive ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {isPositive ? '+' : ''}{change}%
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Regulatory Compliance Status */}
      <Card className="p-6">
        <CardHeader className="pb-6">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-medium leading-normal text-foreground">
              Shareholding Compliance Status
            </CardTitle>
            <Badge variant="secondary" className="text-xs font-medium leading-normal bg-green-50 text-green-700 border-green-200">
              Compliant
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3">
              <h4 className="text-sm font-medium leading-normal text-foreground">SEBI Requirements</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 border border-green-200">
                  <span className="text-sm font-normal leading-normal text-foreground">Minimum Public Holding</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium leading-normal text-green-700">37.97%</span>
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 border border-green-200">
                  <span className="text-sm font-normal leading-normal text-foreground">Promoter Lock-in Period</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium leading-normal text-green-700">Active</span>
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50 border border-blue-200">
                  <span className="text-sm font-normal leading-normal text-foreground">Next Filing Due</span>
                  <span className="text-sm font-medium leading-normal text-blue-700">Sep 30, 2025</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="text-sm font-medium leading-normal text-foreground">Market Metrics</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <span className="text-sm font-normal leading-normal text-foreground">Free Float Market Cap</span>
                  <span className="text-sm font-medium leading-normal text-foreground">₹1,987Cr</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <span className="text-sm font-normal leading-normal text-foreground">Avg Daily Trading Volume</span>
                  <span className="text-sm font-medium leading-normal text-foreground">1.2M shares</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <span className="text-sm font-normal leading-normal text-foreground">Liquidity Score</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium leading-normal text-foreground">High</span>
                    <div className="w-12 h-2 bg-green-500 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sector Analysis */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-4">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-medium leading-normal">
              Sector Performance Ranking
            </CardTitle>
            <CardDescription className="text-sm font-normal leading-normal">
              Performance vs technology sector peers
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {[
                { position: 1, company: "Tech Leader Corp", performance: "+35.2%", color: "text-green-600" },
                { position: 2, company: "Innovation Systems", performance: "+28.8%", color: "text-green-600" },
                { position: 3, company: "TechCorp Solutions", performance: "+24.8%", color: "text-blue-600", isOwnCompany: true },
                { position: 4, company: "Digital Dynamics", performance: "+19.4%", color: "text-green-600" },
                { position: 5, company: "NextGen Tech", performance: "+15.7%", color: "text-orange-600" },
              ].map((item, index) => (
                <div key={index} className={`flex items-center justify-between p-3 rounded-md ${item.isOwnCompany ? 'bg-blue-50 border border-blue-200' : 'bg-muted/30'}`}>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-background border border-border">
                      <span className="text-xs font-medium leading-normal">{item.position}</span>
                    </div>
                    <span className="text-sm font-normal leading-normal">{item.company}</span>
                    {item.isOwnCompany && (
                      <Badge variant="secondary" className="text-xs font-medium leading-normal bg-blue-100 text-blue-700 border-blue-200">
                        You
                      </Badge>
                    )}
                  </div>
                  <span className={`text-sm font-medium leading-normal ${item.color}`}>
                    {item.performance}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-medium leading-normal">
              Valuation Metrics Comparison
            </CardTitle>
            <CardDescription className="text-sm font-normal leading-normal">
              Key financial ratios vs sector median
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              {[
                { metric: "P/E Ratio (FY25E)", ourValue: "28.5x", sectorMedian: "24.8x", isAbove: true },
                { metric: "EV/Revenue (FY25E)", ourValue: "1.8x", sectorMedian: "2.1x", isAbove: false },
                { metric: "ROE (FY25E)", ourValue: "18.5%", sectorMedian: "16.2%", isAbove: true },
                { metric: "Revenue Growth", ourValue: "24.2%", sectorMedian: "18.7%", isAbove: true },
                { metric: "EBITDA Margin", ourValue: "22.8%", sectorMedian: "19.5%", isAbove: true },
              ].map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-normal leading-normal text-foreground">{item.metric}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium leading-normal text-foreground">{item.ourValue}</span>
                      {item.isAbove ? (
                        <ArrowUpRight className="h-3 w-3 text-green-600" />
                      ) : (
                        <ArrowDownRight className="h-3 w-3 text-blue-600" />
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs font-normal leading-normal text-muted-foreground">
                    <span>Sector median: {item.sectorMedian}</span>
                    <span className={item.isAbove ? "text-green-600" : "text-blue-600"}>
                      {item.isAbove ? "Above sector" : "Below sector"}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1">
                    <div 
                      className={`h-1 rounded-full ${item.isAbove ? "bg-green-500" : "bg-blue-500"}`}
                      style={{ width: item.isAbove ? "65%" : "45%" }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function MarketInsightsView() {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-medium leading-tight text-foreground">
          Market Insights
        </h1>
        <p className="text-sm font-normal leading-normal text-muted-foreground">
          Strategic market intelligence and competitive analysis
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-4">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-medium leading-normal">
              Sector Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-normal leading-normal">Technology</span>
                <Badge variant="secondary" className="text-xs font-medium leading-normal bg-green-50 text-green-700 border-green-200">+12.5%</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-normal leading-normal">Your Company</span>
                <Badge variant="secondary" className="text-xs font-medium leading-normal bg-blue-50 text-blue-700 border-blue-200">+24.8%</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-normal leading-normal">NIFTY 50</span>
                <Badge variant="secondary" className="text-xs font-medium leading-normal bg-gray-50 text-gray-700 border-gray-200">+8.2%</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-medium leading-normal">
              Peer Comparison
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-normal leading-normal">Market Position</span>
                <span className="text-sm font-medium leading-normal">#3 of 15</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-normal leading-normal">Valuation Premium</span>
                <span className="text-sm font-medium leading-normal text-green-600">+15%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-normal leading-normal">Volume Rank</span>
                <span className="text-sm font-medium leading-normal">#2 of 15</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-medium leading-normal">
              Analyst Coverage
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-normal leading-normal">Buy Ratings</span>
                <span className="text-sm font-medium leading-normal text-green-600">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-normal leading-normal">Hold Ratings</span>
                <span className="text-sm font-medium leading-normal text-orange-600">3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-normal leading-normal">Target Price</span>
                <span className="text-sm font-medium leading-normal">₹1,450</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function AnalyticsSettingsView() {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-medium leading-tight text-foreground">
          Analytics Settings
        </h1>
        <p className="text-sm font-normal leading-normal text-muted-foreground">
          Configure analytics preferences and data sources
        </p>
      </div>

      <Card className="p-4">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-medium leading-normal">
            Analytics Configuration
          </CardTitle>
          <CardDescription className="text-sm font-normal leading-normal">
            Customize your analytics dashboard and reporting preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-normal leading-normal">Real-time Data Updates</span>
              <Badge variant="secondary" className="text-xs font-medium leading-normal bg-green-50 text-green-700 border-green-200">Enabled</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-normal leading-normal">Email Report Frequency</span>
              <Badge variant="outline" className="text-xs font-medium leading-normal">Daily</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-normal leading-normal">Data Retention Period</span>
              <Badge variant="outline" className="text-xs font-medium leading-normal">2 Years</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}