# Design Guidelines: Coffee Shop Application

## Design Approach

**Hybrid Reference-Based Approach**: Drawing inspiration from modern e-commerce platforms (Shopify, Uber Eats) for customer experience and productivity tools (Linear, Notion) for admin interface. This dual-personality design ensures an inviting shopping experience while maintaining efficient management tools.

## Core Design Principles

1. **Warmth & Approachability**: Customer-facing interface should feel inviting and appetizing
2. **Clear Role Separation**: Distinct visual language for customer vs admin experiences
3. **Product-First Philosophy**: Menu items are heroes, prominently displayed with quality imagery
4. **Efficiency in Management**: Admin tools prioritize speed and clarity over decoration

## Typography System

**Font Families** (Google Fonts):
- Primary: 'Inter' - Clean, modern sans-serif for UI elements, body text
- Display: 'Playfair Display' or 'Merriweather' - Elegant serif for headings, hero text (adds warmth and sophistication)

**Typography Hierarchy**:
- Hero Headlines: Display font, text-5xl to text-7xl, font-bold
- Section Headers: Display font, text-3xl to text-4xl, font-semibold
- Product Titles: Primary font, text-xl to text-2xl, font-semibold
- Body Text: Primary font, text-base, font-normal, line-height relaxed
- Captions/Meta: Primary font, text-sm, font-medium
- Admin Labels: Primary font, text-sm, font-semibold, uppercase tracking-wide

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Micro spacing: 2, 4 (internal component padding, gaps)
- Standard spacing: 6, 8, 12 (card padding, section margins)
- Macro spacing: 16, 20, 24 (section padding, major layout gaps)

**Grid System**:
- Customer Menu: 3-column grid on desktop (lg:grid-cols-3), 2-column tablet (md:grid-cols-2), single column mobile
- Product Cards: Equal height with aspect-ratio-square images
- Admin Dashboard: Sidebar + main content layout (sidebar: w-64, main: flex-1)
- Admin Tables: Full-width responsive tables with sticky headers

**Container Widths**:
- Customer pages: max-w-7xl mx-auto px-4
- Admin content: max-w-full with internal padding
- Forms: max-w-md for focused input collection

## Customer-Facing Interface

### Landing/Home Page Structure

**Hero Section** (70vh minimum):
- Large hero image: High-quality coffee shop ambiance photo (warm interior, coffee being poured, or signature drink)
- Centered overlay content with blur backdrop (backdrop-blur-md bg-white/10)
- Hero headline with display font, subheadline, primary CTA button
- Trust indicators: "Fresh Daily • Locally Sourced • Family Owned" below CTA

**Featured Products Section**:
- Horizontal scrolling carousel of 3-4 signature items
- Oversized product cards with prominent images
- "Best Sellers" or "Today's Specials" heading

**Full Menu Preview**:
- 3-column grid showing 6-9 items
- CTA to "View Full Menu"

**About/Values Section**:
- 2-column layout: Image + text
- Story snippet, commitment to quality

**Footer**:
- Newsletter signup form
- Quick links: Menu, Account, Contact
- Hours of operation, location, social links

### Menu Page

**Header Bar** (sticky):
- Logo, navigation, cart icon with item count badge, user menu dropdown

**Category Filter Bar**:
- Horizontal scrolling pills: All, Coffee, Pastries, Sandwiches, etc.
- Active state with distinct styling

**Product Grid**:
- 3-column layout (lg:grid-cols-3 md:grid-cols-2)
- Product cards with:
  - Square image (aspect-ratio-square, object-cover)
  - Product name (text-xl font-semibold)
  - Description (text-sm, line-clamp-2)
  - Price (text-lg font-bold)
  - "Add to Cart" button (w-full)
- Hover: Subtle lift effect (hover:shadow-lg transition)

### Shopping Cart (Modal/Sidebar)

