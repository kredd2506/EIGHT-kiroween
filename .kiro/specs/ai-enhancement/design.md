# AI Enhancement - Design Document

## Overview

This design outlines the integration of advanced Kiro features (MCP, Agent Hooks, Spec-driven development, and Steering) to create an intelligent, self-improving oracle system.

## Architecture

### MCP Integration Layer

```
┌─────────────────────────────────────────────────────────┐
│                    MCP Server Layer                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │ Claude MCP   │  │ Search MCP   │  │ Analytics    │ │
│  │ (AI Model)   │  │ (Web Search) │  │ MCP          │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────┐
│                  Oracle Service Layer                   │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Enhanced AI Oracle                              │  │
│  │  - Context-aware prompts                         │  │
│  │  - Personality consistency (steering)            │  │
│  │  - Multi-model orchestration                     │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────┐
│                   Agent Hooks Layer                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │ Pre-commit   │  │ Post-response│  │ Analytics    │ │
│  │ Quality      │  │ Logging      │  │ Generation   │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
```

## Components and Interfaces

### 1. MCP Configuration

**File**: `.kiro/settings/mcp.json`

```json
{
  "mcpServers": {
    "claude-oracle": {
      "command": "npx",
      "args": ["-y", "@anthropic-ai/claude-mcp-server"],
      "env": {
        "ANTHROPIC_API_KEY": "${VITE_CLAUDE_API_KEY}"
      },
      "disabled": false,
      "autoApprove": ["generate_oracle_response", "analyze_context"],
      "disabledTools": []
    },
    "web-search": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-brave-search"],
      "env": {
        "BRAVE_API_KEY": "${VITE_BRAVE_API_KEY}"
      },
      "disabled": false,
      "autoApprove": ["search"],
      "disabledTools": []
    }
  }
}
```

### 2. Enhanced Oracle Service

**File**: `src/services/aiOracle.ts`

```typescript
interface AIOracleRequest extends OracleRequest {
  conversationHistory?: Message[]
  userPreferences?: UserPreferences
}

interface AIEnhancedResponse extends OracleResponse {
  reasoning?: string
  confidence: number
  alternatives?: CardResponse[]
}

class AIOracle {
  async generateResponse(request: AIOracleRequest): Promise<AIEnhancedResponse>
  async explainReasoning(response: OracleResponse): Promise<string>
  async suggestAlternatives(request: OracleRequest): Promise<CardResponse[]>
}
```

### 3. Agent Hooks System

**Pre-commit Hook**: `.kiro/hooks/pre-commit.md`
- TypeScript type checking
- API key detection
- Code formatting verification
- Test execution

**Post-response Hook**: `.kiro/hooks/post-oracle-response.md`
- Log question and response
- Track user actions
- Analyze patterns
- Update recommendations database

**Analytics Hook**: `.kiro/hooks/daily-analytics.md`
- Generate usage reports
- Identify trends
- Suggest improvements
- Update steering docs

### 4. Steering Document Strategy

**oracle-personality.md** (Already exists)
- Voice characteristics
- Response patterns
- Weather metaphors
- Action verbs

**ai-prompting.md** (New)
- System prompts for AI
- Context formatting
- Response structure
- Quality criteria

**recommendation-patterns.md** (New)
- Successful recommendation patterns
- User feedback integration
- Seasonal adjustments
- Location-specific customizations

## Data Models

### Enhanced Oracle Request

```typescript
interface EnhancedOracleRequest {
  // Base request
  question: string
  weather: WeatherData
  location: GeolocationData
  timestamp: string
  
  // AI enhancements
  conversationHistory: Message[]
  userPreferences: {
    cuisinePreferences?: string[]
    musicGenres?: string[]
    movieGenres?: string[]
    activityLevel?: 'low' | 'medium' | 'high'
  }
  
  // Context
  previousResponses: OracleResponse[]
  userFeedback: {
    responseId: string
    rating: number
    actionTaken: boolean
  }[]
}
```

### Analytics Data Model

```typescript
interface OracleAnalytics {
  sessionId: string
  timestamp: string
  question: string
  questionType: 'food' | 'music' | 'movie' | 'drink' | 'place' | 'vague'
  weather: WeatherSnapshot
  response: OracleResponse
  userAction: {
    clickedLink: boolean
    timeToAction: number
    feedback?: 'positive' | 'negative'
  }
}
```

## Error Handling

### MCP Connection Failures

1. **Primary**: Attempt MCP connection
2. **Fallback 1**: Use cached AI responses
3. **Fallback 2**: Use deterministic algorithm
4. **Logging**: Record failure for analysis

### Agent Hook Failures

1. **Non-blocking**: Hooks should never block main flow
2. **Retry Logic**: Attempt 3 times with exponential backoff
3. **Graceful Degradation**: Continue without hook if it fails
4. **Alert System**: Notify developer of persistent failures

## Testing Strategy

### MCP Integration Tests

```typescript
describe('MCP Oracle Integration', () => {
  test('should connect to Claude MCP server')
  test('should generate contextual responses')
  test('should fall back to deterministic on failure')
  test('should maintain oracle personality')
  test('should include weather context in prompts')
})
```

### Agent Hook Tests

```typescript
describe('Agent Hooks', () => {
  test('pre-commit hook should catch API keys')
  test('post-response hook should log analytics')
  test('hooks should not block main execution')
  test('hooks should retry on failure')
})
```

### Steering Document Tests

```typescript
describe('Steering Consistency', () => {
  test('responses should match oracle personality')
  test('code should follow style guide')
  test('architecture should match project context')
})
```

## Performance Considerations

### MCP Optimization

- **Connection Pooling**: Reuse MCP connections
- **Caching**: Cache frequent AI responses
- **Parallel Requests**: Use Promise.all for multiple MCP calls
- **Timeout Handling**: 5-second timeout for AI responses

### Hook Optimization

- **Async Execution**: Run hooks asynchronously
- **Batching**: Batch analytics logs
- **Debouncing**: Debounce frequent hooks
- **Priority Queue**: Execute critical hooks first

## Security Considerations

### API Key Management

- Store in environment variables
- Never commit to repository
- Use MCP env variable injection
- Rotate keys regularly

### Data Privacy

- Anonymize user data in analytics
- No PII in logs
- Secure MCP connections
- GDPR compliance for EU users

## Deployment Strategy

### MCP Server Deployment

1. Install MCP servers via npm
2. Configure in `.kiro/settings/mcp.json`
3. Test connections locally
4. Deploy with environment variables
5. Monitor MCP server health

### Hook Deployment

1. Create hook markdown files in `.kiro/hooks/`
2. Test hooks in development
3. Enable hooks in production
4. Monitor hook execution
5. Iterate based on metrics
