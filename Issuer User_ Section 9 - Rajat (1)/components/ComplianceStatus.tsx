/**
 * SCREEN: 1.3.1
 * COMPONENT: ComplianceStatus (Compliance Monitoring)
 * DEPARTMENT: IPO Dashboard
 * 
 * DESCRIPTION: Real-time compliance monitoring and status tracking for IPO process
 * LAST_MODIFIED: 2024-08-01
 * VERSION: 1.0.0
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - ShadCN UI (cards, badges, progress, buttons)
 * - Lucide React (icons)
 * 
 * NOTES:
 * - Monitors SEBI compliance requirements for IPO
 * - Tracks regulatory filing status and deadlines
 * - Shows board resolution compliance status
 * - DLT conversion regulatory compliance
 * - Real-time compliance score and risk assessment
 * - Explicit typography and spacing overrides per guidelines
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  FileText, 
  Users, 
  Building2,
  TrendingUp,
  AlertCircle
} from "lucide-react";

export function ComplianceStatus() {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header Section */}
      <div className="space-y-2">
        <h1 className="text-2xl font-medium leading-tight text-foreground">
          Compliance Status
        </h1>
        <p className="text-sm font-normal leading-normal text-muted-foreground">
          Real-time compliance monitoring and regulatory status tracking for IPO process
        </p>
      </div>

      {/* Compliance Score Overview */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              Overall Compliance
            </CardTitle>
            <Shield className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-medium leading-tight text-green-600">87%</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              Above regulatory threshold
            </p>
            <Progress value={87} className="w-full" />
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              Critical Issues
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-medium leading-tight text-orange-600">2</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              Requires immediate attention
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              Next Deadline
            </CardTitle>
            <Clock className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-medium leading-tight text-blue-600">5 Days</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              DRHP submission deadline
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Compliance Categories */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Regulatory Compliance */}
        <Card className="p-4">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-medium leading-normal flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Regulatory Compliance
            </CardTitle>
            <CardDescription className="text-sm font-normal leading-normal">
              SEBI and exchange regulatory requirements
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-normal leading-normal">SEBI Registration</span>
                </div>
                <Badge variant="secondary" className="text-xs font-medium leading-normal bg-green-50 text-green-700 border-green-200">
                  Approved
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-normal leading-normal">Exchange Approval</span>
                </div>
                <Badge variant="secondary" className="text-xs font-medium leading-normal bg-green-50 text-green-700 border-green-200">
                  NSE/BSE Approved
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-orange-600" />
                  <span className="text-sm font-normal leading-normal">DRHP Filing</span>
                </div>
                <Badge variant="secondary" className="text-xs font-medium leading-normal bg-orange-50 text-orange-700 border-orange-200">
                  In Progress
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-sm font-normal leading-normal">RHP Approval</span>
                </div>
                <Badge variant="outline" className="text-xs font-medium leading-normal">
                  Pending
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Corporate Governance */}
        <Card className="p-4">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-medium leading-normal flex items-center gap-2">
              <Users className="h-5 w-5" />
              Corporate Governance
            </CardTitle>
            <CardDescription className="text-sm font-normal leading-normal">
              Board resolutions and governance compliance
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-normal leading-normal">Board Resolution for IPO</span>
                </div>
                <Badge variant="secondary" className="text-xs font-medium leading-normal bg-green-50 text-green-700 border-green-200">
                  Passed
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-normal leading-normal">Director Declarations</span>
                </div>
                <Badge variant="secondary" className="text-xs font-medium leading-normal bg-green-50 text-green-700 border-green-200">
                  Complete
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-orange-600" />
                  <span className="text-sm font-normal leading-normal">Independent Director Ratio</span>
                </div>
                <Badge variant="secondary" className="text-xs font-medium leading-normal bg-orange-50 text-orange-700 border-orange-200">
                  Action Required
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-normal leading-normal">Audit Committee</span>
                </div>
                <Badge variant="secondary" className="text-xs font-medium leading-normal bg-green-50 text-green-700 border-green-200">
                  Compliant
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Financial Compliance */}
      <Card className="p-4">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-medium leading-normal flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Financial & Disclosure Compliance
          </CardTitle>
          <CardDescription className="text-sm font-normal leading-normal">
            Financial reporting and disclosure requirements
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3">
              <h4 className="text-sm font-medium leading-normal text-foreground">Financial Reports</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-normal leading-normal">Audited Financials (3 years)</span>
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-normal leading-normal">Tax Compliance Certificate</span>
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-normal leading-normal">Valuation Report</span>
                  <AlertCircle className="h-4 w-4 text-orange-600" />
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="text-sm font-medium leading-normal text-foreground">Share Capital</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-normal leading-normal">DLT Conversion Complete</span>
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-normal leading-normal">Shareholding Pattern</span>
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-normal leading-normal">ISIN Generation</span>
                  <Clock className="h-4 w-4 text-gray-400" />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Items */}
      <Card className="p-4">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-medium leading-normal flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Priority Action Items
          </CardTitle>
          <CardDescription className="text-sm font-normal leading-normal">
            Critical compliance items requiring immediate attention
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 border border-orange-200 bg-orange-50 rounded-md">
              <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5" />
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-normal text-orange-800">
                  Independent Director Appointment Required
                </p>
                <p className="text-xs font-normal leading-normal text-orange-700">
                  Current ratio: 25%. Required: 33.33%. Deadline: 10 days
                </p>
                <Button variant="outline" size="sm" className="text-xs font-medium leading-normal mt-2">
                  Initiate Appointment Process
                </Button>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-3 border border-blue-200 bg-blue-50 rounded-md">
              <FileText className="h-4 w-4 text-blue-600 mt-0.5" />
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-normal text-blue-800">
                  Complete Valuation Report Review
                </p>
                <p className="text-xs font-normal leading-normal text-blue-700">
                  Final review and approval required before DRHP submission
                </p>
                <Button variant="outline" size="sm" className="text-xs font-medium leading-normal mt-2">
                  Review Valuation Report
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}