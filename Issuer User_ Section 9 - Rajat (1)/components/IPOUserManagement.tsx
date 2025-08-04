/**
 * SCREEN: 1.6.1
 * COMPONENT: IPOUserManagement (Team & Professional Management)
 * DEPARTMENT: IPO Dashboard
 * 
 * DESCRIPTION: Professional team management for IPO process including financial consultants, lawyers, company secretaries, and chartered accountants
 * LAST_MODIFIED: 2024-08-01
 * VERSION: 1.0.0
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - ShadCN UI (cards, tables, buttons, dialogs, forms, badges)
 * - Lucide React (icons)
 * - React (useState)
 * 
 * NOTES:
 * - Manages IPO professional team members and their access permissions
 * - Role-based access for different IPO workflow stages
 * - Supports Financial Consultant, Lawyer, Company Secretary, Chartered Accountant roles
 * - Tracks team member status, permissions, and last activity
 * - Add/edit team members with department-specific access
 * - Professional interface following IPO portal design guidelines
 * - Explicit typography and spacing overrides per guidelines
 */

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "./ui/table";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { 
  Users, 
  UserPlus, 
  Search, 
  Filter,
  MoreHorizontal,
  CheckCircle,
  Clock,
  UserCheck,
  Shield,
  Settings,
  Edit,
  Trash2,
  Mail,
  Phone,
  Building2,
  Briefcase,
  Scale,
  Calculator,
  FileText
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  status: 'active' | 'inactive' | 'pending';
  lastLogin: string;
  permissions: number;
  organization?: string;
}

const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@finance.in',
    phone: '+91 98765 43210',
    role: 'Financial Consultant',
    department: 'Financial Advisory',
    status: 'active',
    lastLogin: '2024-08-01 10:30',
    permissions: 15,
    organization: 'Kumar Financial Services'
  },
  {
    id: '2',
    name: 'Priya Sharma',
    email: 'priya.sharma@legalcorp.in',
    phone: '+91 98765 43211',
    role: 'Legal Counsel',
    department: 'Legal & Compliance',
    status: 'active',
    lastLogin: '2024-08-01 09:15',
    permissions: 12,
    organization: 'Sharma Legal Associates'
  },
  {
    id: '3',
    name: 'Amit Singh',
    email: 'amit.singh@csservices.in',
    phone: '+91 98765 43212',
    role: 'Company Secretary',
    department: 'Corporate Governance',
    status: 'active',
    lastLogin: '2024-08-01 08:45',
    permissions: 10,
    organization: 'Singh Corporate Services'
  },
  {
    id: '4',
    name: 'Neha Gupta',
    email: 'neha.gupta@ca.in',
    phone: '+91 98765 43213',
    role: 'Chartered Accountant',
    department: 'Financial Reporting',
    status: 'active',
    lastLogin: '2024-07-30 17:20',
    permissions: 8,
    organization: 'Gupta & Associates'
  },
  {
    id: '5',
    name: 'Suresh Patel',
    email: 'suresh.patel@merchant.in',
    phone: '+91 98765 43214',
    role: 'Investment Banker',
    department: 'Book Building',
    status: 'pending',
    lastLogin: '2024-07-28 16:10',
    permissions: 6,
    organization: 'Patel Investment Banking'
  }
];

const roleIcons: Record<string, any> = {
  'Financial Consultant': Calculator,
  'Legal Counsel': Scale,
  'Company Secretary': FileText,
  'Chartered Accountant': Briefcase,
  'Investment Banker': Building2,
  'Compliance Officer': Shield,
};

const roleColors: Record<string, string> = {
  'Financial Consultant': 'bg-blue-50 text-blue-700 border-blue-200',
  'Legal Counsel': 'bg-purple-50 text-purple-700 border-purple-200',
  'Company Secretary': 'bg-green-50 text-green-700 border-green-200',
  'Chartered Accountant': 'bg-orange-50 text-orange-700 border-orange-200',
  'Investment Banker': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Compliance Officer': 'bg-red-50 text-red-700 border-red-200',
};

