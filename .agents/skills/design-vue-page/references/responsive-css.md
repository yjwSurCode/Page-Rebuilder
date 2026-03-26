# Responsive CSS & Overflow Safety Patterns

## Container Pattern

```css
.page-container {
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 0 16px;
  box-sizing: border-box;
}
```

## Flex Layout (prevent overflow)

```css
.flex-row {
  display: flex;
  gap: 16px;
  flex-wrap: wrap; /* allow wrapping on small screens */
}

.flex-child {
  flex: 1 1 200px; /* grow, shrink, min-width */
  min-width: 0;    /* critical: prevents flex children from overflowing */
}
```

## Grid Layout

```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
}
```

## Text Overflow — Single Line

```css
.text-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0; /* required inside flex */
}
```

## Text Overflow — Multi Line Clamp

```css
.text-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.text-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
```

## Long Word / URL Break

```css
.break-word {
  word-break: break-word;
  overflow-wrap: anywhere;
}
```

## Safe Height Patterns

```css
/* Avoid fixed height on text containers */
/* BAD: */
.card { height: 100px; } /* text will overflow */

/* GOOD: */
.card { min-height: 100px; padding: 16px; }

/* Full screen layout */
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.page-content {
  flex: 1; /* fills remaining space */
}
```

## Scroll Containers

```css
/* Horizontal scroll (e.g., tab bar, nav) */
.scroll-x {
  overflow-x: auto;
  overflow-y: hidden;
  white-space: nowrap;
  -webkit-overflow-scrolling: touch;
}

/* Vertical scroll panel */
.scroll-y {
  overflow-y: auto;
  max-height: 400px;
}
```

## Responsive Breakpoints

```css
/* Mobile first */
.component { padding: 12px; }

@media (min-width: 768px) {
  .component { padding: 24px; }
}

@media (min-width: 1200px) {
  .component { padding: 32px; }
}
```

## CSS Custom Properties Template

```css
:root {
  --color-primary: #3b82f6;
  --color-primary-hover: #2563eb;
  --color-text: #1f2937;
  --color-text-secondary: #6b7280;
  --color-border: #e5e7eb;
  --color-bg: #ffffff;
  --color-bg-secondary: #f9fafb;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.08);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.12);
  --shadow-lg: 0 8px 24px rgba(0,0,0,0.16);
}
```