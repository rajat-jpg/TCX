/**
 * SCREEN: 6.x.x
 * COMPONENT: BookBuilding (Price Discovery & Bidding)
 * DEPARTMENT: Book Building
 */

interface BookBuildingProps {
  activeView: string;
}

export function BookBuilding({ activeView }: BookBuildingProps) {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      <h1 className="text-2xl font-medium leading-tight">Book Building</h1>
      <p className="text-sm font-normal leading-normal text-muted-foreground">Price discovery and bidding process management</p>
    </div>
  );
}