import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { 
  Search, 
  Filter, 
  Eye, 
  AlertTriangle, 
  Building2, 
  Plus,
  MoreHorizontal,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';

export function CompanyManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [riskFilter, setRiskFilter] = useState('all');
  const [sectorFilter, setSectorFilter] = useState('all');

  const companies = [
    {
      id: 1,
      name: 'Reliance Industries Ltd',
      symbol: 'RELIANCE',
      sector: 'Oil & Gas',
      marketCap: '₹15,47,329 Cr',
      riskLevel: 'High',
      surveillance: 'Active',
      lastPrice: '₹2,847.50',
      change: '+1.2%',
      alerts: 5,
      trend: 'up'
    },
    {
      id: 2,
      name: 'HDFC Bank Ltd',
      symbol: 'HDFCBANK',
      sector: 'Banking',
      marketCap: '₹8,42,156 Cr',
      riskLevel: 'Medium',
      surveillance: 'Monitoring',
      lastPrice: '₹1,534.75',
      change: '-0.8%',
      alerts: 2,
      trend: 'down'
    },
    {
      id: 3,
      name: 'Tata Consultancy Services',
      symbol: 'TCS',
      sector: 'IT Services',
      marketCap: '₹14,26,789 Cr',
      riskLevel: 'Critical',
      surveillance: 'Investigation',
      lastPrice: '₹3,892.40',
      change: '+2.1%',
      alerts: 8,
      trend: 'up'
    },
    {
      id: 4,
      name: 'Infosys Ltd',
      symbol: 'INFY',
      sector: 'IT Services',
      marketCap: '₹6,84,321 Cr',
      riskLevel: 'High',
      surveillance: 'Active',
      lastPrice: '₹1,642.30',
      change: '+1.5%',
      alerts: 4,
      trend: 'up'
    },
    {
      id: 5,
      name: 'ITC Ltd',
      symbol: 'ITC',
      sector: 'FMCG',
      marketCap: '₹5,23,467 Cr',
      riskLevel: 'Low',
      surveillance: 'Routine',
      lastPrice: '₹421.85',
      change: '-0.3%',
      alerts: 1,
      trend: 'down'
    },
    {
      id: 6,
      name: 'Hindustan Unilever Ltd',
      symbol: 'HINDUNILVR',
      sector: 'FMCG',
      marketCap: '₹5,67,234 Cr',
      riskLevel: 'Medium',
      surveillance: 'Monitoring',
      lastPrice: '₹2,398.60',
      change: '+0.7%',
      alerts: 2,
      trend: 'up'
    }
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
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

  const getSurveillanceColor = (status: string) => {
    switch (status) {
      case 'Investigation':
        return 'bg-destructive text-destructive-foreground';
      case 'Active':
        return 'bg-orange-500 text-white';
      case 'Monitoring':
        return 'bg-blue-500 text-white';
      case 'Routine':
        return 'bg-green-500 text-white';
      default:
        return 'bg-secondary text-secondary-foreground';
    }
  };

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.symbol.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRisk = riskFilter === 'all' || company.riskLevel.toLowerCase() === riskFilter;
    const matchesSector = sectorFilter === 'all' || company.sector === sectorFilter;
    
    return matchesSearch && matchesRisk && matchesSector;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Company Management</h1>
          <p className="text-muted-foreground">Monitor and manage companies under surveillance</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Company
        </Button>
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
                  placeholder="Search companies or symbols..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={riskFilter} onValueChange={setRiskFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Risk Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Risk Levels</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sectorFilter} onValueChange={setSectorFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Sector" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sectors</SelectItem>
                <SelectItem value="Banking">Banking</SelectItem>
                <SelectItem value="IT Services">IT Services</SelectItem>
                <SelectItem value="Oil & Gas">Oil & Gas</SelectItem>
                <SelectItem value="FMCG">FMCG</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Companies Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Companies ({filteredCompanies.length})
          </CardTitle>
          <CardDescription>
            Companies currently under surveillance monitoring
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead>Sector</TableHead>
                <TableHead>Market Cap</TableHead>
                <TableHead>Last Price</TableHead>
                <TableHead>Risk Level</TableHead>
                <TableHead>Surveillance</TableHead>
                <TableHead>Alerts</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCompanies.map((company) => (
                <TableRow key={company.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{company.name}</div>
                      <div className="text-sm text-muted-foreground">{company.symbol}</div>
                    </div>
                  </TableCell>
                  <TableCell>{company.sector}</TableCell>
                  <TableCell>{company.marketCap}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span>{company.lastPrice}</span>
                      <div className={`flex items-center gap-1 text-xs ${
                        company.trend === 'up' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {company.trend === 'up' ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        {company.change}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getRiskColor(company.riskLevel)}>
                      {company.riskLevel}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={getSurveillanceColor(company.surveillance)}>
                      {company.surveillance}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <AlertTriangle className="h-4 w-4 text-orange-500" />
                      <span>{company.alerts}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <AlertTriangle className="h-4 w-4 mr-2" />
                          View Alerts
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Building2 className="h-4 w-4 mr-2" />
                          Edit Company
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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