/**
 * SCREEN: 0.1.1
 * COMPONENT: AppSidebar (Global Navigation)
 * DEPARTMENT: Core Application
 * 
 * DESCRIPTION: Multi-department navigation sidebar with collapsible functionality
 * LAST_MODIFIED: 2024-08-01
 * VERSION: 2.1.0
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - ShadCN UI (sidebar system, tooltips, collapsible)
 * - Lucide React (icons)
 * - React (useState, useEffect)
 * 
 * NOTES:
 * - Manages navigation for all 10 departments (1.x.x - 10.x.x)
 * - Implements screen numbering system (DEPT.SECT.FUNC)
 * - Supports both expanded (w-54) and collapsed (w-16) states
 * - v2.0.0: Reduced padding throughout sidebar for tighter layout
 * - v2.1.0: Reduced sidebar width by 25% (w-72 → w-54, w-20 → w-16)
 * - Explicit typography overrides per guidelines
 * - Professional financial interface styling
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
  // Sub-section icons
  LayoutDashboard,
  Building2,
  AlertTriangle,
  TrendingUp,
  FileBarChart,
  Users,
  Settings,
  Activity,
  BarChart3,
  FileText,
  AlertCircle,
  Server,
  UserCheck,
  Briefcase,
  DollarSign,
  ChevronDown,
  ChevronRight,
  HelpCircle,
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

interface AppSidebarProps {
  activeDepartment: string;
  setActiveDepartment: (department: string) => void;
  activeView: string;
  setActiveView: (view: string) => void;
}

const departments = [
  {
    id: "surveillance",
    number: 1,
    title: "Surveillance",
    color: "bg-black",
    sections: [
      {
        title: "Dashboard",
        icon: LayoutDashboard,
        id: "dashboard",
        number: 1.1,
      },
      {
        title: "Companies",
        icon: Building2,
        id: "companies",
        number: 1.2,
      },
      {
        title: "Alerts",
        icon: AlertTriangle,
        id: "alerts",
        number: 1.3,
      },
      {
        title: "Trading Monitor",
        icon: TrendingUp,
        id: "trading",
        number: 1.4,
      },
      {
        title: "Reports",
        icon: FileBarChart,
        id: "reports",
        number: 1.5,
      },
      { title: "Users", icon: Users, id: "users", number: 1.6 },
      {
        title: "Settings",
        icon: Settings,
        id: "settings",
        number: 1.7,
      },
    ],
  },
  {
    id: "trading-ops",
    number: 2,
    title: "Trading Operations",
    color: "bg-black",
    sections: [
      {
        title: "Order Management",
        icon: LayoutDashboard,
        id: "orders",
        number: 2.1,
      },
      {
        title: "Trade Execution",
        icon: TrendingUp,
        id: "execution",
        number: 2.2,
      },
      {
        title: "Market Making",
        icon: BarChart3,
        id: "market-making",
        number: 2.3,
      },
      {
        title: "Session Control",
        icon: Settings,
        id: "sessions",
        number: 2.4,
      },
    ],
  },
  {
    id: "market-data",
    number: 3,
    title: "Market Data & Analytics",
    color: "bg-black",
    sections: [
      {
        title: "Data Feeds",
        icon: Activity,
        id: "feeds",
        number: 3.1,
      },
      {
        title: "Market Insights",
        icon: FileBarChart,
        id: "insights",
        number: 3.2,
      },
      {
        title: "Price Discovery",
        icon: TrendingUp,
        id: "pricing",
        number: 3.3,
      },
      {
        title: "Analytics Tools",
        icon: BarChart3,
        id: "analytics",
        number: 3.4,
      },
    ],
  },
  {
    id: "compliance",
    number: 4,
    title: "Compliance & Regulatory",
    color: "bg-black",
    sections: [
      {
        title: "Regulatory Reports",
        icon: FileText,
        id: "reports",
        number: 4.1,
      },
      {
        title: "Compliance Monitor",
        icon: AlertCircle,
        id: "monitor",
        number: 4.2,
      },
      {
        title: "Audit Trail",
        icon: FileBarChart,
        id: "audit",
        number: 4.3,
      },
      {
        title: "Documentation",
        icon: FileText,
        id: "docs",
        number: 4.4,
      },
    ],
  },
  {
    id: "risk",
    number: 5,
    title: "Risk Management",
    color: "bg-black",
    sections: [
      {
        title: "Risk Dashboard",
        icon: LayoutDashboard,
        id: "dashboard",
        number: 5.1,
      },
      {
        title: "Position Monitoring",
        icon: TrendingUp,
        id: "positions",
        number: 5.2,
      },
      {
        title: "Limit Management",
        icon: AlertTriangle,
        id: "limits",
        number: 5.3,
      },
      {
        title: "Risk Reports",
        icon: FileBarChart,
        id: "reports",
        number: 5.4,
      },
    ],
  },
  {
    id: "settlement",
    number: 6,
    title: "Settlement & Clearing",
    color: "bg-black",
    sections: [
      {
        title: "Settlement Status",
        icon: LayoutDashboard,
        id: "status",
        number: 6.1,
      },
      {
        title: "Clearing Operations",
        icon: Activity,
        id: "clearing",
        number: 6.2,
      },
      {
        title: "Payment Systems",
        icon: DollarSign,
        id: "payments",
        number: 6.3,
      },
      {
        title: "Reconciliation",
        icon: FileBarChart,
        id: "reconciliation",
        number: 6.4,
      },
    ],
  },
  {
    id: "technology",
    number: 7,
    title: "Technology & Infrastructure",
    color: "bg-black",
    sections: [
      {
        title: "System Health",
        icon: Activity,
        id: "health",
        number: 7.1,
      },
      {
        title: "Performance Monitor",
        icon: BarChart3,
        id: "performance",
        number: 7.2,
      },
      {
        title: "Infrastructure",
        icon: Server,
        id: "infrastructure",
        number: 7.3,
      },
      {
        title: "Maintenance",
        icon: Settings,
        id: "maintenance",
        number: 7.4,
      },
    ],
  },
  {
    id: "members",
    number: 8,
    title: "Member Services",
    color: "bg-black",
    sections: [
      {
        title: "Member Portal",
        icon: LayoutDashboard,
        id: "portal",
        number: 8.1,
      },
      {
        title: "Broker Management",
        icon: Users,
        id: "brokers",
        number: 8.2,
      },
      {
        title: "Service Requests",
        icon: FileText,
        id: "requests",
        number: 8.3,
      },
      {
        title: "Support Center",
        icon: UserCheck,
        id: "support",
        number: 8.4,
      },
    ],
  },
  {
    id: "development",
    number: 9,
    title: "Market Development",
    color: "bg-black",
    sections: [
      {
        title: "Product Development",
        icon: Briefcase,
        id: "products",
        number: 9.1,
      },
      {
        title: "Market Research",
        icon: FileBarChart,
        id: "research",
        number: 9.2,
      },
      {
        title: "Innovation Lab",
        icon: Activity,
        id: "innovation",
        number: 9.3,
      },
      {
        title: "Partnerships",
        icon: UserCheck,
        id: "partnerships",
        number: 9.4,
      },
    ],
  },
  {
    id: "finance",
    number: 10,
    title: "Finance & Administration",
    color: "bg-black",
    sections: [
      {
        title: "Financial Reports",
        icon: FileBarChart,
        id: "reports",
        number: 10.1,
      },
      {
        title: "Budget Management",
        icon: DollarSign,
        id: "budget",
        number: 10.2,
      },
      {
        title: "Revenue Tracking",
        icon: TrendingUp,
        id: "revenue",
        number: 10.3,
      },
      {
        title: "Administration",
        icon: Settings,
        id: "admin",
        number: 10.4,
      },
    ],
  },
];

export function AppSidebar({
  activeDepartment,
  setActiveDepartment,
  activeView,
  setActiveView,
}: AppSidebarProps) {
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
      "sidebar-collapsed",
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
      departmentId === "surveillance"
        ? "dashboard"
        : departments.find((d) => d.id === departmentId)
            ?.sections[0]?.id || "dashboard",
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
                alt="Exchange Portal"
                className="h-8 w-8 object-contain"
              />
            </div>
            {/* Text content - Hidden when collapsed */}
            <div className="ml-2 flex-1 group-data-[collapsible=icon]:hidden">
              <h2 className="text-sm font-medium leading-normal text-sidebar-foreground">
                Exchange Portal
              </h2>
              <p className="text-xs font-normal leading-normal text-muted-foreground">
                Multi-Department Admin
              </p>
            </div>
          </div>
        </SidebarHeader>

        {/* Main Content with reduced padding */}
        <SidebarContent className="px-2 py-2 flex-1 overflow-y-auto group-data-[collapsible=icon]:px-2">
          <SidebarGroup>
            <SidebarGroupLabel className="text-xs font-medium leading-normal text-muted-foreground px-1 py-1 group-data-[collapsible=icon]:hidden">
              DEPARTMENTS (1-10)
            </SidebarGroupLabel>
            <SidebarGroupContent>
              {/* Reduced spacing for both states */}
              <SidebarMenu className="space-y-1">
                {departments.map((department) => {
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
                                      w-full h-12 px-2 flex items-center justify-between
                                      group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-1
                                      ${isActive ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/50"}
                                      transition-all duration-200 rounded-md text-sm font-medium leading-normal
                                    `}
                                  >
                                    <div className="flex items-center gap-3 flex-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:flex-none">
                                      {/* Department Number Badge - Optimized for both states */}
                                      <div
                                        className={`
                                        flex h-8 w-8 items-center justify-center rounded-md font-medium text-white shrink-0
                                        group-data-[collapsible=icon]:h-9 group-data-[collapsible=icon]:w-9
                                        ${department.color}
                                        shadow-sm transition-all duration-200
                                      `}
                                      >
                                        <span className="text-sm group-data-[collapsible=icon]:text-base">
                                          {department.number}
                                        </span>
                                      </div>
                                      {/* Department Title - Full text without truncation */}
                                      <span className="font-medium text-sm text-sidebar-foreground group-data-[collapsible=icon]:hidden leading-tight">
                                        {department.title}
                                      </span>
                                    </div>
                                    {/* Chevron - Hidden when collapsed */}
                                    <div className="group-data-[collapsible=icon]:hidden ml-2">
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
                                <p className="font-medium">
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
                                className="text-sm font-normal leading-normal h-9 px-2 ml-6 transition-all duration-150 rounded-md"
                              >
                                <div className="flex items-center gap-2 flex-1">
                                  {/* Sub-department number */}
                                  <span className="flex items-center justify-center h-5 w-7 text-xs font-medium leading-normal text-muted-foreground bg-muted rounded px-1">
                                    {section.number}
                                  </span>
                                  <span className="text-sm font-normal leading-normal">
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
                                      flex items-center justify-center h-7 w-full text-xs font-medium rounded transition-all duration-150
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
                                    <p className="font-medium">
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
                                    flex h-6 w-6 items-center justify-center rounded text-xs font-medium text-white
                                    ${department.color}
                                  `}
                                  >
                                    {department.number}
                                  </div>
                                  <p className="font-medium text-sm">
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
                                      w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-accent hover:text-accent-foreground
                                      transition-colors duration-150 font-normal
                                      ${activeDepartment === department.id && activeView === section.id ? "bg-accent text-accent-foreground font-medium" : ""}
                                    `}
                                    >
                                      {/* Sub-department number in flyout */}
                                      <span className="flex items-center justify-center h-4 w-6 text-xs font-medium text-muted-foreground bg-muted rounded px-1">
                                        {section.number}
                                      </span>
                                      <span>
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
            {/* User Avatar */}
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground font-medium shrink-0">
              A
            </div>

            {/* User Info - Hidden when collapsed */}
            <div className="flex-1 min-w-0 group-data-[collapsible=icon]:hidden">
              <p className="text-sm font-medium leading-normal text-sidebar-foreground">
                System Admin
              </p>
              <p className="text-xs font-normal leading-normal text-muted-foreground">
                Exchange Portal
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
                <p>Help & Support</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </SidebarFooter>
      </Sidebar>
    </TooltipProvider>
  );
}