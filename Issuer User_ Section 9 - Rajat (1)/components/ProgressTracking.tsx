/**
 * SCREEN: 1.5.1
 * COMPONENT: ProgressTracking (Progress Monitoring)
 * DEPARTMENT: IPO Dashboard
 */

import { Card, CardContent } from "./ui/card";

export function ProgressTracking() {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      <h1 className="text-2xl font-medium leading-tight">Progress Tracking</h1>
      <Card className="p-4">
        <CardContent className="pt-6">
          <p className="text-sm font-normal leading-normal text-muted-foreground">
            Comprehensive progress tracking across all IPO phases
          </p>
        </CardContent>
      </Card>
    </div>
  );
}