# Design Guidelines: Judicial Process Verification System

## Design Approach
**Design System Approach** - This is a utility-focused administrative dashboard requiring efficiency, clarity, and data-dense displays. Drawing inspiration from modern SaaS dashboards (Vercel, Linear, Stripe Admin) combined with Material Design principles for data visualization and form handling.

**Key Principles:**
- Information clarity over visual flair
- Efficient workflows with minimal clicks
- Clear data hierarchy and status indicators
- Responsive design for desktop-primary usage

---

## Core Design Elements

### A. Typography
**Font Family:**
- Primary: Inter (Google Fonts) - excellent for data-dense interfaces
- Monospace: JetBrains Mono - for process numbers, CPFs, API keys

**Type Scale:**
- Headings: 24px (h1), 20px (h2), 16px (h3) - semibold
- Body: 14px regular, 14px medium for emphasis
- Small text (metadata/timestamps): 12px regular
- Code/data: 13px monospace

**Usage:**
- Dashboard title: h1
- Section headers: h2
- Card titles: h3
- Stats labels: small text
- Numerical values: h2 or h3 bold
- Process numbers/CPFs: monospace

### B. Layout System
**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16, 24
- Component padding: p-6 or p-8
- Card gaps: gap-4 or gap-6
- Section spacing: mb-8 or mb-12
- Form field spacing: space-y-4
- Button padding: px-4 py-2

**Grid Structure:**
- Main container: max-w-7xl mx-auto px-6
- Sidebar (if needed): w-64 fixed
- Content area: Full width minus sidebar
- Stats grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- Card grids: gap-6

### C. Component Library

**Dashboard Cards:**
- Stat cards: Rounded corners (rounded-lg), subtle shadow, white background
- Structure: Label (small text) → Large Value → Trend/Change indicator
- Hover state: Slight shadow increase
- Include icon or emoji for quick scanning

**Data Tables:**
- Sticky header with medium weight text
- Alternating row backgrounds for readability
- Compact row height (h-12) with proper vertical alignment
- Action buttons aligned right
- Sortable columns with clear indicators
- Pagination at bottom

**Status Badges:**
- processando: Blue background, white text
- aprovada: Green background, white text
- rejeitada: Red background, white text
- revisar: Yellow/Orange background, dark text
- erro: Gray background, white text
- Rounded-full, px-3 py-1, text-sm font-medium

**Action Buttons:**
- Primary (trigger actions): Solid fill, medium size
- Secondary (view/details): Outlined or ghost style
- Danger (delete/reject): Red when necessary
- Group related actions together
- Include loading states (spinner)

**Forms & Inputs:**
- Full-width fields with labels above
- Clear validation states (error borders, helper text)
- Disabled states clearly visible
- Search inputs with magnifying glass icon
- Date/time pickers styled consistently

**Navigation:**
- Top navigation bar: Full width, sticky, includes logo + main actions
- Breadcrumbs for deep navigation
- Active state clearly indicated
- Responsive: Hamburger menu on mobile

**Logs/Activity Feed:**
- Timeline style with timestamps
- Colored dots for event types
- Compact layout with expandable details
- Auto-refresh indicator

**Modals/Dialogs:**
- Centered overlay with backdrop
- Clear header with close button
- Action buttons at bottom (Cancel left, Confirm right)
- max-w-2xl for content width

**Empty States:**
- Centered icon/illustration
- Clear message
- Actionable CTA button
- Use for "No processes found", "No data yet"

### D. Animations
**Minimal, functional animations only:**
- Page transitions: None (instant navigation)
- Loading states: Simple spinner or skeleton screens
- Hover effects: Subtle shadow/border changes (150ms transition)
- Success feedback: Brief checkmark animation or toast notification
- Avoid: Slide-ins, fade-ins, elaborate transitions

---

## Dashboard-Specific Layout

**Main Dashboard Structure:**
1. **Top Bar:** Logo, system name, admin actions (manual update, settings), user/logout
2. **Stats Overview:** 4-column grid showing key metrics (Total Processes, Active Checks, Errors, Storage Used)
3. **Recent Activity:** Table showing latest verifications with status
4. **Quick Actions:** Buttons for common tasks (Force Update, View Logs, Test Connections)
5. **Storage Monitor:** Visual bar chart showing Supabase usage across 3 instances
6. **System Status:** API health, last sync time, cron job status

**Detailed Pages:**
- **Process Details:** Full-width table with filters (tribunal, type, date range)
- **Candidate Verification:** Search by CPF/name, results table, detail modal
- **Settings:** Form-based configuration, test connection buttons
- **Logs:** Terminal-style scrolling log with filters

---

## Technical Specifications

**Breakpoints:**
- Mobile: Base (< 640px)
- Tablet: md (768px+)
- Desktop: lg (1024px+)
- Wide: xl (1280px+)

**Accessibility:**
- High contrast ratios for all text
- Focus states on all interactive elements
- Screen reader labels for icons
- Keyboard navigation support

**Responsive Behavior:**
- Stack stat cards vertically on mobile
- Collapse sidebar to hamburger menu
- Tables scroll horizontally on mobile
- Reduce padding on smaller screens

This system prioritizes **clarity, efficiency, and data density** appropriate for an administrative dashboard used by technical users managing a critical verification system.