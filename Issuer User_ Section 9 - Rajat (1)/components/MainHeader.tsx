/**
 * SCREEN: 0.2.1
 * COMPONENT: MainHeader
 * DEPARTMENT: Core Navigation
 * 
 * DESCRIPTION: Application header with department info, toggle, and user actions
 * LAST_MODIFIED: 2024-01-31
 * VERSION: 1.4.1
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - ShadCN UI (sidebar, badge, button components)
 * - Lucide React (icons)
 * 
 * NOTES:
 * - Fixed toggle button positioning issue (v1.2.1)
 * - Added screen number indicator for development (v1.3.0)
 * - Fixed text overflow and layout containment (v1.3.1)
 * - Removed screen number badge from header (v1.3.2)
 * - Applied explicit typography overrides per guidelines (v1.3.3)
 * - Fixed hidden sidebar trigger button with proper z-index (v1.3.4)
 * - Enhanced trigger button visibility with explicit positioning (v1.3.5)
 * - v1.4.0: Fixed header overlap with sidebar using proper SidebarInset layout
 * - v1.4.1: Added proper left spacing to toggle button to prevent sidebar merge
 * - Responsive design with text truncation
 * - Proper sidebar integration following ShadCN patterns
 * - Department numbering system integration
 * - Explicit spacing and typography overrides per guidelines
 */

import { SidebarTrigger } from './ui/sidebar';
import { Button } from './ui/button';
import { Bell, User } from 'lucide-react';

interface MainHeaderProps {
  activeDepartment: string;
  activeView: string;
}

// Developer Note: Department mapping for display names
const departmentNames: Record<string, string> = {
  'surveillance': 'Surveillance',
  'trading-ops': 'Trading Operations',
  'market-data': 'Market Data & Analytics',
  'compliance': 'Compliance & Regulatory',
  'risk': 'Risk Management',
  'settlement': 'Settlement & Clearing',
  'technology': 'Technology & Infrastructure',
  'members': 'Member Services',
  'development': 'Market Development',
  'finance': 'Finance & Administration'
};

// Developer Note: Department numbers for visual identification
const departmentNumbers: Record<string, number> = {
  'surveillance': 1,
  'trading-ops': 2,
  'market-data': 3,
  'compliance': 4,
  'risk': 5,
  'settlement': 6,
  'technology': 7,
  'members': 8,
  'development': 9,
  'finance': 10
};

// Developer Note: Consistent black badges across all departments
const departmentColors: Record<string, string> = {
  'surveillance': 'bg-primary',
  'trading-ops': 'bg-primary',
  'market-data': 'bg-primary',
  'compliance': 'bg-primary',
  'risk': 'bg-primary',
  'settlement': 'bg-primary',
  'technology': 'bg-primary',
  'members': 'bg-primary',
  'development': 'bg-primary',
  'finance': 'bg-primary'
};

export function MainHeader({ activeDepartment, activeView }: MainHeaderProps) {
  const departmentName = departmentNames[activeDepartment] || 'Unknown Department';
  const departmentNumber = departmentNumbers[activeDepartment] || 0;
  const departmentColor = departmentColors[activeDepartment] || 'bg-gray-500';

  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-border pl-8 pr-6 bg-background">
      {/* Developer Info: Sidebar trigger with proper spacing and explicit styling */}
      <div className="flex items-center gap-4">
        <SidebarTrigger className="ml-2 text-sm font-medium leading-normal hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors" />
        
        {/* Developer Info: Department number badge with explicit sizing and typography */}
        <div className={`
          flex h-8 w-8 items-center justify-center rounded-md text-sm font-medium leading-normal text-primary-foreground shadow-sm shrink-0
          ${departmentColor}
        `}>
          {departmentNumber}
        </div>
        
        {/* Developer Info: Department and section information with explicit typography overrides */}
        <div className="flex flex-col gap-1 leading-none min-w-0">
          <h1 className="text-base font-medium leading-tight text-foreground truncate">
            {departmentName}
          </h1>
          <span className="text-xs font-normal leading-normal text-muted-foreground truncate">
            {activeView.charAt(0).toUpperCase() + activeView.slice(1).replace('-', ' ')}
          </span>
        </div>
      </div>
      
      {/* Developer Info: Right section with user actions and explicit button styling */}
      <div className="ml-auto flex items-center gap-2">
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-sm font-medium leading-normal hover:bg-accent hover:text-accent-foreground transition-colors">
          <Bell className="h-4 w-4" />
          <span className="sr-only">Notifications</span>
        </Button>
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-sm font-medium leading-normal hover:bg-accent hover:text-accent-foreground transition-colors">
          <User className="h-4 w-4" />
          <span className="sr-only">User profile</span>
        </Button>
      </div>
    </header>
  );
}