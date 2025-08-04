/**
 * SCREEN: 4.1.1
 * COMPONENT: DRHPEditor (Google Docs-Style DRHP Editor)
 * DEPARTMENT: Documentation
 * 
 * DESCRIPTION: Rich text editor for DRHP (Draft Red Herring Prospectus) preparation with AI assistance
 * LAST_MODIFIED: 2024-08-01
 * VERSION: 1.0.0
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - ShadCN UI (cards, buttons, dialogs, inputs, textarea)
 * - Lucide React (icons)
 * - React (useState, useEffect, useRef)
 * 
 * NOTES:
 * - Google Docs-style interface with page numbering and AI assistant
 * - Document Outline sidebar with section navigation and status tracking
 * - Rich text editing capabilities with formatting toolbar
 * - Image insertion and document structure management
 * - AI-powered content suggestions and regulatory compliance checking
 * - Professional document layout suitable for regulatory submissions
 * - Section status management (Draft, In Review, Approved, Needs Revision)
 * - Word count tracking and page navigation
 * - Real-time collaboration features structure in place
 * - Explicit typography and spacing overrides per guidelines
 */

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { 
  FileText,
  Save,
  Download,
  Share2,
  Image,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  Quote,
  Table,
  Link,
  Undo,
  Redo,
  Eye,
  Settings,
  MessageSquare,
  Lightbulb,
  CheckCircle,
  AlertTriangle,
  Clock,
  User,
  Send,
  Plus,
  X,
  ChevronLeft,
  ChevronRight,
  Search,
  Replace,
  Printer,
  FileDown,
  Crown,
  Sparkles
} from "lucide-react";

interface DocumentSection {
  id: string;
  title: string;
  content: string;
  pageNumber: number;
  wordCount: number;
  lastModified: string;
  status: 'draft' | 'in-review' | 'approved' | 'needs-revision';
}

interface AISuggestion {
  id: string;
  type: 'compliance' | 'financial';
  category: string;
  title: string;
  description: string;
  originalText?: string;
  suggestedText?: string;
  timestamp: string;
  isRead: boolean;
  severity: 'high' | 'medium' | 'low';
}

const mockDocumentSections: DocumentSection[] = [
  {
    id: '1',
    title: 'Company Overview',
    content: 'We are a leading technology company specializing in digital transformation solutions for enterprises across India and Southeast Asia. Founded in 2015, our company has grown to serve over 500+ enterprise clients with innovative software products and services...',
    pageNumber: 1,
    wordCount: 850,
    lastModified: '2024-08-01 15:30',
    status: 'in-review'
  },
  {
    id: '2',
    title: 'Business Model & Revenue Streams',
    content: 'Our business model is built on three primary revenue streams: Software Licensing (45%), Professional Services (35%), and Maintenance & Support (20%). We follow a recurring revenue model with long-term contracts...',
    pageNumber: 3,
    wordCount: 1200,
    lastModified: '2024-08-01 14:15',
    status: 'approved'
  },
  {
    id: '3',
    title: 'Financial Performance',
    content: 'Our financial performance over the past three years demonstrates consistent growth and profitability. Revenue has grown at a CAGR of 35% from FY22 to FY24, reaching ₹250 crores in FY24...',
    pageNumber: 8,
    wordCount: 950,
    lastModified: '2024-08-01 16:45',
    status: 'draft'
  },
  {
    id: '4',
    title: 'Risk Factors',
    content: 'The following risk factors may materially and adversely affect our business, financial condition, results of operations, and prospects. Investors should carefully consider these risk factors...',
    pageNumber: 15,
    wordCount: 750,
    lastModified: '2024-08-01 13:20',
    status: 'needs-revision'
  }
];

