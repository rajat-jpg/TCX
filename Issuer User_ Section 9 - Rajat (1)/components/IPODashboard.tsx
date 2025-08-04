/**
 * SCREEN: 1.1.1
 * COMPONENT: IPODashboard (Main Overview)
 * DEPARTMENT: IPO Dashboard
 * 
 * DESCRIPTION: Primary dashboard for IPO issuer portal showing complete IPO workflow status
 * LAST_MODIFIED: 2024-08-01
 * VERSION: 1.0.0
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - ShadCN UI (cards, progress, badges, charts)
 * - Lucide React (icons)
 * - Recharts (progress visualization)
 * 
 * NOTES:
 * - Displays IPO process overview and current status
 * - Shows progress through all 10 IPO workflow stages
 * - Includes timeline, compliance status, and key metrics
 * - Real-time updates on board resolutions, DRHP/RHP status
 * - DLT conversion progress and ISIN generation status
 * - Book building metrics and allocation readiness
 * - Explicit typography and spacing overrides per guidelines
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { 
  TrendingUp, 
  Users, 
  FileText, 
  Shield, 
  Calculator,
  Clock,
  CheckCircle,
  AlertCircle,
  Rocket,
  BarChart3,
  DollarSign,
  Building2
} from "lucide-react";

export function IPODashboard() {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header Section */}
      <div className="space-y-2">
        <h1 className="text-2xl font-medium leading-tight text-foreground">
          IPO Dashboard
        </h1>
        <p className="text-sm font-normal leading-normal text-muted-foreground">
          Complete overview of your Initial Public Offering journey
        </p>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              IPO Progress
            </CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="space-y-1">
            <div className="text-xl font-medium leading-tight">65%</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              Documentation & Regulatory phase
            </p>
            <Progress value={65} className="w-full" />
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              Issue Size
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="space-y-1">
            <div className="text-xl font-medium leading-tight">₹2,500 Cr</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              Target fundraising amount
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              Share Price Band
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="space-y-1">
            <div className="text-xl font-medium leading-tight">₹480-520</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              Indicative price range
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              Timeline
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="space-y-1">
            <div className="text-xl font-medium leading-tight">45 Days</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              Expected to listing
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Current Status and Actions */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Current Phase Status */}
        <Card className="p-4">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium leading-normal">
              Current Phase: Documentation
            </CardTitle>
            <CardDescription className="text-sm font-normal leading-normal">
              DRHP submission and regulatory compliance in progress
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-normal leading-normal">Board Resolution</span>
                </div>
                <Badge variant="secondary" className="text-xs font-medium leading-normal bg-green-50 text-green-700 border-green-200">
                  Completed
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-normal leading-normal">Share Conversion to DLT</span>
                </div>
                <Badge variant="secondary" className="text-xs font-medium leading-normal bg-green-50 text-green-700 border-green-200">
                  Completed
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-orange-600" />
                  <span className="text-sm font-normal leading-normal">DRHP Preparation</span>
                </div>
                <Badge variant="secondary" className="text-xs font-medium leading-normal bg-orange-50 text-orange-700 border-orange-200">
                  In Progress
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-sm font-normal leading-normal">ISIN Generation</span>
                </div>
                <Badge variant="outline" className="text-xs font-medium leading-normal">
                  Pending
                </Badge>
              </div>
            </div>
            
            <Button className="w-full text-sm font-medium leading-normal">
              Continue DRHP Preparation
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="p-4">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium leading-normal">
              Quick Actions
            </CardTitle>
            <CardDescription className="text-sm font-normal leading-normal">
              Frequently used IPO workflow actions
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start gap-2 text-sm font-medium leading-normal">
              <FileText className="h-4 w-4" />
              Review Board Resolutions
            </Button>
            
            <Button variant="outline" className="w-full justify-start gap-2 text-sm font-medium leading-normal">
              <Shield className="h-4 w-4" />
              Check Compliance Status
            </Button>
            
            <Button variant="outline" className="w-full justify-start gap-2 text-sm font-medium leading-normal">
              <Rocket className="h-4 w-4" />
              Monitor DLT Conversion
            </Button>
            
            <Button variant="outline" className="w-full justify-start gap-2 text-sm font-medium leading-normal">
              <Calculator className="h-4 w-4" />
              Price Band Calculator
            </Button>
            
            <Button variant="outline" className="w-full justify-start gap-2 text-sm font-medium leading-normal">
              <Users className="h-4 w-4" />
              Investor Communications
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* IPO Workflow Progress */}
      <Card className="p-4">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-medium leading-normal">
            IPO Workflow Progress
          </CardTitle>
          <CardDescription className="text-sm font-normal leading-normal">
            Complete journey from board resolution to trading commencement
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {/* Phase 1-2: Governance & Shares */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium leading-normal">Phase 1-2</p>
                  <p className="text-xs font-normal leading-normal text-muted-foreground">Governance & Shares</p>
                </div>
              </div>
              <div className="space-y-1 ml-10">
                <p className="text-xs font-normal leading-normal text-green-600">✓ Board resolutions passed</p>
                <p className="text-xs font-normal leading-normal text-green-600">✓ Share capital restructured</p>
                <p className="text-xs font-normal leading-normal text-green-600">✓ DLT conversion completed</p>
              </div>
            </div>

            {/* Phase 3-4: Documentation */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                  <AlertCircle className="h-4 w-4 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm font-medium leading-normal">Phase 3-4</p>
                  <p className="text-xs font-normal leading-normal text-muted-foreground">Documentation</p>
                </div>
              </div>
              <div className="space-y-1 ml-10">
                <p className="text-xs font-normal leading-normal text-orange-600">🔄 DRHP in preparation</p>
                <p className="text-xs font-normal leading-normal text-gray-400">○ RHP pending</p>
                <p className="text-xs font-normal leading-normal text-gray-400">○ Legal documents pending</p>
              </div>
            </div>

            {/* Phase 5: Regulatory */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center">
                  <Clock className="h-4 w-4 text-gray-400" />
                </div>
                <div>
                  <p className="text-sm font-medium leading-normal">Phase 5</p>
                  <p className="text-xs font-normal leading-normal text-muted-foreground">ISIN & Regulatory</p>
                </div>
              </div>
              <div className="space-y-1 ml-10">
                <p className="text-xs font-normal leading-normal text-gray-400">○ ISIN generation</p>
                <p className="text-xs font-normal leading-normal text-gray-400">○ SEBI approvals</p>
                <p className="text-xs font-normal leading-normal text-gray-400">○ Exchange listing</p>
              </div>
            </div>

            {/* Phase 6-7: Book Building & Allocation */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center">
                  <Clock className="h-4 w-4 text-gray-400" />
                </div>
                <div>
                  <p className="text-sm font-medium leading-normal">Phase 6-7</p>
                  <p className="text-xs font-normal leading-normal text-muted-foreground">Book Building</p>
                </div>
              </div>
              <div className="space-y-1 ml-10">
                <p className="text-xs font-normal leading-normal text-gray-400">○ Price discovery</p>
                <p className="text-xs font-normal leading-normal text-gray-400">○ Bidding process</p>
                <p className="text-xs font-normal leading-normal text-gray-400">○ Share allocation</p>
              </div>
            </div>

            {/* Phase 8-9: Market & Trading */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center">
                  <Clock className="h-4 w-4 text-gray-400" />
                </div>
                <div>
                  <p className="text-sm font-medium leading-normal">Phase 8-9</p>
                  <p className="text-xs font-normal leading-normal text-muted-foreground">Market & Trading</p>
                </div>
              </div>
              <div className="space-y-1 ml-10">
                <p className="text-xs font-normal leading-normal text-gray-400">○ Listing preparation</p>
                <p className="text-xs font-normal leading-normal text-gray-400">○ Trading readiness</p>
                <p className="text-xs font-normal leading-normal text-gray-400">○ Market commencement</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="p-4">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-medium leading-normal">
            Recent Activity
          </CardTitle>
          <CardDescription className="text-sm font-normal leading-normal">
            Latest updates on your IPO process
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="h-2 w-2 rounded-full bg-green-500 mt-2"></div>
              <div>
                <p className="text-sm font-medium leading-normal">Board resolution approved for IPO</p>
                <p className="text-xs font-normal leading-normal text-muted-foreground">2 days ago</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="h-2 w-2 rounded-full bg-blue-500 mt-2"></div>
              <div>
                <p className="text-sm font-medium leading-normal">Physical shares converted to DLT-based digital shares</p>
                <p className="text-xs font-normal leading-normal text-muted-foreground">1 week ago</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="h-2 w-2 rounded-full bg-orange-500 mt-2"></div>
              <div>
                <p className="text-sm font-medium leading-normal">DRHP preparation started with legal team</p>
                <p className="text-xs font-normal leading-normal text-muted-foreground">3 days ago</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="h-2 w-2 rounded-full bg-purple-500 mt-2"></div>
              <div>
                <p className="text-sm font-medium leading-normal">Investment banker appointed for book building</p>
                <p className="text-xs font-normal leading-normal text-muted-foreground">1 week ago</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}