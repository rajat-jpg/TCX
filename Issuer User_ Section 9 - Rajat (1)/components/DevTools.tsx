/**
 * SCREEN: 0.3.1
 * COMPONENT: DevTools
 * DEPARTMENT: Core Development
 * 
 * DESCRIPTION: Development tools overlay for internal testing and screen identification
 * LAST_MODIFIED: 2024-01-31
 * VERSION: 1.0.0
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - React (useState, useEffect hooks)
 * - ShadCN UI (badge, button, tooltip components)
 * - Lucide React (development icons)
 * 
 * NOTES:
 * - Shows current screen number for testing purposes
 * - Toggleable visibility with keyboard shortcut (Ctrl+Shift+D)
 * - Persistent state using localStorage
 * - Positioned to avoid interference with main UI
 * - Only visible in development/testing environment
 */

import { useState, useEffect } from 'react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { 
  Bug, 
  Eye, 
  EyeOff, 
  Monitor,
  X
} from 'lucide-react';

interface DevToolsProps {
  currentScreen: string;
  activeDepartment: string;
  activeView: string;
}

// Developer Note: Screen mapping for display purposes
const getScreenInfo = (activeDepartment: string, activeView: string) => {
  // Department mapping
  const deptMap: Record<string, { number: number, name: string }> = {
    'surveillance': { number: 1, name: 'Surveillance' },
    'trading-ops': { number: 2, name: 'Trading Operations' },
    'market-data': { number: 3, name: 'Market Data & Analytics' },
    'compliance': { number: 4, name: 'Compliance & Regulatory' },
    'risk': { number: 5, name: 'Risk Management' },
    'settlement': { number: 6, name: 'Settlement & Clearing' },
    'technology': { number: 7, name: 'Technology & Infrastructure' },
    'members': { number: 8, name: 'Member Services' },
    'development': { number: 9, name: 'Market Development' },
    'finance': { number: 10, name: 'Finance & Administration' }
  };

  // Section mapping for Surveillance department
  const surveillanceSections: Record<string, number> = {
    'dashboard': 1,
    'companies': 2,
    'alerts': 3,
    'trading': 4,
    'reports': 5,
    'users': 6,
    'settings': 7
  };

  // Section mapping for Trading Operations department
  const tradingOpsSections: Record<string, number> = {
    'orders': 1,
    'execution': 2,
    'market-making': 3,
    'sessions': 4
  };

  // Section mapping for Market Data department
  const marketDataSections: Record<string, number> = {
    'feeds': 1,
    'insights': 2,
    'pricing': 3,
    'analytics': 4
  };

  const dept = deptMap[activeDepartment];
  if (!dept) return { screenNumber: '0.0.0', deptName: 'Unknown', sectionName: 'Unknown' };

  let sectionNumber = 1;
  let sectionName = activeView;

  // Get section number based on department
  if (activeDepartment === 'surveillance' && surveillanceSections[activeView]) {
    sectionNumber = surveillanceSections[activeView];
  } else if (activeDepartment === 'trading-ops' && tradingOpsSections[activeView]) {
    sectionNumber = tradingOpsSections[activeView];
  } else if (activeDepartment === 'market-data' && marketDataSections[activeView]) {
    sectionNumber = marketDataSections[activeView];
  }

  // Format section name for display
  sectionName = activeView.charAt(0).toUpperCase() + activeView.slice(1).replace('-', ' ');

  return {
    screenNumber: `${dept.number}.${sectionNumber}.1`,
    deptName: dept.name,
    sectionName
  };
};

export function DevTools({ currentScreen, activeDepartment, activeView }: DevToolsProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  // Developer Note: Load saved state from localStorage
  useEffect(() => {
    const savedVisibility = localStorage.getItem('devtools-visible');
    const savedExpanded = localStorage.getItem('devtools-expanded');
    
    if (savedVisibility === 'true') {
      setIsVisible(true);
    }
    if (savedExpanded === 'true') {
      setIsExpanded(true);
    }
  }, []);

  // Developer Note: Keyboard shortcut to toggle dev tools (Ctrl+Shift+D)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.shiftKey && event.key === 'D') {
        event.preventDefault();
        toggleVisibility();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleVisibility = () => {
    const newVisibility = !isVisible;
    setIsVisible(newVisibility);
    localStorage.setItem('devtools-visible', newVisibility.toString());
  };

  const toggleExpanded = () => {
    const newExpanded = !isExpanded;
    setIsExpanded(newExpanded);
    localStorage.setItem('devtools-expanded', newExpanded.toString());
  };

  // Developer Note: Get current screen information
  const screenInfo = getScreenInfo(activeDepartment, activeView);

  if (!isVisible) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                size="sm" 
                variant="outline"
                onClick={toggleVisibility}
                className="h-8 w-8 p-0 bg-muted/80 hover:bg-muted border-border shadow-sm"
              >
                <Bug className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p className="text-sm font-medium">Show Dev Tools (Ctrl+Shift+D)</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="bg-card border border-border rounded-lg shadow-lg p-3 min-w-[280px]">
        {/* Developer Info: Header with controls */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Monitor className="h-4 w-4 text-chart-1" />
            <span className="text-sm font-medium text-card-foreground">Developer Tools</span>
          </div>
          <div className="flex items-center gap-1">
            <Button 
              size="sm" 
              variant="ghost"
              onClick={toggleExpanded}
              className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground"
            >
              {isExpanded ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
            </Button>
            <Button 
              size="sm" 
              variant="ghost"
              onClick={toggleVisibility}
              className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground"
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        </div>

        {/* Developer Info: Screen number badge - always visible */}
        <div className="flex items-center gap-2 mb-2">
          <Badge className="bg-primary text-primary-foreground font-mono text-xs px-2 py-1">
            SCREEN: {screenInfo.screenNumber}
          </Badge>
          <Badge variant="outline" className="text-xs px-2 py-1">
            v1.0.0
          </Badge>
        </div>

        {/* Developer Info: Expanded details */}
        {isExpanded && (
          <div className="space-y-2 pt-2 border-t border-border">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-muted-foreground">Department:</span>
                <div className="font-medium text-foreground">{screenInfo.deptName}</div>
              </div>
              <div>
                <span className="text-muted-foreground">Section:</span>
                <div className="font-medium text-foreground">{screenInfo.sectionName}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-muted-foreground">Dept ID:</span>
                <div className="font-mono text-foreground">{activeDepartment}</div>
              </div>
              <div>
                <span className="text-muted-foreground">View ID:</span>
                <div className="font-mono text-foreground">{activeView}</div>
              </div>
            </div>
            <div className="pt-2 border-t border-border">
              <div className="text-xs text-muted-foreground">
                Keyboard shortcut: <kbd className="px-1 py-0.5 text-xs bg-muted rounded">Ctrl+Shift+D</kbd>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}