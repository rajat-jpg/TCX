/**
 * SCREEN: 0.0.1
 * COMPONENT: App (Main Entry Point)
 * DEPARTMENT: Core Application
 * 
 * DESCRIPTION: IPO Issuer Portal - Main application for companies going public
 * LAST_MODIFIED: 2025-08-01
 * VERSION: 2.2.0
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - React (useState hook)
 * - ShadCN UI components (Sidebar system)
 * - All IPO department components (1.x.x - 9.x.x)
 * - ScreenIndicator component for permanent screen identification
 * 
 * NOTES:
 * - Manages global navigation state for all IPO departments
 * - Implements sidebar provider for consistent navigation UX
 * - Routes between 9 main IPO process departments and their sub-sections
 * - Includes permanent screen indicator in top-right
 * - v2.2.0: Fixed routing for Quarterly Results Filing (9.4.x) and Investor Relations (9.5.x)
 * - Covers full IPO lifecycle: Board resolutions → Trading commencement → Analytics
 * - Supports DLT-based digital share conversion and modern IPO processes
 * - Future: Consider implementing React Router for URL-based navigation
 */

import { useState } from 'react';
import { SidebarProvider, SidebarInset } from './components/ui/sidebar';
import { IPOSidebar } from './components/IPOSidebar';
import { IPOHeader } from './components/IPOHeader';
import { ScreenIndicator } from './components/ScreenIndicator';

// IPO Dashboard Department Components (1.x.x)
import { IPODashboard } from './components/IPODashboard';
import { IPOTimeline } from './components/IPOTimeline';
import { ComplianceStatus } from './components/ComplianceStatus';
import { IPOOverview } from './components/IPOOverview';
import { ProgressTracking } from './components/ProgressTracking';
import { IPOUserManagement } from './components/IPOUserManagement';

// Corporate Governance Department Components (2.x.x)
import { CorporateGovernance } from './components/CorporateGovernance';

// Share Management Department Components (3.x.x)
import { ShareManagement } from './components/ShareManagement';

// Documentation Department Components (4.x.x)
import { DocumentationPortal } from './components/DocumentationPortal';

// ISIN & Regulatory Department Components (5.x.x)
import { ISINRegulatory } from './components/ISINRegulatory';

// Book Building Department Components (6.x.x)
import { BookBuilding } from './components/BookBuilding';

// Allocation Department Components (7.x.x)
import { AllocationManagement } from './components/AllocationManagement';

// Market Preparation Department Components (8.x.x)
import { MarketPreparation } from './components/MarketPreparation';

// Post-Listing & Analytics Department Components (9.x.x)
import { PostListing } from './components/PostListing';
import { QuarterlyResultsFiling } from './components/QuarterlyResultsFiling';
import { IPOAnalytics } from './components/IPOAnalytics';

export default function App() {
  const [activeDepartment, setActiveDepartment] = useState('dashboard');
  const [activeView, setActiveView] = useState('overview');

  const renderActiveView = () => {
    // Department 1: IPO Dashboard (Screens 1.x.x)
    if (activeDepartment === 'dashboard') {
      switch (activeView) {
        case 'overview':     // Screen 1.1.1
          return <IPODashboard />;
        case 'timeline':     // Screen 1.2.1
          return <IPOTimeline />;
        case 'compliance':   // Screen 1.3.1
          return <ComplianceStatus />;
        case 'details':      // Screen 1.4.1
          return <IPOOverview />;
        case 'progress':     // Screen 1.5.1
          return <ProgressTracking />;
        case 'users':        // Screen 1.6.1
          return <IPOUserManagement />;
        default:
          return <IPODashboard />;
      }
    }

    // Other Department Views (Screens 2.x.x - 9.x.x)
    switch (activeDepartment) {
      case 'governance':     // Department 2
        return <CorporateGovernance activeView={activeView} />;
      case 'shares':         // Department 3
        return <ShareManagement activeView={activeView} />;
      case 'documentation':  // Department 4
        return <DocumentationPortal activeView={activeView} />;
      case 'regulatory':     // Department 5
        return <ISINRegulatory activeView={activeView} />;
      case 'bookbuilding':   // Department 6
        return <BookBuilding activeView={activeView} />;
      case 'allocation':     // Department 7
        return <AllocationManagement activeView={activeView} />;
      case 'preparation':    // Department 8
        return <MarketPreparation activeView={activeView} />;
      case 'postlisting':    // Department 9
        // Handle all post-listing views with proper routing
        if (activeView === 'quarterly') {
          // Route quarterly results filing to separate component (9.4.x)
          return <QuarterlyResultsFiling activeView="dashboard" />;
        } else if (['analytics', 'reports', 'insights', 'settings'].includes(activeView)) {
          // Route analytics views (9.6.x - 9.9.x)
          return <IPOAnalytics activeView={activeView} />;
        } else {
          // Route other post-listing views (9.1.x - 9.3.x)
          return <PostListing activeView={activeView} />;
        }
      default:
        return <IPODashboard />;
    }
  };

  return (
    <SidebarProvider>
      {/* Developer Info: Global IPO navigation sidebar - Screen 0.1.1 */}
      <IPOSidebar 
        activeDepartment={activeDepartment}
        setActiveDepartment={setActiveDepartment}
        activeView={activeView} 
        setActiveView={setActiveView} 
      />
      
      {/* Developer Info: Main content area with proper sidebar integration */}
      <SidebarInset>
        {/* Developer Info: IPO application header with visible trigger - Screen 0.2.1 */}
        <IPOHeader 
          activeDepartment={activeDepartment}
          activeView={activeView}
        />
        
        {/* Developer Info: Scrollable content area with proper header spacing */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Developer Info: Dynamic IPO content area based on navigation */}
          {renderActiveView()}
        </div>
      </SidebarInset>

      {/* Developer Info: Permanent screen indicator - Screen 0.3.2 */}
      <ScreenIndicator 
        activeDepartment={activeDepartment}
        activeView={activeView}
      />
    </SidebarProvider>
  );
}