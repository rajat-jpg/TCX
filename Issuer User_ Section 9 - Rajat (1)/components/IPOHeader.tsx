/**
 * SCREEN: 0.2.1
 * COMPONENT: IPOHeader (Main Header)
 * DEPARTMENT: Core Application
 * 
 * DESCRIPTION: Main application header for IPO issuer portal with navigation context
 * LAST_MODIFIED: 2024-08-01
 * VERSION: 2.0.0
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - ShadCN UI (sidebar, button components)
 * - Lucide React (icons)
 * 
 * NOTES:
 * - Displays current IPO department and section context
 * - Shows sidebar toggle for responsive navigation
 * - v2.0.0: Complete transformation to IPO issuer portal
 * - Includes IPO-specific branding and context
 * - Fixed left margin for proper sidebar spacing (pl-8 ml-2)
 * - Explicit typography overrides per guidelines
 * - Professional IPO interface styling
 */

import { SidebarTrigger } from "./ui/sidebar";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Bell, User, Settings } from "lucide-react";

interface IPOHeaderProps {
  activeDepartment: string;
  activeView: string;
}

// IPO department titles mapping
const ipoDepartmentTitles: Record<string, string> = {
  dashboard: "IPO Dashboard",
  governance: "Corporate Governance", 
  shares: "Share Management",
  documentation: "Documentation",
  regulatory: "ISIN & Regulatory",
  bookbuilding: "Book Building",
  allocation: "Allocation",
  preparation: "Market Preparation",
  postlisting: "Post-Listing",
  analytics: "Analytics & Reports",
};

// IPO section titles mapping
const ipoSectionTitles: Record<string, Record<string, string>> = {
  dashboard: {
    overview: "Overview",
    timeline: "Timeline", 
    compliance: "Compliance Status",
    details: "IPO Details",
    progress: "Progress Tracking",
  },
  governance: {
    resolutions: "Board Resolutions",
    voting: "Voting Management",
    directors: "Director Details", 
    structure: "Corporate Structure",
  },
  shares: {
    capital: "Share Capital",
    conversion: "DLT Conversion",
    pattern: "Shareholding Pattern",
    registry: "Digital Share Registry",
  },
  documentation: {
    drhp: "DRHP Preparation",
    rhp: "RHP Management",
    legal: "Legal Documents",
    diligence: "Due Diligence",
  },
  regulatory: {
    isin: "ISIN Generation",
    sebi: "SEBI Compliance",
    exchange: "Exchange Approval",
    filings: "Regulatory Filings",
  },
  bookbuilding: {
    pricing: "Price Discovery",
    bidding: "Bidding Process",
    categories: "Investor Categories",
    status: "Book Building Status",
  },
  allocation: {
    shares: "Share Allocation",
    investors: "Investor Management", 
    allotment: "Allotment Process",
    refunds: "Refund Processing",
  },
  preparation: {
    listing: "Listing Preparation",
    making: "Market Making",
    readiness: "Trading Readiness",
    tests: "Pre-Listing Tests",
  },
  postlisting: {
    trading: "Trading Commencement",
    performance: "Market Performance",
    ongoing: "Ongoing Compliance",
    relations: "Investor Relations",
  },
  analytics: {
    analytics: "IPO Analytics",
    reports: "Performance Reports", 
    insights: "Market Insights",
    settings: "Settings",
  },
};

export function IPOHeader({ activeDepartment, activeView }: IPOHeaderProps) {
  const departmentTitle = ipoDepartmentTitles[activeDepartment] || "IPO Dashboard";
  const sectionTitle = ipoSectionTitles[activeDepartment]?.[activeView] || "Overview";

  return (
    <header className="sticky top-0 z-40 bg-background border-b border-border pl-8 ml-2">
      <div className="flex h-16 items-center gap-4 px-4">
        {/* Sidebar Trigger */}
        <SidebarTrigger className="text-sm font-medium leading-normal" />
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 flex-1">
          <h1 className="text-lg font-medium leading-normal text-foreground">
            {departmentTitle}
          </h1>
          <span className="text-sm font-normal leading-normal text-muted-foreground">
            /
          </span>
          <span className="text-sm font-normal leading-normal text-muted-foreground">
            {sectionTitle}
          </span>
        </div>

        {/* IPO Status Badge */}
        <Badge variant="secondary" className="text-xs font-medium leading-normal bg-blue-50 text-blue-700 border-blue-200">
          IPO In Progress
        </Badge>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Notifications */}
          <Button 
            variant="ghost" 
            size="sm"
            className="h-9 w-9 p-0 text-sm font-medium leading-normal rounded-full hover:bg-accent"
          >
            <Bell className="h-4 w-4" />
          </Button>

          {/* Settings */}
          <Button 
            variant="ghost" 
            size="sm"
            className="h-9 w-9 p-0 text-sm font-medium leading-normal rounded-full hover:bg-accent"
          >
            <Settings className="h-4 w-4" />
          </Button>

          {/* User Profile */}
          <Button 
            variant="ghost" 
            size="sm"
            className="h-9 w-9 p-0 text-sm font-medium leading-normal rounded-full hover:bg-accent"
          >
            <User className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}