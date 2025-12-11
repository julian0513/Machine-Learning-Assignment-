# Machine Learning Product Analysis Dashboard - Design Guidelines

## Design Approach

**Selected Framework**: Material Design 3
**Rationale**: Data-heavy analytical dashboard requiring clear hierarchy, excellent data visualization support, and professional appearance suitable for both technical presentation and non-technical user comprehension.

**Core Principles**:
- Data clarity over decoration
- Information hierarchy through typography and spacing
- Professional, academic aesthetic
- Accessibility for non-technical stakeholders

---

## Typography System

**Font Family**: 
- Primary: 'Inter' or 'Roboto' (Google Fonts)
- Monospace: 'Roboto Mono' for numerical data

**Hierarchy**:
- Page Title: text-4xl font-bold (Dashboard header)
- Section Headers: text-2xl font-semibold (Data Overview, Clustering, Regression)
- Subsection Headers: text-xl font-medium (Elbow Method, Model Comparison)
- Card Titles: text-lg font-semibold
- Body Text: text-base font-normal
- Data/Metrics: text-sm font-medium
- Captions/Labels: text-xs font-normal

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **4, 6, 8, 12** for consistency
- Component padding: p-6 or p-8
- Section margins: my-8 or my-12
- Card gaps: gap-6
- Inner element spacing: space-y-4

**Grid Structure**:
- Main container: max-w-7xl mx-auto px-4
- Dashboard sections: Stack vertically with clear separation
- Statistics cards: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6
- Charts: Full-width within section containers

---

## Component Library

### Navigation/Header
- Fixed top bar with application title and navigation links
- Breadcrumb navigation: Home > Data Overview > Clustering > Regression
- Clean, minimal design with subtle shadow/border

### Dashboard Cards
- Elevated cards with rounded corners (rounded-lg)
- Consistent padding (p-6)
- Subtle shadow for depth
- Clear titles with optional action buttons (download, expand)

### Data Tables
**Preprocessing Summary Table**:
- Striped rows for readability
- Column headers with font-semibold
- Centered numerical data, left-aligned text
- Responsive: scroll horizontally on mobile

**Cluster Statistics Table**:
- Headers: Cluster Name, Products, Avg Price, Avg Units Sold, Avg Profit, Avg Promotion
- Highlight metrics with distinct typography weight
- Include total row at bottom

**Model Comparison Table**:
- Two-column layout: Model Name | MSE | MAE | Performance
- Visual indicator for best model (badge or icon)

### Chart Containers
- Full-width within parent card
- Minimum height: min-h-96 for visibility
- Title above chart (text-lg font-semibold mb-4)
- Legend below or to side based on chart type
- Responsive canvas sizing

**Required Charts**:
1. Elbow Curve: Line chart, x-axis (k values 2-8), y-axis (WCSS)
2. Cluster Scatter Plot: 2D scatter with different point styles per cluster, marked centroids
3. Actual vs Predicted: Scatter plot with diagonal reference line
4. Optional: Residual plot for bonus points

### Statistics Display Cards
**Metric Cards** (for overview section):
- Large number display (text-3xl font-bold)
- Label below (text-sm text-opacity-70)
- Icon or visual indicator
- Grid layout: 4 cards per row on desktop

**Cluster Cards**:
- Cluster name as header
- Bullet list of characteristics
- Business insight in distinct callout box
- Expand/collapse functionality for detailed stats

### Forms & Controls
**Model Selection**:
- Radio buttons or toggle for selecting regression model
- Dropdown for polynomial degree selection
- Clear labels and helper text

**Data Preprocessing Controls** (optional bonus):
- Checkboxes for preprocessing options
- Sliders for threshold values (outlier detection)
- Apply/Reset buttons

---

## Section Layouts

### 1. Data Overview Section
- Hero metrics: 4-column grid showing Total Products, Categories, Avg Profit, Data Quality Score
- Preprocessing summary table below
- Missing values visualization: simple bar chart showing % missing per feature
- Compact, scannable layout

### 2. Clustering Results Section
- Side-by-side layout (desktop): Elbow curve (left 50%) + Optimal K explanation (right 50%)
- Full-width cluster scatter plot below
- Cluster statistics table
- Cluster insight cards in 2-3 column grid

### 3. Regression Results Section  
- Model comparison table at top
- Full-width Actual vs Predicted scatter plot
- Performance metrics cards in row below chart
- Best model callout with interpretation text

---

## Interactions & Animations

**Minimal Approach** - Focus on data, not distraction:
- Card hover: Subtle elevation increase (shadow transition)
- Button hover: Standard Material ripple effect
- Table row hover: Background opacity change
- Chart tooltips: Data point details on hover
- NO slide-ins, fade-ins, or page transitions

---

## Responsive Behavior

**Breakpoints**:
- Mobile (base): Single column, stacked sections
- Tablet (md:): 2-column grids where appropriate
- Desktop (lg:): Full multi-column layouts

**Chart Responsiveness**:
- Maintain aspect ratio across devices
- Reduce font sizes proportionally
- Stack legend below on mobile

**Table Responsiveness**:
- Horizontal scroll on mobile with sticky first column
- Consider card view for cluster statistics on small screens

---

## Accessibility

- All charts include descriptive alt text or aria-labels
- Tables use proper semantic HTML (thead, tbody, th scope)
- Sufficient contrast for all text
- Focus indicators on interactive elements
- Keyboard navigation support

---

## Special Considerations

**Academic Context**: Include subtle references to data sources and methodology
**Non-Technical Users**: Provide clear explanations alongside technical metrics
**Print-Friendly**: Ensure sections can be printed cleanly for report generation