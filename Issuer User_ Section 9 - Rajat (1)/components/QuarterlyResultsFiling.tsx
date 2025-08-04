/**
 * SCREEN: 9.4.x
 * COMPONENT: QuarterlyResultsFiling (Financial Metrics Dashboard)
 * DEPARTMENT: Post-Listing & Analytics
 * 
 * DESCRIPTION: Dedicated financial metrics dashboard for quarterly results filing compliance
 * LAST_MODIFIED: 2025-08-01
 * VERSION: 1.1.0
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - ShadCN UI (cards, badges, buttons, tabs)
 * - Lucide React (icons)
 * - Recharts (financial charts)
 * - React (useState hook)
 * 
 * NOTES:
 * - Screen 9.4.1: Main quarterly results filing dashboard with 8 financial metrics
 * - Includes AI-powered compliance assistant with approve/edit functionality
 * - Professional financial charts with educational explanations
 * - Explicit typography and spacing overrides per guidelines
 * - Educational content explains relevance for future company value
 * - v1.1.0: Removed Performance Analysis tab, simplified to 2-tab interface
 */

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Shield, 
  CheckCircle,
  ChevronLeft,
  Send,
  Save,
  Eye,
  ThumbsUp,
  ThumbsDown,
  Edit3,
  FileText,
  TrendingUp,
  BarChart3
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';

interface QuarterlyResultsFilingProps {
  activeView: string;
}

export function QuarterlyResultsFiling({ activeView }: QuarterlyResultsFilingProps) {
  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <FinancialMetricsDashboard />;
      case 'metrics':
        return <FinancialMetricsDashboard />;
      case 'review':
        return <MetricsReviewView />;
      case 'submission':
        return <SubmissionView />;
      default:
        return <FinancialMetricsDashboard />;
    }
  };

  return renderActiveView();
}

