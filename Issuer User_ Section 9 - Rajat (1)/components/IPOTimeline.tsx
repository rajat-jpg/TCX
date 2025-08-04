/**
 * SCREEN: 1.2.1
 * COMPONENT: IPOTimeline (IPO Process Timeline)
 * DEPARTMENT: IPO Dashboard
 * 
 * DESCRIPTION: Complete IPO process timeline with milestones and progress tracking
 * LAST_MODIFIED: 2024-08-01
 * VERSION: 1.0.0
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - ShadCN UI (cards, badges, progress)
 * - Lucide React (icons)
 * 
 * NOTES:
 * - Visual timeline of entire IPO process from initiation to trading
 * - Shows current progress and upcoming milestones
 * - Includes estimated dates and actual completion dates
 * - Phase-wise breakdown with dependencies
 * - Explicit typography and spacing overrides per guidelines
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { 
  CheckCircle, 
  Circle, 
  Clock,
  Vote,
  Share,
  FileText,
  Shield,
  Calculator,
  Target,
  Rocket,
  TrendingUp
} from "lucide-react";

export function IPOTimeline() {
  const timelinePhases = [
    {
      phase: "Phase 1: Preparation",
      duration: "30-45 days",
      status: "completed",
      progress: 100,
      items: [
        { title: "Board Resolution", status: "completed", date: "Completed - Dec 15, 2024" },
        { title: "Investment Banker Selection", status: "completed", date: "Completed - Dec 20, 2024" },
        { title: "Due Diligence Initiation", status: "completed", date: "Completed - Dec 22, 2024" },
      ]
    },
    {
      phase: "Phase 2: Documentation",
      duration: "45-60 days", 
      status: "in-progress",
      progress: 65,
      items: [
        { title: "DLT Share Conversion", status: "completed", date: "Completed - Jan 5, 2025" },
        { title: "DRHP Preparation", status: "in-progress", date: "In Progress - Est. Jan 15, 2025" },
        { title: "Legal Documentation", status: "pending", date: "Pending - Est. Jan 20, 2025" },
        { title: "Financial Audit", status: "in-progress", date: "In Progress - Est. Jan 25, 2025" },
      ]
    },
    {
      phase: "Phase 3: Regulatory Approval",
      duration: "30-45 days",
      status: "pending",
      progress: 0,
      items: [
        { title: "ISIN Generation", status: "pending", date: "Pending - Est. Feb 1, 2025" },
        { title: "SEBI Filing", status: "pending", date: "Pending - Est. Feb 5, 2025" },
        { title: "Exchange Approval", status: "pending", date: "Pending - Est. Feb 15, 2025" },
        { title: "RHP Approval", status: "pending", date: "Pending - Est. Feb 25, 2025" },
      ]
    },
    {
      phase: "Phase 4: Marketing & Book Building",
      duration: "15-20 days",
      status: "pending", 
      progress: 0,
      items: [
        { title: "Roadshow Preparation", status: "pending", date: "Pending - Est. Mar 1, 2025" },
        { title: "Price Band Announcement", status: "pending", date: "Pending - Est. Mar 5, 2025" },
        { title: "Book Building Process", status: "pending", date: "Pending - Mar 8-12, 2025" },
        { title: "Price Discovery", status: "pending", date: "Pending - Est. Mar 12, 2025" },
      ]
    },
    {
      phase: "Phase 5: Allocation & Listing",
      duration: "10-15 days",
      status: "pending",
      progress: 0,
      items: [
        { title: "Share Allocation", status: "pending", date: "Pending - Est. Mar 15, 2025" },
        { title: "Refund Processing", status: "pending", date: "Pending - Est. Mar 18, 2025" },
        { title: "Listing Preparation", status: "pending", date: "Pending - Est. Mar 20, 2025" },
        { title: "Trading Commencement", status: "pending", date: "Pending - Est. Mar 22, 2025" },
      ]
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'in-progress':
        return <Clock className="h-4 w-4 text-orange-600" />;
      default:
        return <Circle className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="secondary" className="text-xs font-medium leading-normal bg-green-50 text-green-700 border-green-200">Completed</Badge>;
      case 'in-progress':
        return <Badge variant="secondary" className="text-xs font-medium leading-normal bg-orange-50 text-orange-700 border-orange-200">In Progress</Badge>;
      default:
        return <Badge variant="outline" className="text-xs font-medium leading-normal">Pending</Badge>;
    }
  };

  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header Section */}
      <div className="space-y-2">
        <h1 className="text-2xl font-medium leading-tight text-foreground">
          IPO Timeline
        </h1>
        <p className="text-sm font-normal leading-normal text-muted-foreground">
          Complete IPO process timeline with milestones and progress tracking
        </p>
      </div>

      {/* Overall Progress */}
      <Card className="p-4">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-medium leading-normal">
            Overall IPO Progress
          </CardTitle>
          <CardDescription className="text-sm font-normal leading-normal">
            Currently in Phase 2: Documentation - 45 days remaining to listing
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium leading-normal">Timeline Progress</span>
            <span className="text-sm font-medium leading-normal">33%</span>
          </div>
          <Progress value={33} className="w-full" />
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center space-y-1">
              <div className="text-lg font-medium leading-normal text-green-600">1</div>
              <p className="text-xs font-normal leading-normal text-muted-foreground">Phases Completed</p>
            </div>
            <div className="text-center space-y-1">
              <div className="text-lg font-medium leading-normal text-orange-600">1</div>
              <p className="text-xs font-normal leading-normal text-muted-foreground">Phase In Progress</p>
            </div>
            <div className="text-center space-y-1">
              <div className="text-lg font-medium leading-normal text-gray-600">3</div>
              <p className="text-xs font-normal leading-normal text-muted-foreground">Phases Remaining</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Timeline Phases */}
      <div className="space-y-6">
        {timelinePhases.map((phase, index) => (
          <Card key={index} className="p-4">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-medium leading-normal flex items-center gap-2">
                  {getStatusIcon(phase.status)}
                  {phase.phase}
                </CardTitle>
                <div className="flex items-center gap-2">
                  {getStatusBadge(phase.status)}
                  <Badge variant="outline" className="text-xs font-medium leading-normal">
                    {phase.duration}
                  </Badge>
                </div>
              </div>
              {phase.status === 'in-progress' && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-normal leading-normal">Phase Progress</span>
                    <span className="text-sm font-medium leading-normal">{phase.progress}%</span>
                  </div>
                  <Progress value={phase.progress} className="w-full" />
                </div>
              )}
            </CardHeader>
            <CardContent className="space-y-3">
              {phase.items.map((item, itemIndex) => (
                <div key={itemIndex} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(item.status)}
                    <span className="text-sm font-normal leading-normal">{item.title}</span>
                  </div>
                  <span className="text-xs font-normal leading-normal text-muted-foreground">
                    {item.date}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Key Milestones */}
      <Card className="p-4">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-medium leading-normal">
            Upcoming Key Milestones
          </CardTitle>
          <CardDescription className="text-sm font-normal leading-normal">
            Critical deadlines and important dates
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 md:grid-cols-2">
            <div className="flex items-center gap-3 p-3 border border-blue-200 bg-blue-50 rounded-md">
              <FileText className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-sm font-medium leading-normal text-blue-800">DRHP Submission</p>
                <p className="text-xs font-normal leading-normal text-blue-700">Due: January 15, 2025</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 border border-purple-200 bg-purple-50 rounded-md">
              <Shield className="h-4 w-4 text-purple-600" />
              <div>
                <p className="text-sm font-medium leading-normal text-purple-800">SEBI Filing</p>
                <p className="text-xs font-normal leading-normal text-purple-700">Est: February 5, 2025</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 border border-green-200 bg-green-50 rounded-md">
              <Calculator className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-sm font-medium leading-normal text-green-800">Book Building Opens</p>
                <p className="text-xs font-normal leading-normal text-green-700">Est: March 8, 2025</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 border border-orange-200 bg-orange-50 rounded-md">
              <Rocket className="h-4 w-4 text-orange-600" />
              <div>
                <p className="text-sm font-medium leading-normal text-orange-800">Trading Commencement</p>
                <p className="text-xs font-normal leading-normal text-orange-700">Est: March 22, 2025</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}