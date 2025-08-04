# IPO Issuer Portal - Development Guidelines

## Version Control & Documentation Standards

### Screen Numbering System
All screens follow the format: `DEPT.SECT.FUNC` where:
- **DEPT**: Department number (1-9)
- **SECT**: Section number within department (1-7)
- **FUNC**: Function/screen variant (1-9)

**Example**: Screen `4.1.3` = Department 4 (Documentation), Section 1 (DRHP), Function 3 (Editor View)

### Department Mapping
1. **IPO Dashboard** (1.x.x) - Overview, timeline, compliance status, progress tracking
2. **Corporate Governance** (2.x.x) - Board resolutions, governance structure, policies
3. **Share Management** (3.x.x) - DLT conversion, digital shares, equity structure
4. **Documentation** (4.x.x) - DRHP/RHP creation, regulatory documents, filing
5. **ISIN & Regulatory** (5.x.x) - ISIN generation, regulatory approvals, compliance
6. **Book Building** (6.x.x) - Pricing, bidding process, investor allocation
7. **Allocation Management** (7.x.x) - Share allocation, book building results
8. **Market Preparation** (8.x.x) - Market maker arrangements, listing preparation
9. **Post-Listing & Analytics** (9.x.x) - Trading commencement, ongoing compliance, analytics

### Developer Comment Standards
Each component must include:
```jsx
/**
 * SCREEN: [SCREEN_NUMBER]
 * COMPONENT: [Component Name]
 * DEPARTMENT: [Department Name]
 * 
 * DESCRIPTION: [Brief description of functionality]
 * LAST_MODIFIED: [YYYY-MM-DD]
 * VERSION: [Semantic version]
 * DEVELOPER: [Developer initials or name]
 * 
 * DEPENDENCIES:
 * - [List key dependencies]
 * 
 * NOTES:
 * - [Any important implementation notes]
 * - [Known issues or future improvements]
 */
```

### Developer Tools Integration
All screens include development tools for internal testing:

#### Screen Number Display
- **Header Badge**: Subtle screen number indicator in main header
- **DevTools Overlay**: Toggleable overlay with detailed screen information
- **Keyboard Shortcut**: `Ctrl+Shift+D` to toggle DevTools visibility

#### DevTools Features
- Current screen number identification
- Department and section details
- Component version information
- Persistent visibility state
- Expandable detail view

## Design System Guidelines

### Base Design Principles
* Use responsive layouts with flexbox and grid by default
* Maintain consistent spacing using Tailwind's spacing scale
* Follow the established color scheme from globals.css
* Ensure accessibility compliance (WCAG 2.1 AA)
* **IMPORTANT**: Explicitly override component defaults with design system values

### Typography Standards
**CRITICAL**: Always override ShadCN component typography defaults:
```jsx
// Correct - Explicit font sizing and weights
<h1 className="text-2xl font-medium leading-tight text-foreground">Title</h1>
<p className="text-sm font-normal leading-normal text-muted-foreground">Body text</p>
<Button className="text-sm font-medium leading-normal">Action</Button>

// Incorrect - Relying on component defaults
<h1>Title</h1>
<p>Body text</p>
<Button>Action</Button>
```

### Component Standards
* Keep components modular and reusable
* Use TypeScript for all component props
* Implement proper error boundaries
* Follow the established folder structure
* **Override component styling**: Explicitly set gap, typography, and spacing values

### Typography Override Requirements
* **Headings**: Always specify `text-[size]`, `font-medium`, `leading-[height]`
* **Body Text**: Always specify `text-sm`, `font-normal`, `leading-normal`
* **Buttons**: Always specify `text-sm`, `font-medium`, `leading-normal`
* **Labels**: Always specify `text-sm`, `font-medium`, `leading-normal`

### Color Usage
* Primary actions: Use `--primary` color
* Secondary actions: Use `--secondary` color
* Destructive actions: Use `--destructive` color
* Status indicators: Use chart colors (chart-1 through chart-5)

