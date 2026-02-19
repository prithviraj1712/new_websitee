# M2M Ferries Design System

A comprehensive guide to the visual design, components, and patterns used throughout the M2M Ferries website.

## Color Palette

### Primary Colors
- **Primary Blue**: `#003d7a` - Main brand color, used for CTA buttons and key elements
- **Light Blue**: `#1e40af` - Secondary blue for hover states and gradients
- **Sky Blue**: `#3b82f6` - Accent blue for highlights and interactive elements

### Neutral Colors
- **White**: `#ffffff` - Background, cards
- **Light Gray**: `#f9fafb` (gray-50) - Subtle backgrounds
- **Medium Gray**: `#e5e7eb` (gray-200) - Borders, dividers
- **Dark Gray**: `#374151` (gray-700) - Body text
- **Almost Black**: `#111827` (gray-900) - Headings, dark text

### Status Colors
- **Success**: `#10b981` (green-500) - Success messages
- **Error**: `#ef4444` (red-500) - Error messages
- **Warning**: `#f59e0b` (amber-500) - Warning messages

## Typography

### Fonts
- **Sans Serif**: Geist (body and UI text)
- **Monospace**: Geist Mono (code blocks, technical content)

### Font Sizes
- **Display**: 44px (2.75rem) - Page titles
- **Heading 1**: 36px (2.25rem) - Section titles
- **Heading 2**: 30px (1.875rem) - Subsection titles
- **Heading 3**: 24px (1.5rem) - Card titles
- **Body**: 16px (1rem) - Main text
- **Small**: 14px (0.875rem) - Helper text, captions
- **Tiny**: 12px (0.75rem) - Microtext

### Font Weights
- **Light**: 300 - Not commonly used
- **Normal**: 400 - Body text
- **Medium**: 500 - Emphasized text, buttons
- **Semibold**: 600 - Headings, labels
- **Bold**: 700 - Strong emphasis

### Line Heights
- **Tight**: 1.2 - Headings
- **Normal**: 1.4 - Body text
- **Relaxed**: 1.6 - Long form content
- **Spacious**: 1.8+ - Accessibility

## Spacing System

Using Tailwind's spacing scale (4px base unit):

- **xs**: 4px
- **sm**: 8px
- **md**: 16px
- **lg**: 24px
- **xl**: 32px
- **2xl**: 48px
- **3xl**: 64px
- **4xl**: 80px

### Common Spacing Patterns
- **Component padding**: 16px (p-4)
- **Section padding**: 48px top/bottom (py-12)
- **Container padding**: 16px sides, 24px on larger screens
- **Gap between items**: 16px (gap-4) or 24px (gap-6)

## Components

### Buttons

#### Primary Button
- Background: Blue (`bg-blue-600`)
- Text: White
- Padding: 12px 24px
- Border Radius: 6px
- Hover: `bg-blue-700`
- Focus: Ring around button

```tsx
<button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
  Button Text
</button>
```

#### Secondary Button
- Background: White
- Border: 2px blue
- Text: Blue
- Padding: 12px 24px
- Hover: Light blue background

```tsx
<button className="px-6 py-3 bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50">
  Secondary Button
</button>
```

#### Button States
- **Normal**: Full opacity, default cursor
- **Hover**: Darker shade, pointer cursor
- **Active**: Even darker shade
- **Disabled**: 50% opacity, not-allowed cursor
- **Focus**: 2px ring around button

### Cards

#### Basic Card
- Background: White
- Border: 1px gray-200
- Border Radius: 8px
- Padding: 24px
- Shadow: Light (hover: medium)
- Transition: All 200ms

```tsx
<div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
  Card content
</div>
```

### Forms

#### Input Fields
- Background: White
- Border: 1px gray-300
- Border Radius: 6px
- Padding: 10px 12px
- Font Size: 16px
- Focus: Ring-2 blue-500

```tsx
<input className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500" />
```

#### Labels
- Font Size: 14px
- Font Weight: 500
- Color: Gray-700
- Margin Bottom: 8px

```tsx
<label className="block text-sm font-medium text-gray-700 mb-2">
  Label Text
</label>
```

### Navigation

#### Navbar
- Background: White
- Height: 64px (h-16)
- Border Bottom: 1px gray-200
- Position: Sticky
- Z-index: 50

#### Active Links
- Background: Light blue (`bg-blue-100`)
- Text: Blue (`text-blue-700`)
- Font Weight: Medium

#### Inactive Links
- Text: Gray-600
- Hover: Blue text, light background
- Transition: 200ms

### Cards with Icons

#### Feature Card
- Image: 192px height
- Content: Padding 24px
- Title: 18px, semibold
- Description: 14px, gray
- Hover: Increased shadow

