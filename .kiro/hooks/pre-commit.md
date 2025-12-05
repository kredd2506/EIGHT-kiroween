---
name: "Pre-commit Type Check"
trigger: "pre-commit"
description: "Run TypeScript type checking and ensure no API keys are exposed before committing"
---

# Pre-commit Hook

This hook runs before each commit to ensure code quality and security.

## Actions

1. **TypeScript Type Check**: Verify all TypeScript files compile without errors
2. **API Key Security**: Ensure no API keys are accidentally committed
3. **Build Test**: Verify the project builds successfully

## Implementation

```bash
# Type check
npx tsc --noEmit

# Check for exposed API keys
if grep -r "sk-" src/ --include="*.ts" --include="*.tsx" --include="*.js" --include="*.jsx"; then
  echo "❌ Potential API keys found in source code!"
  exit 1
fi

# Build test
npm run build

echo "✅ Pre-commit checks passed!"
```