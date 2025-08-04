/**
 * SCREEN: 7.x.x
 * COMPONENT: AllocationManagement (Share Allocation & Investor Management)
 * DEPARTMENT: Allocation
 */

interface AllocationManagementProps {
  activeView: string;
}

export function AllocationManagement({ activeView }: AllocationManagementProps) {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      <h1 className="text-2xl font-medium leading-tight">Allocation Management</h1>
      <p className="text-sm font-normal leading-normal text-muted-foreground">Share allocation and investor management system</p>
    </div>
  );
}