/**
 * SCREEN: 0.4.1
 * COMPONENT: HeaderDemo
 * DEPARTMENT: Core Development
 * 
 * DESCRIPTION: Demo component to showcase fixed header functionality
 * LAST_MODIFIED: 2024-01-31
 * VERSION: 1.0.0
 * DEVELOPER: System
 * 
 * DEPENDENCIES:
 * - React
 * - ShadCN UI (card component)
 * 
 * NOTES:
 * - Demonstrates fixed header behavior with content scrolling
 * - Shows animated toggle button states
 * - Provides visual feedback for header positioning
 * - Includes content to test scroll behavior
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

export function HeaderDemo() {
  return (
    <div className="space-y-6">
      {/* Developer Info: Header demo explanation */}
      <Card className="p-6">
        <CardHeader className="p-0 pb-4">
          <CardTitle className="text-xl font-medium leading-tight">Fixed Header Demo</CardTitle>
          <CardDescription className="text-sm font-normal leading-normal">
            The header is now positioned fixed at the top of the viewport and remains visible during scrolling.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <h3 className="text-base font-medium leading-tight">Toggle Button Animation</h3>
              <p className="text-sm font-normal leading-normal text-muted-foreground">
                Click the toggle button in the header to see the animated transition from hamburger icon to X icon.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-medium leading-tight">Fixed Positioning</h3>
              <p className="text-sm font-normal leading-normal text-muted-foreground">
                The header stays in place even when scrolling through content, ensuring the navigation is always accessible.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Developer Info: Content cards to demonstrate scrolling */}
      {Array.from({ length: 8 }, (_, i) => (
        <Card key={i} className="p-6">
          <CardHeader className="p-0 pb-4">
            <CardTitle className="text-lg font-medium leading-tight">Demo Content Card {i + 1}</CardTitle>
            <CardDescription className="text-sm font-normal leading-normal">
              This content demonstrates that the header remains fixed while content scrolls beneath it.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-4">
              <p className="text-sm font-normal leading-normal text-muted-foreground">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="p-4 bg-muted rounded-md">
                  <h4 className="text-sm font-medium leading-normal mb-2">Feature {i + 1}A</h4>
                  <p className="text-xs font-normal leading-normal text-muted-foreground">
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                  </p>
                </div>
                <div className="p-4 bg-muted rounded-md">
                  <h4 className="text-sm font-medium leading-normal mb-2">Feature {i + 1}B</h4>
                  <p className="text-xs font-normal leading-normal text-muted-foreground">
                    Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}