// Screen 9.4.1 - Main Financial Metrics Dashboard
function FinancialMetricsDashboard() {
  const [selectedTab, setSelectedTab] = useState('overview');

  // Mock financial data for quarterly results filing
  const financialData = {
    vnb: [
      { quarter: 'Q1 2024', value: 450, growth: 12 },
      { quarter: 'Q2 2024', value: 520, growth: 15 },
      { quarter: 'Q3 2024', value: 580, growth: 11 },
      { quarter: 'Q4 2024', value: 650, growth: 12 },
      { quarter: 'Q1 2025', value: 720, growth: 11 }
    ],
    vnbMargin: [
      { quarter: 'Q1 2024', margin: 18.5 },
      { quarter: 'Q2 2024', margin: 19.2 },
      { quarter: 'Q3 2024', margin: 20.1 },
      { quarter: 'Q4 2024', margin: 21.5 },
      { quarter: 'Q1 2025', margin: 22.3 }
    ],
    ape: [
      { quarter: 'Q1 2024', ape: 2800, individual: 1800, group: 1000 },
      { quarter: 'Q2 2024', ape: 3200, individual: 2100, group: 1100 },
      { quarter: 'Q3 2024', ape: 3600, individual: 2400, group: 1200 },
      { quarter: 'Q4 2024', ape: 4100, individual: 2800, group: 1300 },
      { quarter: 'Q1 2025', ape: 4500, individual: 3100, group: 1400 }
    ],
    productMix: [
      { name: 'Protection', value: 35, color: '#8884d8' },
      { name: 'Savings', value: 25, color: '#82ca9d' },
      { name: 'ULIP', value: 30, color: '#ffc658' },
      { name: 'Annuity', value: 10, color: '#ff7300' }
    ],
    distributionMix: [
      { name: 'Agency', value: 45, color: '#8884d8' },
      { name: 'Bancassurance', value: 30, color: '#82ca9d' },
      { name: 'Direct', value: 15, color: '#ffc658' },
      { name: 'Online', value: 10, color: '#ff7300' }
    ],
    persistency: [
      { quarter: 'Q1 2024', month13: 85, month25: 78, month37: 72 },
      { quarter: 'Q2 2024', month13: 87, month25: 80, month37: 74 },
      { quarter: 'Q3 2024', month13: 89, month25: 82, month37: 76 },
      { quarter: 'Q4 2024', month13: 91, month25: 84, month37: 78 },
      { quarter: 'Q1 2025', month13: 92, month25: 85, month37: 79 }
    ],
    solvency: [
      { quarter: 'Q1 2024', ratio: 195 },
      { quarter: 'Q2 2024', ratio: 208 },
      { quarter: 'Q3 2024', ratio: 215 },
      { quarter: 'Q4 2024', ratio: 220 },
      { quarter: 'Q1 2025', ratio: 225 }
    ],
    premiums: [
      { quarter: 'Q1 2024', firstYear: 2800, renewal: 8500 },
      { quarter: 'Q2 2024', firstYear: 3200, renewal: 9200 },
      { quarter: 'Q3 2024', firstYear: 3600, renewal: 9800 },
      { quarter: 'Q4 2024', firstYear: 4100, renewal: 10500 },
      { quarter: 'Q1 2025', firstYear: 4500, renewal: 11200 }
    ]
  };

  return (
    <div className="flex flex-1 h-screen overflow-hidden">
      {/* Main Financial Dashboard Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-border bg-background px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="h-6 w-6 text-primary" />
              <div>
                <h1 className="text-lg font-medium leading-normal text-foreground">
                  Quarterly Results Filing - Financial Metrics
                </h1>
                <p className="text-sm font-normal leading-normal text-muted-foreground">
                  Q1 FY25 Financial Performance Dashboard • Due: 2025-08-15
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="text-sm font-medium leading-normal gap-1">
                <Eye className="h-4 w-4" />
                Preview
              </Button>
              <Button size="sm" className="text-sm font-medium leading-normal gap-1">
                <Send className="h-4 w-4" />
                Submit Filing
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="border-b border-border bg-background">
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
            <div className="px-6">
              <TabsList className="grid grid-cols-2 w-fit">
                <TabsTrigger value="overview" className="text-sm font-medium leading-normal">
                  Financial Overview
                </TabsTrigger>
                <TabsTrigger value="metrics" className="text-sm font-medium leading-normal">
                  Key Metrics
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-hidden">
              <TabsContent value="overview" className="h-full mt-0">
                <OverviewMetricsView financialData={financialData} />
              </TabsContent>
              <TabsContent value="metrics" className="h-full mt-0">
                <DetailedMetricsView financialData={financialData} />
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>

      {/* Enhanced AI Assistant Sidebar for Financial Metrics */}
      <div className="w-80 border-l border-border bg-background flex flex-col">
        {/* AI Assistant Header */}
        <div className="p-4 border-b border-border bg-muted/30">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <h3 className="text-sm font-medium leading-normal text-foreground">
                Compliance Assistant
              </h3>
              <Badge variant="secondary" className="text-xs font-medium leading-normal bg-blue-600 text-white border-blue-600 px-2 py-0.5 rounded-full">
                AI
              </Badge>
            </div>
          </div>
          
          <div className="flex items-center gap-3 text-xs font-medium leading-normal">
            <div className="flex items-center gap-2 px-2 py-1 rounded bg-accent text-accent-foreground">
              <div className="h-2 w-2 rounded-full bg-green-500"></div>
              <span>Financial Data</span>
              <Badge variant="secondary" className="text-xs font-medium leading-normal bg-green-600 text-white border-green-600 px-1.5 py-0.5 rounded-full ml-1">
                8
              </Badge>
            </div>
          </div>
        </div>

        {/* Metric Review Items */}
        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            {[
              {
                title: 'VNB Growth Validation',
                description: 'VNB growth of 11% YoY appears consistent with industry benchmarks',
                status: 'approved',
                metric: 'VNB'
              },
              {
                title: 'VNB Margin Improvement',
                description: 'Margin expansion to 22.3% shows strong operational efficiency',
                status: 'approved',
                metric: 'VNB Margin'
              },
              {
                title: 'APE Growth Trend',
                description: 'APE growth of 60% YoY may need additional explanation for sustainability',
                status: 'review',
                metric: 'APE'
              },
              {
                title: 'Product Mix Balance',
                description: 'Product diversification shows healthy risk distribution',
                status: 'approved',
                metric: 'Product Mix'
              },
              {
                title: 'Distribution Strategy',
                description: 'Agency-heavy distribution (45%) aligns with market standards',
                status: 'approved',
                metric: 'Distribution'
              },
              {
                title: 'Persistency Performance',
                description: 'Improving persistency ratios demonstrate customer satisfaction',
                status: 'approved',
                metric: 'Persistency'
              },
              {
                title: 'Solvency Strength',
                description: 'Solvency ratio of 225% provides strong regulatory buffer',
                status: 'approved',
                metric: 'Solvency'
              },
              {
                title: 'Premium Growth',
                description: 'Balanced growth between new and renewal premiums shows healthy portfolio',
                status: 'approved',
                metric: 'Premiums'
              }
            ].map((item, index) => (
              <div key={index} className="p-3 rounded-md border border-border hover:bg-accent/50 transition-colors duration-150">
                <div className="flex items-start gap-3">
                  <div className={`h-2 w-2 rounded-full mt-2 ${item.status === 'approved' ? 'bg-green-500' : 'bg-orange-500'}`}></div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium leading-normal">{item.title}</h4>
                      <Badge variant="outline" className="text-xs font-medium leading-normal">
                        {item.metric}
                      </Badge>
                    </div>
                    <p className="text-xs font-normal leading-normal text-muted-foreground">
                      {item.description}
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      {item.status === 'review' ? (
                        <>
                          <Button size="sm" variant="outline" className="h-6 px-2 text-xs font-medium leading-normal gap-1">
                            <ThumbsUp className="h-3 w-3" />
                            Approve
                          </Button>
                          <Button size="sm" variant="outline" className="h-6 px-2 text-xs font-medium leading-normal gap-1">
                            <Edit3 className="h-3 w-3" />
                            Edit
                          </Button>
                        </>
                      ) : (
                        <div className="flex items-center gap-1 text-xs font-medium leading-normal text-green-600">
                          <CheckCircle className="h-3 w-3" />
                          Approved
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}

// Overview Tab - Key Financial Highlights
function OverviewMetricsView({ financialData }: { financialData: any }) {
  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Summary Cards */}
        <div className="grid gap-6 lg:grid-cols-4">
          <Card className="p-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium leading-normal text-muted-foreground">VNB Growth</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              <div className="text-2xl font-medium leading-tight text-foreground">11%</div>
              <p className="text-xs font-normal leading-normal text-green-600">YoY Growth</p>
            </CardContent>
          </Card>

          <Card className="p-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium leading-normal text-muted-foreground">VNB Margin</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              <div className="text-2xl font-medium leading-tight text-foreground">22.3%</div>
              <p className="text-xs font-normal leading-normal text-green-600">+0.8% QoQ</p>
            </CardContent>
          </Card>

          <Card className="p-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium leading-normal text-muted-foreground">APE Growth</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              <div className="text-2xl font-medium leading-tight text-foreground">60%</div>
              <p className="text-xs font-normal leading-normal text-green-600">YoY Growth</p>
            </CardContent>
          </Card>

          <Card className="p-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium leading-normal text-muted-foreground">Solvency Ratio</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              <div className="text-2xl font-medium leading-tight text-foreground">225%</div>
              <p className="text-xs font-normal leading-normal text-green-600">Strong Position</p>
            </CardContent>
          </Card>
        </div>

        {/* Row 1: VNB and VNB Margin */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* VNB Chart */}
          <Card className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-medium leading-normal text-foreground">Value of New Business (VNB)</h3>
                <p className="text-sm font-normal leading-normal text-muted-foreground">
                  VNB measures the profitability of new policies sold and is a key indicator of future earnings potential.
                  Higher VNB growth demonstrates the company's ability to generate sustainable long-term value.
                </p>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={financialData.vnb}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="quarter" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip />
                    <Area type="monotone" dataKey="value" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>

          {/* VNB Margin Chart */}
          <Card className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-medium leading-normal text-foreground">VNB Margin (%)</h3>
                <p className="text-sm font-normal leading-normal text-muted-foreground">
                  VNB margin shows profitability efficiency of new business relative to premiums collected.
                  Improving margins indicate better product mix and operational efficiency driving shareholder returns.
                </p>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={financialData.vnbMargin}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="quarter" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip />
                    <Line type="monotone" dataKey="margin" stroke="#82ca9d" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Detailed Metrics Tab - All 8 Financial Charts
function DetailedMetricsView({ financialData }: { financialData: any }) {
  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Row 1: VNB and VNB Margin */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* VNB Chart */}
          <Card className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-medium leading-normal text-foreground">Value of New Business (VNB)</h3>
                <p className="text-sm font-normal leading-normal text-muted-foreground">
                  VNB measures the profitability of new policies sold and is a key indicator of future earnings potential.
                  Higher VNB growth demonstrates the company's ability to generate sustainable long-term value.
                </p>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={financialData.vnb}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="quarter" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip />
                    <Area type="monotone" dataKey="value" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>

          {/* VNB Margin Chart */}
          <Card className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-medium leading-normal text-foreground">VNB Margin (%)</h3>
                <p className="text-sm font-normal leading-normal text-muted-foreground">
                  VNB margin shows profitability efficiency of new business relative to premiums collected.
                  Improving margins indicate better product mix and operational efficiency driving shareholder returns.
                </p>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={financialData.vnbMargin}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="quarter" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip />
                    <Line type="monotone" dataKey="margin" stroke="#82ca9d" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>
        </div>

        {/* Row 2: APE and Product Mix */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* APE Chart */}
          <Card className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-medium leading-normal text-foreground">Annual Premium Equivalent (APE)</h3>
                <p className="text-sm font-normal leading-normal text-muted-foreground">
                  APE represents annualized premium income and is the primary growth metric for life insurance companies.
                  Consistent APE growth indicates strong market position and effective distribution strategy.
                </p>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={financialData.ape}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="quarter" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip />
                    <Bar dataKey="individual" stackId="a" fill="#8884d8" />
                    <Bar dataKey="group" stackId="a" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>

          {/* Product Mix Chart */}
          <Card className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-medium leading-normal text-foreground">Product Mix (% of APE)</h3>
                <p className="text-sm font-normal leading-normal text-muted-foreground">
                  Product diversification reduces risk and optimizes profitability across different customer segments.
                  Balanced mix between protection and savings products ensures stable revenue streams and growth.
                </p>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={financialData.productMix}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {financialData.productMix.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>
        </div>

        {/* Row 3: Distribution Mix and Persistency */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Distribution Mix Chart */}
          <Card className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-medium leading-normal text-foreground">Distribution Mix (% of APE)</h3>
                <p className="text-sm font-normal leading-normal text-muted-foreground">
                  Diversified distribution channels reduce dependency risk and improve market penetration.
                  Multiple touchpoints ensure sustained growth and better customer acquisition across segments.
                </p>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={financialData.distributionMix}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {financialData.distributionMix.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>

          {/* Persistency Chart */}
          <Card className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-medium leading-normal text-foreground">Persistency Ratios (%)</h3>
                <p className="text-sm font-normal leading-normal text-muted-foreground">
                  High persistency indicates customer satisfaction and product quality, directly impacting profitability.
                  Improving persistency ratios demonstrate stronger customer relationships and sustainable business model.
                </p>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={financialData.persistency}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="quarter" className="text-xs" />
                    <YAxis domain={[60, 100]} className="text-xs" />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="month13" stroke="#8884d8" name="13th Month" strokeWidth={2} />
                    <Line type="monotone" dataKey="month25" stroke="#82ca9d" name="25th Month" strokeWidth={2} />
                    <Line type="monotone" dataKey="month37" stroke="#ffc658" name="37th Month" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>
        </div>

        {/* Row 4: Solvency and Premiums */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Solvency Chart */}
          <Card className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-medium leading-normal text-foreground">Solvency Ratio (%)</h3>
                <p className="text-sm font-normal leading-normal text-muted-foreground">
                  Solvency ratio measures financial strength and ability to meet policyholder obligations.
                  Strong solvency above regulatory minimums builds investor confidence and supports business growth.
                </p>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={financialData.solvency}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="quarter" className="text-xs" />
                    <YAxis domain={[150, 250]} className="text-xs" />
                    <Tooltip />
                    <Area type="monotone" dataKey="ratio" stroke="#ff7300" fill="#ff7300" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>

          {/* Premium Income Chart */}
          <Card className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-medium leading-normal text-foreground">Premium Income (₹ Crores)</h3>
                <p className="text-sm font-normal leading-normal text-muted-foreground">
                  Premium income shows total business volume with first-year representing growth and renewal indicating retention.
                  Growing renewal premiums demonstrate successful customer retention and long-term value creation.
                </p>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={financialData.premiums}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="quarter" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="firstYear" fill="#8884d8" name="First Year" />
                    <Bar dataKey="renewal" fill="#82ca9d" name="Renewal" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}



// Screen 9.4.2 - Metrics Review View
function MetricsReviewView() {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-medium leading-tight text-foreground">
          Metrics Review & Approval
        </h1>
        <p className="text-sm font-normal leading-normal text-muted-foreground">
          Review and approve financial metrics before quarterly filing submission
        </p>
      </div>
    </div>
  );
}

// Screen 9.4.3 - Submission View
function SubmissionView() {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-medium leading-tight text-foreground">
          Filing Submission
        </h1>
        <p className="text-sm font-normal leading-normal text-muted-foreground">
          Submit quarterly results filing to regulatory authorities
        </p>
      </div>
    </div>
  );
}