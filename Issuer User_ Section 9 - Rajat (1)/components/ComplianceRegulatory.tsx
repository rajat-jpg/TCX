import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { FileText, AlertCircle, FileBarChart, FileCheck, ExternalLink, Calendar, Download } from 'lucide-react';

interface ComplianceRegulatoryProps {
  activeView: string;
}

export function ComplianceRegulatory({ activeView }: ComplianceRegulatoryProps) {
  const getTitle = () => {
    switch (activeView) {
      case 'reports': return 'Regulatory Reports';
      case 'monitor': return 'Compliance Monitor';
      case 'audit': return 'Audit Trail';
      case 'docs': return 'Documentation';
      default: return 'Regulatory Reports';
    }
  };

  const getIcon = () => {
    switch (activeView) {
      case 'reports': return FileText;
      case 'monitor': return AlertCircle;
      case 'audit': return FileBarChart;
      case 'docs': return FileCheck;
      default: return FileText;
    }
  };

  const Icon = getIcon();

  const renderReportsContent = () => (
    <div className="space-y-6">
      {/* Regulatory Reports Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <FileText className="h-5 w-5" />
            Regulatory Reports
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[40%]">Report Name</TableHead>
                <TableHead className="w-[20%]">Status</TableHead>
                <TableHead className="w-[15%]">Period</TableHead>
                <TableHead className="w-[15%]">Last Updated</TableHead>
                <TableHead className="w-[10%] text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>
                  <h4 className="flex items-center gap-3 mb-1">
                    Monthly Compliance Summary
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Comprehensive monthly analysis of compliance metrics, regulatory adherence, and risk assessments.
                  </p>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="rounded-full h-6 w-6 p-0 flex items-center justify-center bg-green-100 text-green-700 text-xs">
                    ✓
                  </Badge>
                </TableCell>
                <TableCell>
                  <span className="text-sm">Monthly</span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>Dec 2024</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <ExternalLink className="h-3 w-3" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Download className="h-3 w-3" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
              
              <TableRow>
                <TableCell>
                  <h4 className="flex items-center gap-3 mb-1">
                    Quarterly Risk Assessment
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Detailed quarterly evaluation of regulatory risks and compliance gaps across all departments.
                  </p>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="rounded-full h-6 w-6 p-0 flex items-center justify-center bg-yellow-100 text-yellow-700 text-xs">
                    !
                  </Badge>
                </TableCell>
                <TableCell>
                  <span className="text-sm">Quarterly</span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>Q4 2024</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <ExternalLink className="h-3 w-3" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Download className="h-3 w-3" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
              
              <TableRow>
                <TableCell>
                  <h4 className="flex items-center gap-3 mb-1">
                    Annual Audit Report
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Comprehensive annual review of compliance performance and regulatory framework adherence.
                  </p>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="rounded-full h-6 w-6 p-0 flex items-center justify-center bg-blue-100 text-blue-700 text-xs">
                    i
                  </Badge>
                </TableCell>
                <TableCell>
                  <span className="text-sm">Annual</span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>2024</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <ExternalLink className="h-3 w-3" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Download className="h-3 w-3" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>
                  <h4 className="flex items-center gap-3 mb-1">
                    Weekly Trading Surveillance Report
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Weekly analysis of trading patterns, unusual activities, and market surveillance findings.
                  </p>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="rounded-full h-6 w-6 p-0 flex items-center justify-center bg-green-100 text-green-700 text-xs">
                    ✓
                  </Badge>
                </TableCell>
                <TableCell>
                  <span className="text-sm">Weekly</span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>Dec 30, 2024</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <ExternalLink className="h-3 w-3" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Download className="h-3 w-3" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>
                  <h4 className="flex items-center gap-3 mb-1">
                    Regulatory Filing Status Report
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Status tracker for all regulatory filings, submissions, and compliance documentation.
                  </p>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="rounded-full h-6 w-6 p-0 flex items-center justify-center bg-red-100 text-red-700 text-xs">
                    ✗
                  </Badge>
                </TableCell>
                <TableCell>
                  <span className="text-sm">Monthly</span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>Nov 2024</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <ExternalLink className="h-3 w-3" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Download className="h-3 w-3" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col gap-2">
              <FileText className="h-5 w-5" />
              Generate Report
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <AlertCircle className="h-5 w-5" />
              View Alerts
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <FileBarChart className="h-5 w-5" />
              Analytics Dashboard
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <Download className="h-5 w-5" />
              Bulk Download
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderDefaultContent = () => (
    <Card>
      <CardHeader>
        <CardTitle>Compliance & Regulatory</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center py-12">
          <Icon className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium mb-2">{getTitle()}</h3>
          <p className="text-muted-foreground">This section will contain comprehensive compliance and regulatory tools</p>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">{getTitle()}</h1>
        <p className="text-muted-foreground">Compliance and regulatory management</p>
      </div>

      {activeView === 'reports' ? renderReportsContent() : renderDefaultContent()}
    </div>
  );
}