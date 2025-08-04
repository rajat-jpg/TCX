import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  FileBarChart, 
  Download, 
  Calendar, 
  TrendingUp,
  PieChart,
  BarChart3,
  FileText,
  Clock
} from 'lucide-react';

export function ReportsAnalytics() {
  const reportTypes = [
    {
      title: 'Daily Surveillance Report',
      description: 'Comprehensive daily surveillance activities and alerts',
      frequency: 'Daily',
      lastGenerated: '2024-01-31 09:00',
      status: 'Ready',
      format: 'PDF, Excel'
    },
    {
      title: 'Weekly Market Analysis',
      description: 'Weekly analysis of market trends and anomalies',
      frequency: 'Weekly',
      lastGenerated: '2024-01-29 18:00',
      status: 'Ready',
      format: 'PDF'
    },
    {
      title: 'Monthly Compliance Report',
      description: 'Monthly compliance and regulatory reporting',
      frequency: 'Monthly',
      lastGenerated: '2024-01-01 10:00',
      status: 'Generating',
      format: 'PDF, Excel'
    },
    {
      title: 'Alert Summary Report',
      description: 'Summary of all surveillance alerts and actions taken',
      frequency: 'Custom',
      lastGenerated: '2024-01-30 16:30',
      status: 'Ready',
      format: 'Excel'
    }
  ];

  const analytics = [
    {
      title: 'Alert Trends',
      value: '↑ 15%',
      description: 'Alerts increased by 15% this month',
      color: 'text-red-500'
    },
    {
      title: 'Response Time',
      value: '12 min',
      description: 'Average alert response time',
      color: 'text-blue-500'
    },
    {
      title: 'Resolution Rate',
      value: '94%',
      description: 'Alerts resolved within SLA',
      color: 'text-green-500'
    },
    {
      title: 'Risk Score',
      value: '7.2/10',
      description: 'Overall market risk assessment',
      color: 'text-orange-500'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ready':
        return 'bg-green-500 text-white';
      case 'Generating':
        return 'bg-blue-500 text-white';
      case 'Failed':
        return 'bg-red-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Reports & Analytics</h1>
          <p className="text-muted-foreground">Generate reports and analyze surveillance data</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Schedule Report
          </Button>
          <Button>
            <FileBarChart className="h-4 w-4 mr-2" />
            Custom Report
          </Button>
        </div>
      </div>

      {/* Analytics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {analytics.map((analytic, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{analytic.title}</span>
                  <TrendingUp className={`h-4 w-4 ${analytic.color}`} />
                </div>
                <div className={`text-2xl font-bold ${analytic.color}`}>
                  {analytic.value}
                </div>
                <p className="text-xs text-muted-foreground">{analytic.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Report Generation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Available Reports */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Available Reports
              </CardTitle>
              <CardDescription>
                Pre-configured reports and analytics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reportTypes.map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="space-y-1">
                      <div className="font-medium">{report.title}</div>
                      <div className="text-sm text-muted-foreground">{report.description}</div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>Frequency: {report.frequency}</span>
                        <span>Last: {report.lastGenerated}</span>
                        <span>Format: {report.format}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(report.status)}>
                        {report.status}
                      </Badge>
                      {report.status === 'Ready' && (
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                      )}
                      {report.status === 'Generating' && (
                        <Button variant="outline" size="sm" disabled>
                          <Clock className="h-4 w-4 mr-1" />
                          Generating...
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Report Controls */}
        <div className="space-y-6">
          {/* Quick Generate */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Generate</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Report Type</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="surveillance">Surveillance Summary</SelectItem>
                    <SelectItem value="alerts">Alert Analysis</SelectItem>
                    <SelectItem value="compliance">Compliance Report</SelectItem>
                    <SelectItem value="trading">Trading Analysis</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Time Period</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">This Week</SelectItem>
                    <SelectItem value="month">This Month</SelectItem>
                    <SelectItem value="quarter">This Quarter</SelectItem>
                    <SelectItem value="custom">Custom Range</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Format</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF</SelectItem>
                    <SelectItem value="excel">Excel</SelectItem>
                    <SelectItem value="csv">CSV</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full">
                <FileBarChart className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </CardContent>
          </Card>

          {/* Analytics Tools */}
          <Card>
            <CardHeader>
              <CardTitle>Analytics Tools</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full justify-start" variant="outline">
                <BarChart3 className="h-4 w-4 mr-2" />
                Alert Analytics
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <PieChart className="h-4 w-4 mr-2" />
                Risk Distribution
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <TrendingUp className="h-4 w-4 mr-2" />
                Trend Analysis
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <FileText className="h-4 w-4 mr-2" />
                Custom Query
              </Button>
            </CardContent>
          </Card>

          {/* Scheduled Reports */}
          <Card>
            <CardHeader>
              <CardTitle>Scheduled Reports</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span>Daily Surveillance</span>
                <Badge variant="outline">09:00 AM</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Weekly Analysis</span>
                <Badge variant="outline">Mon 18:00</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Monthly Compliance</span>
                <Badge variant="outline">1st 10:00 AM</Badge>
              </div>
              <Button variant="outline" size="sm" className="w-full">
                Manage Schedules
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}