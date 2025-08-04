/**
 * SCREEN: 0.1.1
 * COMPONENT: IPOSidebar (Global Navigation)
 * DEPARTMENT: Core Application
 * 
 * DESCRIPTION: IPO issuer portal navigation sidebar with complete IPO workflow
 * LAST_MODIFIED: 2025-08-01
 * VERSION: 2.3.0
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - ShadCN UI (sidebar system, tooltips, collapsible)
 * - Lucide React (icons)
 * - React (useState, useEffect)
 * 
 * NOTES:
 * - Manages navigation for all 9 IPO departments (1.x.x - 9.x.x)
 * - Implements screen numbering system (DEPT.SECT.FUNC)
 * - Supports both expanded (w-54) and collapsed (w-16) states
 * - v2.2.0: Updated section 9.4 to Quarterly Results Filing, moved Investor Relations to 9.5
 * - v2.3.0: Removed Investor Relations section (9.5.x)
 * - Covers: Board resolutions → DLT conversion → ISIN → DRHP/RHP → Book building → Trading
 * - Explicit typography overrides per guidelines with whitespace-normal and break-words
 * - Professional financial interface styling optimized for IPO workflow
 * - Text wrapping ensures full visibility of long names like "Corporate Governance"
 */

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "./ui/sidebar";
import {
  // IPO workflow icons
  LayoutDashboard,
  Building2,
  Users,
  FileText,
  Shield,
  TrendingUp,
  UserCheck,
  Briefcase,
  BarChart3,
  PieChart,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  Vote,
  Share,
  BookOpen,
  Calculator,
  Target,
  Rocket,
  Activity,
  Settings,
} from "lucide-react";
import { Button } from "./ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import { useState, useEffect } from "react";
import exampleImage from "figma:asset/e73809357161b46063582a1ec401b11d16c54c88.png";

interface IPOSidebarProps {
  activeDepartment: string;
  setActiveDepartment: (department: string) => void;
  activeView: string;
  setActiveView: (view: string) => void;
}

