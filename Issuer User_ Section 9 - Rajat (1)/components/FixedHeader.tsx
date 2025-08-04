/**
 * SCREEN: 0.2.2
 * COMPONENT: FixedHeader
 * DEPARTMENT: Core Navigation
 * 
 * DESCRIPTION: Fixed position header with animated sidebar toggle and department info
 * LAST_MODIFIED: 2024-01-31
 * VERSION: 1.0.0
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - ShadCN UI (sidebar hook, badge, button components)
 * - Lucide React (icons)
 * - Motion React (animations)
 * 
 * NOTES:
 * - Fixed position at top of viewport with high z-index (z-50)
 * - Animated toggle button that changes from hamburger to X
 * - Always visible above sidebar content
 * - Responsive design with proper typography overrides
 * - Uses useSidebar hook to access sidebar state
 * - Department numbering system integration
 */

import { useSidebar } from './ui/sidebar';
import { Button } from './ui/button';
import { Bell, User } from 'lucide-react';
import { motion } from 'motion/react';

interface FixedHeaderProps {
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
  'surveillance': 'bg-black',
  'trading-ops': 'bg-black',
  'market-data': 'bg-black',
  'compliance': 'bg-black',
  'risk': 'bg-black',
  'settlement': 'bg-black',
  'technology': 'bg-black',
  'members': 'bg-black',
  'development': 'bg-black',
  'finance': 'bg-black'
};

export function FixedHeader({ activeDepartment, activeView }: FixedHeaderProps) {
  const { toggleSidebar, open } = useSidebar();
  const departmentName = departmentNames[activeDepartment] || 'Unknown Department';
  const departmentNumber = departmentNumbers[activeDepartment] || 0;
  const departmentColor = departmentColors[activeDepartment] || 'bg-gray-500';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="flex h-full items-center gap-4 px-4">
        {/* Developer Info: Animated toggle button - transforms between hamburger and X */}
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleSidebar}
          className="h-9 w-9 p-0 hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
          aria-label={open ? 'Close sidebar' : 'Open sidebar'}
        >
          <div className="relative h-5 w-5">
            {/* Developer Info: Hamburger to X animation using Motion */}
            <motion.div
              className="absolute inset-0 flex flex-col justify-center items-center"
              animate={open ? "open" : "closed"}
              initial={false}
            >
              {/* Top line */}
              <motion.span
                className="block h-0.5 w-5 bg-current rounded-full"
                variants={{
                  closed: { rotate: 0, y: -6 },
                  open: { rotate: 45, y: 0 }
                }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
              />
              
              {/* Middle line */}
              <motion.span
                className="block h-0.5 w-5 bg-current rounded-full mt-1"
                variants={{
                  closed: { opacity: 1, x: 0 },
                  open: { opacity: 0, x: -10 }
                }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
              />
              
              {/* Bottom line */}
              <motion.span
                className="block h-0.5 w-5 bg-current rounded-full mt-1"
                variants={{
                  closed: { rotate: 0, y: 6 },
                  open: { rotate: -45, y: 0 }
                }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
              />
            </motion.div>
          </div>
        </Button>
        
        {/* Developer Info: Department number badge */}
        <div className={`
          flex h-8 w-8 items-center justify-center rounded-md text-sm font-medium leading-tight text-white shadow-sm shrink-0
          ${departmentColor}
        `}>
          {departmentNumber}
        </div>
        
        {/* Developer Info: Department and section information with explicit typography */}
        <div className="flex flex-col gap-0.5 leading-none min-w-0 flex-1">
          <h1 className="text-base font-medium leading-tight text-foreground truncate">
            {departmentName}
          </h1>
          <span className="text-xs font-normal leading-normal text-muted-foreground truncate">
            {activeView.charAt(0).toUpperCase() + activeView.slice(1).replace('-', ' ')}
          </span>
        </div>
        
        {/* Developer Info: Brand logo/title for context */}
        <div className="hidden md:flex items-center gap-2">
          <span className="text-sm font-medium leading-normal text-foreground">
            Exchange Portal
          </span>
        </div>
        
        {/* Developer Info: Right section with user actions */}
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 w-8 p-0 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
          >
            <Bell className="h-4 w-4" />
            <span className="sr-only">Notifications</span>
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 w-8 p-0 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
          >
            <User className="h-4 w-4" />
            <span className="sr-only">User menu</span>
          </Button>
        </div>
      </div>
    </header>
  );
}