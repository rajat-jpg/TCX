/**
 * SCREEN: 0.3.2
 * COMPONENT: ScreenIndicator (Development Tool)
 * DEPARTMENT: Core Application
 * 
 * DESCRIPTION: Permanent screen number indicator for development and debugging
 * LAST_MODIFIED: 2024-08-01
 * VERSION: 1.0.0
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - React (useState, useEffect)
 * - ShadCN UI (badge, button)
 * - Lucide React (icons)
 * 
 * NOTES:
 * - Displays current screen number in DEPT.SECT.FUNC format
 * - Fixed position indicator for development use
 * - Maps IPO departments and sections to screen numbers
 * - Toggleable detailed view with keyboard shortcut (Ctrl+Shift+D)
 * - Explicit typography and spacing overrides per guidelines
 * - Professional styling for IPO portal context
 */

import { useState, useEffect } from 'react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Code, Eye, EyeOff } from 'lucide-react';

interface ScreenIndicatorProps {
  activeDepartment: string;
  activeView: string;
}

// IPO Department number mapping
const departmentNumbers: Record<string, number> = {
  dashboard: 1,
  governance: 2,
  shares: 3,
  documentation: 4,
  regulatory: 5,
  bookbuilding: 6,
  allocation: 7,
  preparation: 8,
  postlisting: 9,
};

// IPO Section number mapping for each department
const sectionNumbers: Record<string, Record<string, number>> = {
  dashboard: {
    overview: 1,
    timeline: 2,
    compliance: 3,
    details: 4,
    progress: 5,
    users: 6,
  },
  governance: {
    resolutions: 1,
    voting: 2,
    directors: 3,
    structure: 4,
  },
  shares: {
    capital: 1,
    conversion: 2,
    pattern: 3,
    registry: 4,
  },
  documentation: {
    drhp: 1,
    rhp: 2,
    legal: 3,
    diligence: 4,
  },
  regulatory: {
    isin: 1,
    sebi: 2,
    exchange: 3,
    filings: 4,
  },
  bookbuilding: {
    pricing: 1,
    bidding: 2,
    categories: 3,
    status: 4,
  },
  allocation: {
    shares: 1,
    investors: 2,
    allotment: 3,
    refunds: 4,
  },
  preparation: {
    listing: 1,
    making: 2,
    readiness: 3,
    tests: 4,
  },
  postlisting: {
    trading: 1,
    performance: 2,
    ongoing: 3,
    relations: 4,
    analytics: 5,
    reports: 6,
    insights: 7,
    settings: 8,
  },
};

// IPO Department titles
const departmentTitles: Record<string, string> = {
  dashboard: "IPO Dashboard",
  governance: "Corporate Governance",
  shares: "Share Management",
  documentation: "Documentation",
  regulatory: "ISIN & Regulatory",
  bookbuilding: "Book Building",
  allocation: "Allocation",
  preparation: "Market Preparation",
  postlisting: "Post-Listing & Analytics",
};

// IPO Section titles
const sectionTitles: Record<string, Record<string, string>> = {
  dashboard: {
    overview: "Overview",
    timeline: "Timeline",
    compliance: "Compliance Status",
    details: "IPO Details",
    progress: "Progress Tracking",
    users: "User Management",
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
    analytics: "IPO Analytics",
    reports: "Performance Reports",
    insights: "Market Insights",
    settings: "Settings",
  },
};

export function ScreenIndicator({ activeDepartment, activeView }: ScreenIndicatorProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  // Calculate current screen number
  const departmentNum = departmentNumbers[activeDepartment] || 1;
  const sectionNum = sectionNumbers[activeDepartment]?.[activeView] || 1;
  const functionNum = 1; // Default to 1 for main view
  const screenNumber = `${departmentNum}.${sectionNum}.${functionNum}`;

  // Get titles
  const departmentTitle = departmentTitles[activeDepartment] || "IPO Dashboard";
  const sectionTitle = sectionTitles[activeDepartment]?.[activeView] || "Overview";

  // Keyboard shortcut handler
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.shiftKey && event.key === 'D') {
        event.preventDefault();
        setShowDetails(!showDetails);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showDetails]);

  // Load saved visibility state
  useEffect(() => {
    const savedState = localStorage.getItem('ipo-devtools-visible');
    if (savedState !== null) {
      setIsVisible(JSON.parse(savedState));
    }
  }, []);

  // Save visibility state
  const toggleVisibility = () => {
    const newState = !isVisible;
    setIsVisible(newState);
    localStorage.setItem('ipo-devtools-visible', JSON.stringify(newState));
  };

  if (!isVisible) {
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={toggleVisibility}
        className="fixed top-4 right-4 z-50 h-8 w-8 p-0 text-xs font-medium leading-normal bg-muted/80 hover:bg-muted border border-border rounded-md shadow-sm"
        title="Show DevTools (Ctrl+Shift+D)"
      >
        <Eye className="h-3 w-3" />
      </Button>
    );
  }

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {/* Main Screen Indicator */}
      <div className="flex items-center gap-2">
        <Badge 
          variant="secondary" 
          className="text-xs font-medium leading-normal bg-primary text-primary-foreground border-primary shadow-sm px-2 py-1"
        >
          <Code className="h-3 w-3 mr-1" />
          {screenNumber}
        </Badge>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowDetails(!showDetails)}
          className="h-6 w-6 p-0 text-xs font-medium leading-normal bg-muted/80 hover:bg-muted border border-border rounded-md"
          title="Toggle details (Ctrl+Shift+D)"
        >
          <Code className="h-3 w-3" />
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleVisibility}
          className="h-6 w-6 p-0 text-xs font-medium leading-normal bg-muted/80 hover:bg-muted border border-border rounded-md"
          title="Hide DevTools"
        >
          <EyeOff className="h-3 w-3" />
        </Button>
      </div>

      {/* Detailed View */}
      {showDetails && (
        <Card className="w-80 shadow-lg border border-border bg-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium leading-normal flex items-center gap-2">
              <Code className="h-4 w-4" />
              IPO Portal DevTools
            </CardTitle>
            <CardDescription className="text-xs font-normal leading-normal">
              Development information for screen {screenNumber}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-medium leading-normal text-muted-foreground">Screen:</span>
                <Badge variant="outline" className="text-xs font-medium leading-normal">
                  {screenNumber}
                </Badge>
              </div>
              
              <div className="flex justify-between items-start gap-2">
                <span className="text-xs font-medium leading-normal text-muted-foreground">Department:</span>
                <span className="text-xs font-normal leading-normal text-right flex-1">
                  {departmentNum}. {departmentTitle}
                </span>
              </div>
              
              <div className="flex justify-between items-start gap-2">
                <span className="text-xs font-medium leading-normal text-muted-foreground">Section:</span>
                <span className="text-xs font-normal leading-normal text-right flex-1">
                  {departmentNum}.{sectionNum} {sectionTitle}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-xs font-medium leading-normal text-muted-foreground">Function:</span>
                <span className="text-xs font-normal leading-normal">Main View</span>
              </div>
            </div>
            
            <div className="pt-2 border-t border-border">
              <p className="text-xs font-normal leading-normal text-muted-foreground">
                Use <kbd className="px-1 py-0.5 text-xs font-medium leading-normal bg-muted rounded">Ctrl+Shift+D</kbd> to toggle
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}