### Spacing and Layout Override Requirements
**CRITICAL**: ShadCN components may have default spacing - always override:
```jsx
// Correct - Explicit spacing
<div className="space-y-6 gap-4 p-6">
  <Card className="p-4">
    <CardHeader className="pb-2">
      <CardTitle className="text-base font-medium leading-normal text-foreground">Title</CardTitle>
    </CardHeader>
    <CardContent className="space-y-4">
      <div className="flex items-center gap-2">
        <!-- Content -->
      </div>
    </CardContent>
  </Card>
</div>

// Incorrect - Relying on component defaults
<div>
  <Card>
    <CardHeader>
      <CardTitle>Title</CardTitle>
    </CardHeader>
    <CardContent>
      <!-- Content -->
    </CardContent>
  </Card>
</div>
```

### Consistent Gap and Spacing
* Container spacing: `space-y-6` for main sections
* Card internal spacing: `space-y-4` for content areas
* Flex gap spacing: `gap-2`, `gap-4`, `gap-6` as appropriate
* Padding hierarchy: `p-2`, `p-4`, `p-6` for nested levels

## IPO Domain Guidelines

### Data Presentation
* Always display monetary values with proper currency symbols (₹ for INR)
* Use comma separators for large numbers (1,23,456.78)
* Show percentage changes with appropriate color coding (green for positive, red for negative)
* Timestamp formats: "HH:MM AM/PM" for time, "MMM DD" for dates
* Issue price formats: "₹XXX per share" for pricing displays

### Security & Compliance
* Mask sensitive data appropriately
* Implement proper audit trails for all actions
* Follow SEBI/NSE/BSE compliance standards for IPO processes
* Ensure data integrity in all regulatory filings
* Maintain proper document version control for DRHP/RHP

### IPO Terminology
* Use standard IPO terminology consistently
* Maintain proper status hierarchy (Draft → Filed → Approved → Listed)
* Follow standard risk level classifications (Low, Medium, High, Critical)
* Use proper share classification (Equity, Preference, etc.)
* Maintain consistent pricing terminology (Issue Price, Cut-off Price, etc.)

### Document Management
* Version control for all regulatory documents
* Proper approval workflows for DRHP/RHP
* Audit trails for document changes
* Secure storage for sensitive IPO data
* Compliance with SEBI disclosure requirements

## Performance Guidelines

### Component Optimization
* Implement proper memoization for expensive operations
* Use lazy loading for non-critical components
* Minimize re-renders with proper dependency arrays
* Optimize bundle size with tree shaking

### Data Management
* Implement proper caching strategies for IPO data
* Use optimistic updates where appropriate
* Handle loading and error states consistently
* Implement proper pagination for large datasets
* Cache regulatory data appropriately

## Testing Standards

### Component Testing
* Write unit tests for all business logic
* Test accessibility with screen readers
* Verify responsive behavior across devices
* Test error scenarios and edge cases
* **Test DevTools functionality**: Ensure screen numbers display correctly

### Integration Testing
* Test inter-component communication
* Verify API integrations with regulatory systems
* Test user workflows end-to-end
* Validate data consistency across IPO process stages
* **Test screen navigation**: Verify screen numbers update correctly
* Test document approval workflows
* Verify compliance with regulatory requirements

## Development Environment

### DevTools Usage
* Use `Ctrl+Shift+D` to toggle development overlay
* Screen numbers help with bug reporting and testing
* DevTools state persists across sessions
* Expandable view shows detailed component information

### Code Quality
* All components must have documentation headers
* Screen numbers must be accurate and up-to-date
* Version numbers should follow semantic versioning
* Update SCREEN_INDEX.md when adding new screens

### IPO Process Integration
* Components must integrate with the complete IPO workflow
* Maintain consistency across all 9 departments
* Ensure proper data flow from governance to listing
* Validate regulatory compliance at each stage

**Note**: Some of the base components you are using may have styling (eg. gap/typography) baked in as defaults. Make sure you explicitly set any styling information from the guidelines in the generated react to override the defaults.