- Slide-in panel from right (w-96)
- Item list with thumbnail, name, quantity controls, subtotal
- Order summary: Subtotal, tax, total
- Prominent "Checkout" button at bottom
- Empty state with illustration and CTA to browse menu

### Order Management

**My Orders Page**:
- List view with order cards
- Each card: Order #, date, status badge, item count, total
- Expandable to show item details
- Status color coding: Pending (yellow), Preparing (blue), Ready (green), Completed (gray)

## Admin Interface

### Admin Dashboard Layout

**Sidebar Navigation** (w-64, fixed):
- Logo at top
- Navigation items with icons: Dashboard, Products, Orders, Users (if needed)
- Active state highlighting
- Logout at bottom

**Main Content Area**:
- Page header: Title, breadcrumbs, action buttons
- Content cards with clean borders and generous padding

### Products Management

**Products List View**:
- Data table with columns: Image (thumbnail), Name, Category, Price, Stock, Actions
- Action buttons: Edit (icon), Delete (icon)
- "Add New Product" button (prominent, top-right)
- Search and filter controls above table

**Product Form (Add/Edit)**:
- Single column layout, max-w-2xl
- Large image upload area with preview
- Input fields with clear labels above
- Category dropdown
- Price and stock number inputs
- Textarea for description
- Save/Cancel buttons at bottom

### Orders Management

**Orders Dashboard**:
- Stats cards at top: Total Orders Today, Pending, Revenue
- Orders table: Order #, Customer, Items, Total, Status, Date, Actions
- Status dropdown for quick updates
- Expandable rows to view order details
- Real-time updates visual indicator

## Component Library

### Navigation
- Top navbar: Transparent over hero, solid on scroll, includes logo, menu links, cart, user dropdown
- Admin sidebar: Fixed, icon + label navigation items

### Buttons
- Primary: Full radius (rounded-lg), medium padding (px-6 py-3), font-semibold
- Secondary: Outlined variant with same sizing
- Icon buttons: Square (w-10 h-10), centered icon
- CTA on images: Backdrop blur (backdrop-blur-md), semi-transparent background

### Cards
- Product cards: Rounded corners (rounded-xl), subtle shadow, hover elevation
- Admin cards: Clean borders (border), no shadow, rectangular (rounded-lg)
- Padding: p-6 for content area

### Forms
- Input fields: Border (border-2), rounded (rounded-lg), padding (px-4 py-3)
- Labels: Above inputs, font-semibold, text-sm, mb-2
- Focus states: Ring accent
- Validation: Error text below fields (text-sm)

### Modals/Overlays
- Cart sidebar: Fixed right, slide animation
- Confirmation dialogs: Centered, max-w-md, backdrop overlay
- Admin forms: Full page or modal based on complexity

### Badges
- Order status: Rounded-full, px-3 py-1, text-xs font-semibold, uppercase
- Cart item count: Circular, absolute positioned

### Data Display
- Tables: Striped rows, hover highlighting, sticky header
- Stats cards: Large number, label below, icon accent

## Images

**Hero Image**: Coffee shop interior or coffee preparation scene - warm, inviting, high-quality photography (1920x1080 minimum). Placed as full-width background with overlay gradient.

**Product Images**: Square format (1:1 aspect ratio), minimum 600x600px. Show products from appetizing angle with clean background. Professional food photography style.

**About Section Image**: Candid coffee shop scene or team photo (800x600px), placed in 2-column layout alongside text.

**Admin Product Thumbnails**: Smaller versions of product images (100x100px) for table display.

**Empty States**: Simple, friendly illustrations for empty cart, no orders states.

## Accessibility & Quality Standards

- Maintain WCAG AA contrast ratios throughout
- All interactive elements have clear focus states with ring utilities
- Form inputs have associated labels
- Images have descriptive alt text
- Keyboard navigation fully supported
- Admin tables are responsive with horizontal scroll on mobile
- Loading states for async operations
- Error states with clear messaging