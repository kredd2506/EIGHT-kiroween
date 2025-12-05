# EIGHT Code Style Guide

## TypeScript Standards
- Use strict TypeScript configuration
- Prefer interfaces over types for object shapes
- Use enums for card types and app states
- Always type component props and hook returns

## React Patterns
- Functional components with hooks only
- Custom hooks for all external API interactions
- Use React.memo for performance-critical components
- Prefer composition over inheritance

## File Organization
- One component per file
- Co-locate styles with components
- Group related utilities in single files
- Use barrel exports (index.ts) for clean imports

## Naming Conventions
- Components: PascalCase (EightBall.tsx)
- Hooks: camelCase with 'use' prefix (useWeather.ts)
- Constants: UPPER_SNAKE_CASE
- Files: kebab-case for utilities, PascalCase for components

## CSS/Styling
- Use Tailwind utility classes primarily
- Custom CSS only for complex animations
- Mobile-first responsive design
- Consistent spacing using Tailwind scale

## Error Handling
- Always handle API failures gracefully
- Provide fallback UI states
- Log errors for debugging but don't expose to users
- Use error boundaries for component crashes

## Performance
- Lazy load card images
- Debounce user inputs
- Memoize expensive calculations
- Use React.Suspense for async components