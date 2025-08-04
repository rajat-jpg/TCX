import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  AlertTriangle, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Search, 
  Filter,
  Bell,
  Eye,
  FileText,
  AlertCircle
} from 'lucide-react';

export function SurveillanceAlerts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const alerts = [
    {
      id: 'ALT-2024-001',
      timestamp: '2024-01-31 10:45:00',
      company: 'Reliance Industries Ltd',
      symbol: 'RELIANCE',
      alertType: 'Price Manipulation',
      description: 'Unusual price movement detected with high volume spikes',
      severity: 'High',
      status: 'Active',
      assignedTo: 'Analyst A',
      priority: 1,
      riskScore: 8.5
    },
    {
      id: 'ALT-2024-002',
      timestamp: '2024-01-31 09:32:00',
      company: 'HDFC Bank Ltd',
      symbol: 'HDFCBANK',
      alertType: 'Unusual Volume',
      description: 'Trading volume 300% above average in last 30 minutes',
      severity: 'Medium',
      status: 'Under Review',
      assignedTo: 'Analyst B',
      priority: 2,
      riskScore: 6.2
    },
    {
      id: 'ALT-2024-003',
      timestamp: '2024-01-31 09:15:00',
      company: 'Tata Consultancy Services',
      symbol: 'TCS',
      alertType: 'Insider Trading',
      description: 'Potential insider trading activity detected before earnings announcement',
      severity: 'Critical',
      status: 'Investigating',
      assignedTo: 'Senior Analyst',
      priority: 1,
      riskScore: 9.3
    },
    {
      id: 'ALT-2024-004',
      timestamp: '2024-01-31 08:47:00',
      company: 'Infosys Ltd',
      symbol: 'INFY',
      alertType: 'Market Abuse',
      description: 'Coordinated trading patterns suggesting market manipulation',
      severity: 'High',
      status: 'Active',
      assignedTo: 'Analyst C',
      priority: 1,
      riskScore: 7.8
    },
    {
      id: 'ALT-2024-005',
      timestamp: '2024-01-31 08:20:00',
      company: 'ITC Ltd',
      symbol: 'ITC',
      alertType: 'Disclosure Violation',
      description: 'Late disclosure of material information',
      severity: 'Medium',
      status: 'Resolved',
      assignedTo: 'Analyst D',
      priority: 3,
      riskScore: 5.1
    },
    {
      id: 'ALT-2024-006',
      timestamp: '2024-01-30 16:30:00',
      company: 'Adani Enterprises',
      symbol: 'ADANIENT',
      alertType: 'Volatility Alert',
      description: 'Extreme price volatility observed in after-market hours',
      severity: 'Critical',
      status: 'Closed',
      assignedTo: 'Senior Analyst',
      priority: 1,
      riskScore: 9.0
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return 'bg-destructive text-destructive-foreground';
      case 'High':
        return 'bg-orange-500 text-white';
      case 'Medium':
        return 'bg-yellow-500 text-white';
      case 'Low':
        return 'bg-green-500 text-white';
      default:
        return 'bg-secondary text-secondary-foreground';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-red-500 text-white';
      case 'Under Review':
        return 'bg-blue-500 text-white';
      case 'Investigating':
        return 'bg-purple-500 text-white';
      case 'Resolved':
        return 'bg-green-500 text-white';
      case 'Closed':
        return 'bg-gray-500 text-white';
      default:
        return 'bg-secondary text-secondary-foreground';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
        return <AlertTriangle className="h-4 w-4" />;
      case 'Under Review':
        return <Clock className="h-4 w-4" />;
      case 'Investigating':
        return <Eye className="h-4 w-4" />;
      case 'Resolved':
        return <CheckCircle className="h-4 w-4" />;
      case 'Closed':
        return <XCircle className="h-4 w-4" />;
      default:
        return <AlertCircle className="h-4 w-4" />;
    }
  };

  const filteredAlerts = alerts.filter(alert => {
    const matchesSearch = alert.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.alertType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = severityFilter === 'all' || alert.severity.toLowerCase() === severityFilter;
    const matchesStatus = statusFilter === 'all' || alert.status.toLowerCase().replace(' ', '') === statusFilter;
    
    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const getAlertsByStatus = (status: string) => {
    return alerts.filter(alert => alert.status === status);
  };

  const alertStats = {
    total: alerts.length,
    active: getAlertsByStatus('Active').length,
    review: getAlertsByStatus('Under Review').length,
    investigating: getAlertsByStatus('Investigating').length,
    resolved: getAlertsByStatus('Resolved').length
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Surveillance Alerts</h1>
          <p className="text-muted-foreground">Monitor and manage real-time surveillance alerts</p>
        </div>
        <Button>
          <Bell className="h-4 w-4 mr-2" />
          Create Alert
        </Button>
      </div>

      {/* Alert Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">{alertStats.total}</p>
                <p className="text-sm text-muted-foreground">Total Alerts</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-500" />
              <div>
                <p className="text-2xl font-bold">{alertStats.active}</p>
                <p className="text-sm text-muted-foreground">Active</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-2xl font-bold">{alertStats.review}</p>
                <p className="text-sm text-muted-foreground">Under Review</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Eye className="h-5 w-5 text-purple-500" />
              <div>
                <p className="text-2xl font-bold">{alertStats.investigating}</p>
                <p className="text-sm text-muted-foreground">Investigating</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-2xl font-bold">{alertStats.resolved}</p>
                <p className="text-sm text-muted-foreground">Resolved</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters & Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search alerts, companies, or alert types..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={severityFilter} onValueChange={setSeverityFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severities</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="underreview">Under Review</SelectItem>
                <SelectItem value="investigating">Investigating</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Alerts Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Surveillance Alerts ({filteredAlerts.length})
          </CardTitle>
          <CardDescription>
            Real-time surveillance alerts requiring attention
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Alert ID</TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Alert Type</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Risk Score</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAlerts.map((alert) => (
                <TableRow key={alert.id}>
                  <TableCell className="font-mono text-sm">{alert.id}</TableCell>
                  <TableCell className="text-sm">{alert.timestamp}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{alert.company}</div>
                      <div className="text-sm text-muted-foreground">{alert.symbol}</div>
                    </div>
                  </TableCell>
                  <TableCell>{alert.alertType}</TableCell>
                  <TableCell>
                    <Badge className={getSeverityColor(alert.severity)}>
                      {alert.severity}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(alert.status)}>
                      <span className="flex items-center gap-1">
                        {getStatusIcon(alert.status)}
                        {alert.status}
                      </span>
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <span className={`font-medium ${alert.riskScore >= 8 ? 'text-red-600' : 
                        alert.riskScore >= 6 ? 'text-orange-600' : 'text-green-600'}`}>
                        {alert.riskScore}
                      </span>
                      <span className="text-muted-foreground">/10</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{alert.assignedTo}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <FileText className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}