const ipoDepartments = [
  {
    id: "dashboard",
    number: 1,
    title: "IPO Dashboard",
    color: "bg-blue-600",
    sections: [
      {
        title: "Overview",
        icon: LayoutDashboard,
        id: "overview",
        number: 1.1,
      },
      {
        title: "Timeline",
        icon: Activity,
        id: "timeline",
        number: 1.2,
      },
      {
        title: "Compliance Status",
        icon: Shield,
        id: "compliance",
        number: 1.3,
      },
      {
        title: "IPO Details",
        icon: FileText,
        id: "details",
        number: 1.4,
      },
      {
        title: "Progress Tracking",
        icon: BarChart3,
        id: "progress",
        number: 1.5,
      },
      {
        title: "User Management",
        icon: Users,
        id: "users",
        number: 1.6,
      },
    ],
  },
  {
    id: "governance",
    number: 2,
    title: "Corporate Governance",
    color: "bg-purple-600",
    sections: [
      {
        title: "Board Resolutions",
        icon: FileText,
        id: "resolutions",
        number: 2.1,
      },
      {
        title: "Voting Management",
        icon: Vote,
        id: "voting",
        number: 2.2,
      },
      {
        title: "Director Details",
        icon: Users,
        id: "directors",
        number: 2.3,
      },
      {
        title: "Corporate Structure",
        icon: Building2,
        id: "structure",
        number: 2.4,
      },
    ],
  },
  {
    id: "shares",
    number: 3,
    title: "Share Management",
    color: "bg-green-600",
    sections: [
      {
        title: "Share Capital",
        icon: Share,
        id: "capital",
        number: 3.1,
      },
      {
        title: "DLT Conversion",
        icon: Rocket,
        id: "conversion",
        number: 3.2,
      },
      {
        title: "Shareholding Pattern",
        icon: PieChart,
        id: "pattern",
        number: 3.3,
      },
      {
        title: "Digital Share Registry",
        icon: BookOpen,
        id: "registry",
        number: 3.4,
      },
    ],
  },
  {
    id: "documentation",
    number: 4,
    title: "Documentation",
    color: "bg-orange-600",
    sections: [
      {
        title: "DRHP Editor",
        icon: FileText,
        id: "editor",
        number: 4.1,
      },
      {
        title: "RHP Management",
        icon: FileText,
        id: "rhp",
        number: 4.2,
      },
      {
        title: "Legal Documents",
        icon: Shield,
        id: "legal",
        number: 4.3,
      },
      {
        title: "Due Diligence",
        icon: UserCheck,
        id: "diligence",
        number: 4.4,
      },
    ],
  },
  {
    id: "regulatory",
    number: 5,
    title: "ISIN & Regulatory",
    color: "bg-red-600",
    sections: [
      {
        title: "ISIN Generation",
        icon: Shield,
        id: "isin",
        number: 5.1,
      },
      {
        title: "SEBI Compliance",
        icon: FileText,
        id: "sebi",
        number: 5.2,
      },
      {
        title: "Exchange Approval",
        icon: Building2,
        id: "exchange",
        number: 5.3,
      },
      {
        title: "Regulatory Filings",
        icon: BookOpen,
        id: "filings",
        number: 5.4,
      },
    ],
  },
  {
    id: "bookbuilding",
    number: 6,
    title: "Book Building",
    color: "bg-indigo-600",
    sections: [
      {
        title: "Price Discovery",
        icon: Calculator,
        id: "pricing",
        number: 6.1,
      },
      {
        title: "Bidding Process",
        icon: TrendingUp,
        id: "bidding",
        number: 6.2,
      },
      {
        title: "Investor Categories",
        icon: Users,
        id: "categories",
        number: 6.3,
      },
      {
        title: "Book Building Status",
        icon: BarChart3,
        id: "status",
        number: 6.4,
      },
    ],
  },
  {
    id: "allocation",
    number: 7,
    title: "Allocation",
    color: "bg-teal-600",
    sections: [
      {
        title: "Share Allocation",
        icon: Target,
        id: "shares",
        number: 7.1,
      },
      {
        title: "Investor Management",
        icon: Users,
        id: "investors",
        number: 7.2,
      },
      {
        title: "Allotment Process",
        icon: UserCheck,
        id: "allotment",
        number: 7.3,
      },
      {
        title: "Refund Processing",
        icon: Calculator,
        id: "refunds",
        number: 7.4,
      },
    ],
  },
  {
    id: "preparation",
    number: 8,
    title: "Market Preparation",
    color: "bg-pink-600",
    sections: [
      {
        title: "Listing Preparation",
        icon: Briefcase,
        id: "listing",
        number: 8.1,
      },
      {
        title: "Market Making",
        icon: TrendingUp,
        id: "making",
        number: 8.2,
      },
      {
        title: "Trading Readiness",
        icon: Activity,
        id: "readiness",
        number: 8.3,
      },
      {
        title: "Pre-Listing Tests",
        icon: Shield,
        id: "tests",
        number: 8.4,
      },
    ],
  },
  {
    id: "postlisting",
    number: 9,
    title: "Post-Listing & Analytics",
    color: "bg-yellow-600",
    sections: [
      {
        title: "Trading Commencement",
        icon: Rocket,
        id: "trading",
        number: 9.1,
      },
      {
        title: "Market Performance",
        icon: TrendingUp,
        id: "performance",
        number: 9.2,
      },
      {
        title: "Ongoing Compliance",
        icon: Shield,
        id: "ongoing",
        number: 9.3,
      },
      {
        title: "Quarterly Results Filing",
        icon: FileText,
        id: "quarterly",
        number: 9.4,
      },

      {
        title: "IPO Analytics",
        icon: BarChart3,
        id: "analytics",
        number: 9.5,
      },
      {
        title: "Performance Reports",
        icon: PieChart,
        id: "reports",
        number: 9.6,
      },
      {
        title: "Market Insights",
        icon: PieChart,
        id: "insights",
        number: 9.7,
      },
      {
        title: "Settings",
        icon: Settings,
        id: "settings",
        number: 9.8,
      },
    ],
  },
];

