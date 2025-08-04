/**
 * SCREEN: 1.4.1
 * COMPONENT: IPOOverview (Detailed IPO Information)
 * DEPARTMENT: IPO Dashboard
 */

import { Card, CardContent } from "./ui/card";

export function IPOOverview() {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      <h1 className="text-2xl font-medium leading-tight">IPO Details</h1>
      <Card className="p-4">
        <CardContent className="pt-6">
          <p className="text-sm font-normal leading-normal text-muted-foreground">
            Detailed IPO information and specifications
          </p>
        </CardContent>
      </Card>
    </div>
  );
}