const mockAISuggestions: AISuggestion[] = [
  {
    id: '0',
    type: 'compliance',
    category: 'Compliance',
    title: 'AI-Enhanced DRHP Structure',
    description: 'Artificial Intelligence-based prospectus format recommended for better investor engagement',
    timestamp: '2024-08-01 17:00',
    isRead: false,
    severity: 'high'
  },
  {
    id: '1',
    type: 'compliance',
    category: 'Compliance',
    title: 'Correct regulatory terminology',
    description: 'benami should follow SEBI guidelines for naming',
    originalText: 'benami',
    suggestedText: 'benami transactions',
    timestamp: '2024-08-01 16:50',
    isRead: false,
    severity: 'high'
  },
  {
    id: '2',
    type: 'financial',
    category: 'Financial',
    title: 'Consider financial data clarity',
    description: 'Financial statements structure could be simplified for better investor understanding',
    originalText: 'The problem of fictitious or benami names used to corner shares meant for retail investors',
    suggestedText: 'Fictitious transactions affecting retail investor allocations',
    timestamp: '2024-08-01 15:45',
    isRead: false,
    severity: 'medium'
  },
  {
    id: '3',
    type: 'compliance',
    category: 'Compliance',
    title: 'Use SEBI-compliant language',
    description: 'Terminology should align with ICDR regulations',
    originalText: 'Decentralized trading',
    suggestedText: 'Electronic trading platform',
    timestamp: '2024-08-01 13:45',
    isRead: false,
    severity: 'high'
  },
  {
    id: '4',
    type: 'financial',
    category: 'Financial',
    title: 'Clarify financial metrics',
    description: 'Financial ratios need proper context and benchmarking',
    timestamp: '2024-08-01 13:30',
    isRead: false,
    severity: 'medium'
  },
  {
    id: '5',
    type: 'compliance',
    category: 'Compliance',
    title: 'Mandatory disclosure check',
    description: 'Ensure all required SEBI disclosures are included',
    timestamp: '2024-08-01 13:15',
    isRead: false,
    severity: 'medium'
  },
  {
    id: '6',
    type: 'compliance',
    category: 'Compliance',
    title: 'Check for plagiarism and AI text',
    description: 'Ensure originality and compliance with SEBI guidelines',
    timestamp: '2024-08-01 12:45',
    isRead: false,
    severity: 'high'
  },
  {
    id: '7',
    type: 'financial',
    category: 'Financial',
    title: 'Revenue disclosure enhancement',
    description: 'Provide more detailed breakdown of revenue streams for investor clarity',
    timestamp: '2024-08-01 12:30',
    isRead: false,
    severity: 'medium'
  },
  {
    id: '8',
    type: 'financial',
    category: 'Financial',
    title: 'Financial projections clarity',
    description: 'Enhance forward-looking financial statements with proper disclaimers',
    timestamp: '2024-08-01 12:15',
    isRead: false,
    severity: 'medium'
  }
];