export function IPOSidebar({
  activeDepartment,
  setActiveDepartment,
  activeView,
  setActiveView,
}: IPOSidebarProps) {
  const [expandedDepartments, setExpandedDepartments] =
    useState<string[]>([activeDepartment]);
  const [hoveredDepartment, setHoveredDepartment] = useState<
    string | null
  >(null);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Ensure active department is always expanded
  useEffect(() => {
    if (!expandedDepartments.includes(activeDepartment)) {
      setExpandedDepartments((prev) => [
        ...prev,
        activeDepartment,
      ]);
    }
  }, [activeDepartment]);

  // Optional: Remember sidebar state on reload
  useEffect(() => {
    const savedState = localStorage.getItem(
      "ipo-sidebar-collapsed",
    );
    if (savedState) {
      setIsCollapsed(JSON.parse(savedState));
    }
  }, []);

  const toggleDepartment = (departmentId: string) => {
    setExpandedDepartments((prev) =>
      prev.includes(departmentId)
        ? prev.filter((id) => id !== departmentId)
        : [...prev, departmentId],
    );
  };

  const handleDepartmentSelect = (departmentId: string) => {
    setActiveDepartment(departmentId);
    setActiveView(
      departmentId === "dashboard"
        ? "overview"
        : ipoDepartments.find((d) => d.id === departmentId)
            ?.sections[0]?.id || "overview",
    );
    // Always ensure the active department is expanded
    if (!expandedDepartments.includes(departmentId)) {
      setExpandedDepartments((prev) => [...prev, departmentId]);
    }
  };

  const handleSectionSelect = (
    departmentId: string,
    sectionId: string,
  ) => {
    setActiveDepartment(departmentId);
    setActiveView(sectionId);
    setHoveredDepartment(null); // Close flyout when selecting
  };

  return (
    <TooltipProvider>
      <Sidebar
        collapsible="icon"
        className="border-r border-sidebar-border transition-all duration-300 w-54 group-data-[collapsible=icon]:w-16"
      >
        {/* Header - Brand Logo with reduced padding */}
        <SidebarHeader className="border-b border-sidebar-border px-2 py-3 flex items-center group-data-[collapsible=icon]:px-2 group-data-[collapsible=icon]:justify-center">
          <div className="flex items-center w-full group-data-[collapsible=icon]:justify-center">
            {/* Brand Logo - Centered when collapsed */}
            <div className="flex items-center justify-center group-data-[collapsible=icon]:w-8 group-data-[collapsible=icon]:h-8">
              <img
                src={exampleImage}
                alt="IPO Portal"
                className="h-8 w-8 object-contain"
              />
            </div>
            {/* Text content - Hidden when collapsed */}
            <div className="ml-2 flex-1 group-data-[collapsible=icon]:hidden">
              <h2 className="text-sm font-medium leading-tight text-sidebar-foreground whitespace-normal break-words">
                IPO Issuer Portal
              </h2>
              <p className="text-xs font-normal leading-tight text-muted-foreground whitespace-normal break-words">
                Going Public Made Simple
              </p>
            </div>
          </div>
        </SidebarHeader>

        {/* Main Content with reduced padding */}
        <SidebarContent className="px-2 py-2 flex-1 overflow-y-auto group-data-[collapsible=icon]:px-2">
          <SidebarGroup>
            <SidebarGroupLabel className="text-xs font-medium leading-normal text-muted-foreground px-1 py-1 group-data-[collapsible=icon]:hidden">
              IPO WORKFLOW (1-9)
            </SidebarGroupLabel>
            <SidebarGroupContent>
              {/* Reduced spacing for both states */}
              <SidebarMenu className="space-y-1">
                {ipoDepartments.map((department) => {
                  const isExpanded =
                    expandedDepartments.includes(department.id);
                  const isActive =
                    activeDepartment === department.id;
                  const isHovered =
                    hoveredDepartment === department.id;

                  return (
                    <SidebarMenuItem
                      key={department.id}
                      className="relative"
                    >
                      <Collapsible
                        open={isExpanded}
                        onOpenChange={() =>
                          toggleDepartment(department.id)
                        }
                      >
                        <CollapsibleTrigger asChild>
                          <div>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <div>
                                  <SidebarMenuButton
                                    onClick={() =>
                                      handleDepartmentSelect(
                                        department.id,
                                      )
                                    }
                                    onMouseEnter={() =>
                                      setHoveredDepartment(
                                        department.id,
                                      )
                                    }
                                    onMouseLeave={() =>
                                      setHoveredDepartment(null)
                                    }
                                    className={`
                                      w-full min-h-12 px-2 flex items-start justify-between py-2
                                      group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-1 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:h-12 group-data-[collapsible=icon]:py-0
                                      ${isActive ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/50"}
                                      transition-all duration-200 rounded-md text-sm font-medium leading-normal
                                    `}
                                  >
                                    <div className="flex items-start gap-3 flex-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:flex-none">
                                      {/* Department Number Badge - Optimized for both states */}
                                      <div
                                        className={`
                                        flex h-8 w-8 items-center justify-center rounded-md text-sm font-medium leading-normal text-white shrink-0 mt-0.5
                                        group-data-[collapsible=icon]:h-9 group-data-[collapsible=icon]:w-9 group-data-[collapsible=icon]:mt-0
                                        ${department.color}
                                        shadow-sm transition-all duration-200
                                      `}
                                      >
                                        <span className="text-sm font-medium leading-normal group-data-[collapsible=icon]:text-base">
                                          {department.number}
                                        </span>
                                      </div>
                                      {/* Department Title - Wrapped text with proper spacing */}
                                      <span className="text-sm font-medium leading-tight text-sidebar-foreground group-data-[collapsible=icon]:hidden whitespace-normal break-words flex-1">
                                        {department.title}
                                      </span>
                                    </div>
                                    {/* Chevron - Hidden when collapsed, aligned to top */}
                                    <div className="group-data-[collapsible=icon]:hidden ml-2 mt-0.5 shrink-0">
                                      {isExpanded ? (
                                        <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 text-muted-foreground" />
                                      ) : (
                                        <ChevronRight className="h-4 w-4 shrink-0 transition-transform duration-200 text-muted-foreground" />
                                      )}
                                    </div>
                                  </SidebarMenuButton>
                                </div>
                              </TooltipTrigger>
                              {/* Tooltip for collapsed state */}
                              <TooltipContent
                                side="right"
                                className="group-data-[collapsible=open]:hidden"
                                sideOffset={12}
                              >
                                <p className="text-sm font-medium leading-normal">
                                  {department.title}
                                </p>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                        </CollapsibleTrigger>

                        {/* Nested sections - Full view when expanded */}
                        <CollapsibleContent className="ml-2 mt-1 space-y-1 group-data-[collapsible=icon]:hidden overflow-hidden">
                          {department.sections.map(
                            (section) => (
                              <SidebarMenuButton
                                key={section.id}
                                onClick={() =>
                                  handleSectionSelect(
                                    department.id,
                                    section.id,
                                  )
                                }
                                isActive={
                                  activeDepartment ===
                                    department.id &&
                                  activeView === section.id
                                }
                                className="text-sm font-normal leading-normal min-h-9 px-2 ml-6 py-1.5 transition-all duration-150 rounded-md"
                              >
                                <div className="flex items-start gap-2 flex-1">
                                  {/* Sub-department number */}
                                  <span className="flex items-center justify-center h-5 w-7 text-xs font-medium leading-normal text-muted-foreground bg-muted rounded px-1 shrink-0 mt-0.5">
                                    {section.number}
                                  </span>
                                  <span className="text-sm font-normal leading-tight whitespace-normal break-words flex-1">
                                    {section.title}
                                  </span>
                                </div>
                              </SidebarMenuButton>
                            ),
                          )}
                        </CollapsibleContent>

                        {/* Simple sub-numbers view - Only shown when collapsed and department is active */}
                        {isActive && (
                          <div className="hidden group-data-[collapsible=icon]:block mt-1 space-y-1">
                            {department.sections.map(
                              (section) => (
                                <Tooltip key={section.id}>
                                  <TooltipTrigger asChild>
                                    <button
                                      onClick={() =>
                                        handleSectionSelect(
                                          department.id,
                                          section.id,
                                        )
                                      }
                                      className={`
                                      flex items-center justify-center h-7 w-full text-xs font-medium leading-normal rounded transition-all duration-150
                                      ${
                                        activeView ===
                                        section.id
                                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                                          : "text-muted-foreground bg-muted hover:bg-sidebar-accent/50"
                                      }
                                    `}
                                    >
                                      {section.number}
                                    </button>
                                  </TooltipTrigger>
                                  <TooltipContent
                                    side="right"
                                    sideOffset={12}
                                  >
                                    <p className="text-sm font-medium leading-normal">
                                      {section.title}
                                    </p>
                                  </TooltipContent>
                                </Tooltip>
                              ),
                            )}
                          </div>
                        )}

                        {/* Enhanced Flyout menu for collapsed state */}
                        {isHovered && (
                          <div className="hidden group-data-[collapsible=icon]:block absolute left-full top-0 z-50 ml-3">
                            <div className="bg-popover text-popover-foreground rounded-lg border border-border shadow-xl py-3 min-w-[220px] max-w-[260px]">
                              <div className="px-4 py-2 border-b border-border">
                                <div className="flex items-center gap-3">
                                  <div
                                    className={`
                                    flex h-6 w-6 items-center justify-center rounded text-xs font-medium leading-normal text-white
                                    ${department.color}
                                  `}
                                  >
                                    {department.number}
                                  </div>
                                  <p className="text-sm font-medium leading-normal">
                                    {department.title}
                                  </p>
                                </div>
                              </div>
                              <div className="py-2">
                                {department.sections.map(
                                  (section) => (
                                    <button
                                      key={section.id}
                                      onClick={() =>
                                        handleSectionSelect(
                                          department.id,
                                          section.id,
                                        )
                                      }
                                      className={`
                                      w-full flex items-start gap-3 px-4 py-2.5 text-sm font-normal leading-normal hover:bg-accent hover:text-accent-foreground
                                      transition-colors duration-150
                                      ${activeDepartment === department.id && activeView === section.id ? "bg-accent text-accent-foreground font-medium" : ""}
                                    `}
                                    >
                                      {/* Sub-department number in flyout */}
                                      <span className="flex items-center justify-center h-4 w-6 text-xs font-medium leading-normal text-muted-foreground bg-muted rounded px-1 shrink-0 mt-0.5">
                                        {section.number}
                                      </span>
                                      <span className="text-sm font-normal leading-tight whitespace-normal break-words flex-1">
                                        {section.title}
                                      </span>
                                    </button>
                                  ),
                                )}
                              </div>
                            </div>
                          </div>
                        )}
                      </Collapsible>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        {/* Enhanced Footer with reduced padding */}
        <SidebarFooter className="border-t border-sidebar-border p-2 mt-auto sticky bottom-0 bg-sidebar">
          <div className="flex items-center gap-2 group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:gap-2">
            {/* Company Avatar */}
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium leading-normal shrink-0">
              C
            </div>

            {/* Company Info - Hidden when collapsed */}
            <div className="flex-1 min-w-0 group-data-[collapsible=icon]:hidden">
              <p className="text-sm font-medium leading-normal text-sidebar-foreground">
                Company Admin
              </p>
              <p className="text-xs font-normal leading-normal text-muted-foreground">
                IPO Issuer Portal
              </p>
            </div>

            {/* Help Icon with enhanced styling */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="
                    h-8 w-8 p-0 text-sm font-medium leading-normal rounded-full border-2 border-white bg-background hover:bg-accent
                    transition-all duration-200 shrink-0 shadow-sm
                  "
                >
                  <HelpCircle className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right" sideOffset={10}>
                <p className="text-sm font-normal leading-normal">IPO Help & Support</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </SidebarFooter>
      </Sidebar>
    </TooltipProvider>
  );
}