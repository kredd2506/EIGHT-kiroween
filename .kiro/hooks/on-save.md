---
name: "Auto-update Exports"
trigger: "on-save"
filePattern: "src/components/**/*.tsx"
description: "Automatically update component index exports when saving component files"
---

# On-save Hook

This hook runs when saving component files to maintain clean import structure.

## Actions

1. **Update Index Files**: Automatically update index.ts files with new component exports
2. **Format Imports**: Ensure consistent import/export formatting
3. **Type Check**: Quick type check for the saved file

## Implementation

When a component file is saved, automatically update the corresponding index.ts file to export the component, making imports cleaner throughout the application.

```typescript
// Auto-generated exports
export { EightBall } from './EightBall'
export { TarotCard } from './TarotCard'
export { CardSpread } from './CardSpread'
// ... etc
```