### Modals/Overlays

#### Modal Backdrop
- Background: `rgba(0, 0, 0, 0.5)`
- Position: Fixed, full screen
- Z-index: 40

#### Modal Container
- Background: White
- Border Radius: 8px
- Shadow: Large
- Max Width: Based on content
- Animation: Fade in/scale

## Responsive Design

### Breakpoints
- **Mobile**: 0px - 639px (xs, sm)
- **Tablet**: 640px - 1023px (md, lg)
- **Desktop**: 1024px+ (xl, 2xl)

### Mobile-First Approach
1. Design for mobile first (no prefix)
2. Add tablet styles (md:)
3. Add desktop styles (lg:)

### Common Responsive Patterns

#### Text Sizing
```tsx
<h1 className="text-2xl md:text-3xl lg:text-4xl">
  Responsive Heading
</h1>
```

#### Grid Layout
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {items.map(item => <Card>{item}</Card>)}
</div>
```

#### Padding
```tsx
<div className="px-4 md:px-6 lg:px-8 py-8 md:py-12 lg:py-16">
  Content
</div>
```

## Accessibility

### Color Contrast
- Text on background: Minimum 4.5:1 ratio
- Large text (18px+): Minimum 3:1 ratio
- UI components: Minimum 3:1 ratio

### Focus States
- Visible focus indicator on all interactive elements
- Minimum 2px focus ring
- Color: Blue (`focus:ring-blue-500`)

### Interactive Elements
- Minimum 44x44px touch target
- Proper ARIA labels
- Semantic HTML structure

## Icons

### Icon System
- **Library**: Lucide React
- **Size**: 16px (sm), 20px (md), 24px (lg)
- **Color**: Inherits text color
- **Stroke Width**: 2px

### Icon Usage
```tsx
<CheckCircle className="h-6 w-6 text-blue-600" />
<Menu className="h-5 w-5 text-gray-700" />
```

## Animations

### Transitions
- **Default**: 200ms ease
- **Slow**: 300ms ease
- **Fast**: 150ms ease

### Common Animations
- Button hover: Darker color (200ms)
- Menu open: Fade in (200ms)
- Page load: Fade in (300ms)
- Hover states: Scale/shadow (200ms)

### Disabled Animations
For reduced motion preference:
```tsx
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Shadows

### Shadow Scale
- **sm**: Small text shadow
- **md**: Card hover shadow
- **lg**: Modal/dropdown shadow
- **xl**: Emphasized content shadow

### Shadow Colors
- Shadow color: `rgba(0, 0, 0, 0.1)`
- Used on: Cards, modals, dropdowns

## Borders

### Border Radius
- **xs**: 2px - Subtle
- **sm**: 4px - Small components
- **md**: 6px - Input fields
- **lg**: 8px - Cards
- **xl**: 12px - Large elements
- **full**: 9999px - Pills/circles

### Border Styles
- **Default**: Solid 1px gray-200
- **Focus**: Solid 2px blue-500
- **Error**: Solid 2px red-500
- **Success**: Solid 2px green-500

## Usage Examples

### Page Header
```tsx
<section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h1 className="text-4xl font-bold">Page Title</h1>
  </div>
</section>
```

### Content Section
```tsx
<section className="py-12 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2 className="text-3xl font-bold mb-8">Section Title</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Content */}
    </div>
  </div>
</section>
```

### Feature Card
```tsx
<div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
  <div className="h-48 bg-gradient-to-br from-blue-50 to-blue-100" />
  <div className="p-6">
    <h3 className="text-lg font-semibold mb-2">Title</h3>
    <p className="text-gray-600 text-sm">Description</p>
  </div>
</div>
```

## Best Practices

### Do's
- Use semantic color meaning (blue for primary, red for errors)
- Maintain consistent spacing between elements
- Use typography hierarchy for readability
- Provide visual feedback on interactive elements
- Test color contrast for accessibility
- Use mobile-first responsive approach

### Don'ts
- Don't mix multiple font families
- Don't use high color saturation excessively
- Don't create tiny touch targets
- Don't animate everything
- Don't use color alone for information
- Don't forget alt text on images

## Customization

To customize the design system:

1. **Colors**: Update in `tailwind.config.ts` and `app/globals.css`
2. **Fonts**: Update in `app/layout.tsx` and `tailwind.config.ts`
3. **Spacing**: Modify Tailwind's spacing scale
4. **Components**: Update in individual component files

## References

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev/)
- [Web Accessibility Guidelines](https://www.w3.org/WAI/)
- [Material Design System](https://material.io/design/)