export function IPOUserManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All Roles');
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="secondary" className="text-xs font-medium leading-normal bg-green-50 text-green-700 border-green-200">Active</Badge>;
      case 'pending':
        return <Badge variant="secondary" className="text-xs font-medium leading-normal bg-orange-50 text-orange-700 border-orange-200">Pending</Badge>;
      case 'inactive':
        return <Badge variant="outline" className="text-xs font-medium leading-normal">Inactive</Badge>;
      default:
        return <Badge variant="outline" className="text-xs font-medium leading-normal">Unknown</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-orange-600" />;
      default:
        return <UserCheck className="h-4 w-4 text-gray-400" />;
    }
  };

  const getRoleIcon = (role: string) => {
    const IconComponent = roleIcons[role] || Users;
    return <IconComponent className="h-4 w-4" />;
  };

  const filteredMembers = teamMembers.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'All Roles' || member.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const uniqueRoles = ['All Roles', ...Array.from(new Set(teamMembers.map(member => member.role)))];

  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-2xl font-medium leading-tight text-foreground">
            User Management
          </h1>
          <p className="text-sm font-normal leading-normal text-muted-foreground">
            Manage IPO professional team members and their access permissions
          </p>
        </div>
        <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
          <DialogTrigger asChild>
            <Button className="text-sm font-medium leading-normal gap-2">
              <UserPlus className="h-4 w-4" />
              Add Professional
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="text-base font-medium leading-normal">Add Team Member</DialogTitle>
              <DialogDescription className="text-sm font-normal leading-normal">
                Add a new professional to your IPO team. Choose their role and access permissions carefully.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right text-sm font-medium leading-normal">
                  Name
                </Label>
                <Input id="name" placeholder="Full name" className="col-span-3 text-sm font-normal leading-normal" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right text-sm font-medium leading-normal">
                  Email
                </Label>
                <Input id="email" type="email" placeholder="email@company.com" className="col-span-3 text-sm font-normal leading-normal" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="phone" className="text-right text-sm font-medium leading-normal">
                  Phone
                </Label>
                <Input id="phone" placeholder="+91 98765 43210" className="col-span-3 text-sm font-normal leading-normal" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="role" className="text-right text-sm font-medium leading-normal">
                  Role
                </Label>
                <Select>
                  <SelectTrigger className="col-span-3 text-sm font-normal leading-normal">
                    <SelectValue placeholder="Select professional role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="financial-consultant" className="text-sm font-normal leading-normal">Financial Consultant</SelectItem>
                    <SelectItem value="legal-counsel" className="text-sm font-normal leading-normal">Legal Counsel</SelectItem>
                    <SelectItem value="company-secretary" className="text-sm font-normal leading-normal">Company Secretary</SelectItem>
                    <SelectItem value="chartered-accountant" className="text-sm font-normal leading-normal">Chartered Accountant</SelectItem>
                    <SelectItem value="investment-banker" className="text-sm font-normal leading-normal">Investment Banker</SelectItem>
                    <SelectItem value="compliance-officer" className="text-sm font-normal leading-normal">Compliance Officer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="organization" className="text-right text-sm font-medium leading-normal">
                  Organization
                </Label>
                <Input id="organization" placeholder="Company/Firm name" className="col-span-3 text-sm font-normal leading-normal" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" className="text-sm font-medium leading-normal">Add Professional</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistics Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              Total Professionals
            </CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-medium leading-tight text-blue-600">12</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              Across all departments
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              Active Members
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-medium leading-tight text-green-600">10</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              Currently working
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              Professional Roles
            </CardTitle>
            <UserCheck className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-medium leading-tight text-purple-600">6</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              Different specializations
            </p>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-normal">
              Online Now
            </CardTitle>
            <Shield className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-medium leading-tight text-orange-600">4</div>
            <p className="text-xs font-normal leading-normal text-muted-foreground">
              Active in portal
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search & Filter */}
      <Card className="p-4">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-medium leading-normal">
            Search & Filter
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search professionals by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 text-sm font-normal leading-normal"
              />
            </div>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-[200px] text-sm font-normal leading-normal">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {uniqueRoles.map((role) => (
                  <SelectItem key={role} value={role} className="text-sm font-normal leading-normal">
                    {role}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Team Members Table */}
      <Card className="p-4">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-medium leading-normal flex items-center gap-2">
              <Users className="h-5 w-5" />
              IPO Professional Team ({filteredMembers.length})
            </CardTitle>
            <CardDescription className="text-sm font-normal leading-normal">
              Manage your IPO professional team and their access permissions
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-sm font-medium leading-normal">Professional</TableHead>
                <TableHead className="text-sm font-medium leading-normal">Role</TableHead>
                <TableHead className="text-sm font-medium leading-normal">Department</TableHead>
                <TableHead className="text-sm font-medium leading-normal">Status</TableHead>
                <TableHead className="text-sm font-medium leading-normal">Last Activity</TableHead>
                <TableHead className="text-sm font-medium leading-normal">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMembers.map((member) => (
                <TableRow key={member.id}>
                  <TableCell className="space-y-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium leading-normal">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-medium leading-normal">{member.name}</p>
                        <p className="text-xs font-normal leading-normal text-muted-foreground">{member.email}</p>
                        {member.organization && (
                          <p className="text-xs font-normal leading-normal text-muted-foreground">{member.organization}</p>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getRoleIcon(member.role)}
                      <Badge variant="secondary" className={`text-xs font-medium leading-normal ${roleColors[member.role] || 'bg-gray-50 text-gray-700 border-gray-200'}`}>
                        {member.role}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-normal leading-normal">{member.department}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(member.status)}
                      {getStatusBadge(member.status)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-normal leading-normal text-muted-foreground">
                      {member.lastLogin}
                    </span>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0 text-sm font-medium leading-normal">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel className="text-sm font-medium leading-normal">Actions</DropdownMenuLabel>
                        <DropdownMenuItem className="text-sm font-normal leading-normal">
                          <Edit className="mr-2 h-4 w-4" />
                          Edit Details
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-sm font-normal leading-normal">
                          <Settings className="mr-2 h-4 w-4" />
                          Manage Permissions
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-sm font-normal leading-normal">
                          <Mail className="mr-2 h-4 w-4" />
                          Send Message
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-sm font-normal leading-normal text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Remove Access
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Professional Roles Summary */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-4">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-medium leading-normal">
              Professional Role Distribution
            </CardTitle>
            <CardDescription className="text-sm font-normal leading-normal">
              Overview of team composition by role
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {[
                { role: 'Financial Consultant', count: 3, total: 12 },
                { role: 'Legal Counsel', count: 2, total: 12 },
                { role: 'Company Secretary', count: 2, total: 12 },
                { role: 'Chartered Accountant', count: 2, total: 12 },
                { role: 'Investment Banker', count: 2, total: 12 },
                { role: 'Compliance Officer', count: 1, total: 12 },
              ].map((item) => (
                <div key={item.role} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getRoleIcon(item.role)}
                    <span className="text-sm font-normal leading-normal">{item.role}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium leading-normal">{item.count} professionals</span>
                    <Badge variant="outline" className="text-xs font-medium leading-normal">
                      {Math.round((item.count / item.total) * 100)}%
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="p-4">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-medium leading-normal">
              Access Permissions Overview
            </CardTitle>
            <CardDescription className="text-sm font-normal leading-normal">
              Department access by professional role
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="space-y-2">
                <h4 className="text-sm font-medium leading-normal text-foreground">Full Access</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs font-medium leading-normal bg-blue-50 text-blue-700 border-blue-200">Financial Consultant</Badge>
                  <Badge variant="secondary" className="text-xs font-medium leading-normal bg-green-50 text-green-700 border-green-200">Company Secretary</Badge>
                </div>
              </div>
              
              <div className="space-y-2">
                <h4 className="text-sm font-medium leading-normal text-foreground">Department Specific</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs font-medium leading-normal bg-purple-50 text-purple-700 border-purple-200">Legal Counsel</Badge>
                  <Badge variant="secondary" className="text-xs font-medium leading-normal bg-orange-50 text-orange-700 border-orange-200">Chartered Accountant</Badge>
                  <Badge variant="secondary" className="text-xs font-medium leading-normal bg-indigo-50 text-indigo-700 border-indigo-200">Investment Banker</Badge>
                </div>
              </div>
              
              <div className="space-y-2">
                <h4 className="text-sm font-medium leading-normal text-foreground">Read Only</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs font-medium leading-normal bg-red-50 text-red-700 border-red-200">Compliance Officer</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}