export function DRHPEditor() {
  const [activeSection, setActiveSection] = useState<string>('1');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages] = useState(24);
  const [wordCount, setWordCount] = useState(3750);
  const [aiSuggestions, setAiSuggestions] = useState<AISuggestion[]>(mockAISuggestions);
  const [showAIAssistant, setShowAIAssistant] = useState(true);
  const [documentSections] = useState<DocumentSection[]>(mockDocumentSections);
  const [isImageDialogOpen, setIsImageDialogOpen] = useState(false);
  const [newMessage, setNewMessage] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('compliance');
  const editorRef = useRef<HTMLDivElement>(null);

  const getStatusBadge = (status: DocumentSection['status']) => {
    switch (status) {
      case 'approved':
        return <Badge variant="secondary" className="text-xs font-medium leading-normal bg-green-50 text-green-700 border-green-200">Approved</Badge>;
      case 'in-review':
        return <Badge variant="secondary" className="text-xs font-medium leading-normal bg-blue-50 text-blue-700 border-blue-200">In Review</Badge>;
      case 'needs-revision':
        return <Badge variant="secondary" className="text-xs font-medium leading-normal bg-orange-50 text-orange-700 border-orange-200">Needs Revision</Badge>;
      default:
        return <Badge variant="outline" className="text-xs font-medium leading-normal">Draft</Badge>;
    }
  };

  const getSuggestionIndicator = (type: AISuggestion['type'], severity: AISuggestion['severity']) => {
    const baseClasses = "h-2 w-2 rounded-full";
    
    switch (type) {
      case 'compliance':
        return <div className={`${baseClasses} bg-red-500`} />;
      case 'financial':
        return <div className={`${baseClasses} bg-blue-500`} />;
      default:
        return <div className={`${baseClasses} bg-gray-500`} />;
    }
  };

  const approveSuggestion = (suggestionId: string) => {
    setAiSuggestions(prev => prev.filter(suggestion => suggestion.id !== suggestionId));
  };

  const editSuggestion = (suggestionId: string) => {
    setAiSuggestions(prev => prev.filter(suggestion => suggestion.id !== suggestionId));
  };

  const filterSuggestions = (filterType: string) => {
    setActiveFilter(filterType);
  };

  const filteredSuggestions = aiSuggestions.filter(suggestion => suggestion.type === activeFilter);
  
  const complianceSuggestions = aiSuggestions.filter(suggestion => suggestion.type === 'compliance');
  const financialSuggestions = aiSuggestions.filter(suggestion => suggestion.type === 'financial');

  const unreadSuggestionsCount = aiSuggestions.filter(s => !s.isRead).length;

  const currentSection = documentSections.find(section => section.id === activeSection);

  return (
    <div className="flex flex-1 h-screen overflow-hidden">
      {/* Main Editor Area */}
      <div className="flex-1 flex flex-col">
        {/* Editor Header */}
        <div className="border-b border-border bg-background px-4 py-3 space-y-3">
          {/* Document Title & Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText className="h-6 w-6 text-primary" />
              <div>
                <h1 className="text-base font-medium leading-normal text-foreground">
                  TechCorp Solutions - Draft Red Herring Prospectus
                </h1>
                <p className="text-xs font-normal leading-normal text-muted-foreground">
                  Last saved: {new Date().toLocaleTimeString()} • {wordCount.toLocaleString()} words
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="text-xs font-medium leading-normal gap-1">
                <Eye className="h-3 w-3" />
                Preview
              </Button>
              <Button variant="outline" size="sm" className="text-xs font-medium leading-normal gap-1">
                <Share2 className="h-3 w-3" />
                Share
              </Button>
              <Button variant="outline" size="sm" className="text-xs font-medium leading-normal gap-1">
                <Download className="h-3 w-3" />
                Export
              </Button>
              <Button size="sm" className="text-xs font-medium leading-normal gap-1">
                <Save className="h-3 w-3" />
                Save
              </Button>
            </div>
          </div>

          {/* Formatting Toolbar */}
          <div className="flex items-center gap-1 p-2 bg-muted rounded-md">
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-xs font-medium leading-normal">
                <Undo className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-xs font-medium leading-normal">
                <Redo className="h-4 w-4" />
              </Button>
            </div>
            <Separator orientation="vertical" className="h-6 mx-1" />
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-xs font-medium leading-normal">
                <Bold className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-xs font-medium leading-normal">
                <Italic className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-xs font-medium leading-normal">
                <Underline className="h-4 w-4" />
              </Button>
            </div>
            <Separator orientation="vertical" className="h-6 mx-1" />
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-xs font-medium leading-normal">
                <AlignLeft className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-xs font-medium leading-normal">
                <AlignCenter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-xs font-medium leading-normal">
                <AlignRight className="h-4 w-4" />
              </Button>
            </div>
            <Separator orientation="vertical" className="h-6 mx-1" />
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-xs font-medium leading-normal">
                <List className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-xs font-medium leading-normal">
                <ListOrdered className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-xs font-medium leading-normal">
                <Quote className="h-4 w-4" />
              </Button>
            </div>
            <Separator orientation="vertical" className="h-6 mx-1" />
            <div className="flex items-center gap-1">
              <Dialog open={isImageDialogOpen} onOpenChange={setIsImageDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-xs font-medium leading-normal">
                    <Image className="h-4 w-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle className="text-base font-medium leading-normal">Insert Image</DialogTitle>
                    <DialogDescription className="text-sm font-normal leading-normal">
                      Add charts, graphs, or other visual elements to your DRHP
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="image-upload" className="text-sm font-medium leading-normal">
                        Upload Image
                      </Label>
                      <Input id="image-upload" type="file" accept="image/*" className="text-sm font-normal leading-normal" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="image-caption" className="text-sm font-medium leading-normal">
                        Caption
                      </Label>
                      <Input id="image-caption" placeholder="Figure 1: Revenue Growth Chart" className="text-sm font-normal leading-normal" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="image-alt" className="text-sm font-medium leading-normal">
                        Alt Text
                      </Label>
                      <Input id="image-alt" placeholder="Chart showing 35% revenue CAGR" className="text-sm font-normal leading-normal" />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" className="text-sm font-medium leading-normal">Insert Image</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-xs font-medium leading-normal">
                <Table className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-xs font-medium leading-normal">
                <Link className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Editor Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Document Outline Sidebar */}
          <div className="w-64 border-r border-border bg-muted/30 overflow-y-auto">
            <div className="p-4 space-y-4">
              <div className="space-y-2">
                <h3 className="text-sm font-medium leading-normal text-foreground">Document Outline</h3>
                <p className="text-xs font-normal leading-normal text-muted-foreground">
                  Navigate sections quickly
                </p>
              </div>
              <ScrollArea className="h-[400px]">
                <div className="space-y-2">
                  {documentSections.map((section) => (
                    <div
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`
                        p-3 rounded-md cursor-pointer transition-colors duration-150
                        ${activeSection === section.id ? 'bg-primary text-primary-foreground' : 'hover:bg-accent hover:text-accent-foreground'}
                      `}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-sm font-medium leading-normal">{section.title}</h4>
                        {getStatusBadge(section.status)}
                      </div>
                      <div className="text-xs font-normal leading-normal opacity-80">
                        Page {section.pageNumber} • {section.wordCount} words
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </div>

          {/* Main Document Editor */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Editor Canvas */}
            <div className="flex-1 p-6 overflow-y-auto bg-gray-50">
              <div className="max-w-4xl mx-auto">
                {/* Document Page */}
                <div className="bg-white shadow-lg rounded-lg overflow-hidden">
                  {/* Page Header */}
                  <div className="p-8 border-b border-gray-200">
                    <div className="text-center space-y-2">
                      <h1 className="text-xl font-medium leading-tight text-foreground">
                        DRAFT RED HERRING PROSPECTUS
                      </h1>
                      <h2 className="text-lg font-medium leading-normal text-foreground">
                        TechCorp Solutions Private Limited
                      </h2>
                      <p className="text-sm font-normal leading-normal text-muted-foreground">
                        (Incorporated under the Companies Act, 2013)
                      </p>
                    </div>
                  </div>

                  {/* Current Section Content */}
                  <div className="p-8 min-h-[600px]">
                    {currentSection && (
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <h2 className="text-lg font-medium leading-normal text-foreground">
                            {currentSection.title}
                          </h2>
                          {getStatusBadge(currentSection.status)}
                        </div>
                        
                        <div 
                          ref={editorRef}
                          className="prose max-w-none"
                          contentEditable
                          suppressContentEditableWarning={true}
                          style={{ minHeight: '400px' }}
                        >
                          <p className="text-sm font-normal leading-normal text-foreground">
                            {currentSection.content}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Page Footer */}
                  <div className="px-8 py-4 border-t border-gray-200 bg-gray-50">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-normal leading-normal text-muted-foreground">
                        TechCorp Solutions - DRHP
                      </p>
                      <p className="text-xs font-normal leading-normal text-muted-foreground">
                        Page {currentSection?.pageNumber || 1}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Page Navigation */}
            <div className="border-t border-border bg-background px-6 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" disabled={currentPage === 1} className="text-xs font-medium leading-normal">
                      <ChevronLeft className="h-3 w-3" />
                    </Button>
                    <span className="text-sm font-normal leading-normal text-muted-foreground">
                      Page {currentPage} of {totalPages}
                    </span>
                    <Button variant="outline" size="sm" disabled={currentPage === totalPages} className="text-xs font-medium leading-normal">
                      <ChevronRight className="h-3 w-3" />
                    </Button>
                  </div>
                  <Separator orientation="vertical" className="h-4" />
                  <div className="text-xs font-normal leading-normal text-muted-foreground">
                    {wordCount.toLocaleString()} words
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="text-xs font-medium leading-normal gap-1">
                    <Search className="h-3 w-3" />
                    Find
                  </Button>
                  <Button variant="outline" size="sm" className="text-xs font-medium leading-normal gap-1">
                    <Printer className="h-3 w-3" />
                    Print
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Google Docs-Style AI Assistant Sidebar */}
      {showAIAssistant && (
        <div className="w-80 border-l border-border bg-background flex flex-col">
          {/* Merged Review Suggestions Header & Categories */}
          <div className="p-4 border-b border-border bg-muted/30">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <h3 className="text-sm font-medium leading-normal text-foreground">
                  Review suggestions
                </h3>
                <Badge 
                  variant="secondary" 
                  className="text-xs font-medium leading-normal bg-gray-600 text-white border-gray-600 px-2 py-0.5 rounded-full"
                >
                  {aiSuggestions.length}
                </Badge>
                {unreadSuggestionsCount > 0 && (
                  <Badge 
                    variant="secondary" 
                    className="text-xs font-medium leading-normal bg-blue-600 text-white border-blue-600 px-2 py-0.5 rounded-full"
                  >
                    AI
                  </Badge>
                )}
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setShowAIAssistant(false)}
                className="h-8 w-8 p-0 text-xs font-medium leading-normal"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            {/* Category Filter Buttons */}
            <div className="flex items-center gap-3 text-xs font-medium leading-normal">
              <button
                onClick={() => filterSuggestions('compliance')}
                className={`
                  flex items-center gap-2 px-2 py-1 rounded hover:bg-accent transition-colors duration-150
                  ${activeFilter === 'compliance' ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:text-foreground'}
                `}
              >
                <div className="h-2 w-2 rounded-full bg-red-500"></div>
                <span>Compliance</span>
                <Badge 
                  variant="secondary" 
                  className="text-xs font-medium leading-normal bg-red-600 text-white border-red-600 px-1.5 py-0.5 rounded-full ml-1"
                >
                  {complianceSuggestions.length}
                </Badge>
              </button>
              <button
                onClick={() => filterSuggestions('financial')}
                className={`
                  flex items-center gap-2 px-2 py-1 rounded hover:bg-accent transition-colors duration-150
                  ${activeFilter === 'financial' ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:text-foreground'}
                `}
              >
                <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                <span>Financial</span>
                <Badge 
                  variant="secondary" 
                  className="text-xs font-medium leading-normal bg-blue-600 text-white border-blue-600 px-1.5 py-0.5 rounded-full ml-1"
                >
                  {financialSuggestions.length}
                </Badge>
              </button>
            </div>
          </div>

          {/* AI Suggestions List */}
          <ScrollArea className="flex-1">
            <div className="p-2 space-y-1">
              {filteredSuggestions.map((suggestion, index) => {
                // Special styling for the first featured suggestion
                const isFeatured = suggestion.id === '0';
                
                return (
                  <div 
                    key={suggestion.id} 
                    className={`
                      border rounded-md p-3 transition-colors duration-150
                      ${isFeatured 
                        ? 'border-blue-200 bg-blue-50 hover:bg-blue-100' 
                        : 'border-border bg-background hover:bg-muted/50'
                      }
                    `}
                  >
                    <div className="space-y-3">
                      {/* Suggestion Header */}
                      <div className="flex items-start gap-3">
                        <div className="mt-1.5">
                          {isFeatured ? (
                            <Crown className="h-3 w-3 text-blue-600" />
                          ) : (
                            getSuggestionIndicator(suggestion.type, suggestion.severity)
                          )}
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center gap-2">
                            <span className={`
                              text-xs font-medium leading-normal uppercase tracking-wide
                              ${isFeatured ? 'text-blue-700' : 'text-muted-foreground'}
                            `}>
                              {suggestion.category}
                            </span>
                            {isFeatured && (
                              <Badge 
                                variant="secondary" 
                                className="text-xs font-medium leading-normal bg-green-600 text-white border-green-600 px-1.5 py-0.5 rounded-full"
                              >
                                New!
                              </Badge>
                            )}
                            {!suggestion.isRead && !isFeatured && (
                              <div className="h-1.5 w-1.5 bg-blue-600 rounded-full"></div>
                            )}
                          </div>
                          <h4 className={`
                            text-sm font-medium leading-normal
                            ${isFeatured ? 'text-blue-900' : 'text-foreground'}
                          `}>
                            {suggestion.title}
                          </h4>
                          {suggestion.description && (
                            <p className={`
                              text-xs font-normal leading-normal
                              ${isFeatured ? 'text-blue-700' : 'text-muted-foreground'}
                            `}>
                              {suggestion.description}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Original and Suggested Text */}
                      {suggestion.originalText && suggestion.suggestedText && (
                        <div className="space-y-2 pl-5">
                          <div className="p-2 bg-red-50 border border-red-200 rounded text-xs font-normal leading-normal">
                            <span className="line-through text-red-700">{suggestion.originalText}</span>
                          </div>
                          <div className="p-2 bg-green-50 border border-green-200 rounded text-xs font-normal leading-normal">
                            <span className="text-green-700">{suggestion.suggestedText}</span>
                          </div>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2 pl-5">
                        <Button 
                          size="sm" 
                          onClick={() => approveSuggestion(suggestion.id)}
                          className={`
                            h-7 px-3 text-xs font-medium leading-normal text-white
                            ${isFeatured 
                              ? 'bg-green-700 hover:bg-green-800' 
                              : 'bg-green-600 hover:bg-green-700'
                            }
                          `}
                        >
                          Approve
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => editSuggestion(suggestion.id)}
                          className="h-7 px-3 text-xs font-medium leading-normal"
                        >
                          Edit
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredSuggestions.length === 0 && (
                <div className="p-8 text-center">
                  <CheckCircle className="h-12 w-12 mx-auto text-green-600 mb-3" />
                  <h3 className="text-sm font-medium leading-normal text-foreground mb-2">
                    No {activeFilter} suggestions
                  </h3>
                  <p className="text-xs font-normal leading-normal text-muted-foreground">
                    No {activeFilter} suggestions found. Try switching to the other category.
                  </p>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* AI Chat Input */}
          <div className="p-4 border-t border-border">
            <div className="space-y-3">
              <div className="flex gap-2">
                <Input
                  placeholder="Ask AI for help with your DRHP..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="text-sm font-normal leading-normal"
                />
                <Button size="sm" className="text-xs font-medium leading-normal gap-1">
                  <Send className="h-3 w-3" />
                </Button>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="text-xs font-medium leading-normal flex-1">
                  Check Compliance
                </Button>
                <Button variant="outline" size="sm" className="text-xs font-medium leading-normal flex-1">
                  Suggest Content
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AI Assistant Toggle (when hidden) */}
      {!showAIAssistant && (
        <div className="fixed right-4 bottom-4">
          <div className="relative">
            <Button 
              onClick={() => setShowAIAssistant(true)}
              className="h-12 w-12 rounded-full shadow-lg text-sm font-medium leading-normal bg-blue-600 hover:bg-blue-700 text-white"
            >
              <MessageSquare className="h-5 w-5" />
            </Button>
            {unreadSuggestionsCount > 0 && (
              <div className="absolute -top-1 -right-1 h-6 w-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-medium leading-normal">
                {unreadSuggestionsCount}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}