/**
 * SCREEN: 4.x.x
 * COMPONENT: DocumentationPortal (DRHP, RHP, Legal)
 * DEPARTMENT: Documentation
 * 
 * DESCRIPTION: Document management system for IPO regulatory filings
 * LAST_MODIFIED: 2024-08-01
 * VERSION: 2.0.0
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - ShadCN UI (cards, buttons, dialogs)
 * - Lucide React (icons)
 * - DRHPEditor component for rich text editing
 * 
 * NOTES:
 * - v2.0.0: Added Google Docs-style DRHP editor for section 4.1
 * - Handles DRHP preparation, RHP management, legal documents, due diligence
 * - Includes AI-assisted document drafting and regulatory compliance checking
 * - Rich text editor with page numbering and image insertion capabilities
 * - Explicit typography and spacing overrides per guidelines
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { FileText } from "lucide-react";
import { DRHPEditor } from "./DRHPEditor";

interface DocumentationPortalProps {
  activeView: string;
}

export function DocumentationPortal({ activeView }: DocumentationPortalProps) {
  const renderActiveView = () => {
    switch (activeView) {
      case 'editor':        // Screen 4.1.1 - DRHP Editor
        return <DRHPEditor />;
      case 'rhp':          // Screen 4.2.1 - RHP Management
        return <RHPManagementView />;
      case 'legal':        // Screen 4.3.1 - Legal Documents
        return <LegalDocumentsView />;
      case 'diligence':    // Screen 4.4.1 - Due Diligence
        return <DueDiligenceView />;
      default:
        return <DocumentationOverview />;
    }
  };

  return renderActiveView();
}

function DocumentationOverview() {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-medium leading-tight text-foreground">
          Documentation Portal
        </h1>
        <p className="text-sm font-normal leading-normal text-muted-foreground">
          Document management system for IPO regulatory filings and compliance
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium leading-normal flex items-center gap-2">
              <FileText className="h-4 w-4" />
              DRHP Editor
            </CardTitle>
            <CardDescription className="text-sm font-normal leading-normal">
              Draft Red Herring Prospectus creation and editing
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm font-normal leading-normal text-muted-foreground">
              Comprehensive document editor with AI assistance, section navigation, and regulatory compliance checking.
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium leading-normal flex items-center gap-2">
              <FileText className="h-4 w-4" />
              RHP Management
            </CardTitle>
            <CardDescription className="text-sm font-normal leading-normal">
              Red Herring Prospectus finalization
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm font-normal leading-normal text-muted-foreground">
              Finalize and manage Red Herring Prospectus for regulatory submission.
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium leading-normal flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Legal Documents
            </CardTitle>
            <CardDescription className="text-sm font-normal leading-normal">
              Legal documentation management
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm font-normal leading-normal text-muted-foreground">
              Manage legal documents and compliance requirements.
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium leading-normal flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Due Diligence
            </CardTitle>
            <CardDescription className="text-sm font-normal leading-normal">
              Due diligence process management
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm font-normal leading-normal text-muted-foreground">
              Track and manage due diligence documentation and processes.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function RHPManagementView() {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-medium leading-tight text-foreground">
          RHP Management
        </h1>
        <p className="text-sm font-normal leading-normal text-muted-foreground">
          Red Herring Prospectus finalization and regulatory submission
        </p>
      </div>
      <Card className="p-4">
        <CardContent className="pt-6 space-y-4">
          <p className="text-sm font-normal leading-normal text-muted-foreground">
            RHP management system will be implemented here
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function LegalDocumentsView() {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-medium leading-tight text-foreground">
          Legal Documents
        </h1>
        <p className="text-sm font-normal leading-normal text-muted-foreground">
          Legal documentation and compliance management
        </p>
      </div>
      <Card className="p-4">
        <CardContent className="pt-6 space-y-4">
          <p className="text-sm font-normal leading-normal text-muted-foreground">
            Legal documents management system will be implemented here
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function DueDiligenceView() {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-medium leading-tight text-foreground">
          Due Diligence
        </h1>
        <p className="text-sm font-normal leading-normal text-muted-foreground">
          Due diligence process management and documentation
        </p>
      </div>
      <Card className="p-4">
        <CardContent className="pt-6 space-y-4">
          <p className="text-sm font-normal leading-normal text-muted-foreground">
            Due diligence management system will be implemented here
          </p>
        </CardContent>
      </Card>
    </div>
  );
}