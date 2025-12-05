---
name: "Daily Analytics Report"
trigger: "manual"
description: "Generate daily usage report and improvement suggestions"
---

# Daily Analytics Report Hook

Generates comprehensive daily reports from collected analytics data.

## Purpose

Provide insights into:
- Daily usage patterns
- Popular question types
- Weather correlation
- Engagement metrics
- Improvement opportunities

## Report Structure

### 1. Usage Summary

```markdown
# EIGHT Daily Report - {DATE}

## Overview
- Total Questions: {count}
- Unique Sessions: {count}
- Avg Response Time: {ms}
- Engagement Rate: {percentage}

## Question Distribution
1. Food: {count} ({percentage}%)
2. Music: {count} ({percentage}%)
3. Movies: {count} ({percentage}%)
4. Drinks: {count} ({percentage}%)
5. Places: {count} ({percentage}%)
```

### 2. Weather Analysis

```markdown
## Weather Impact

### Temperature Ranges
- Cold (< 10°C): {count} questions, {engagement}% engagement
- Mild (10-20°C): {count} questions, {engagement}% engagement
- Warm (> 20°C): {count} questions, {engagement}% engagement

### Conditions
- Rain: {count} questions, {engagement}% engagement
- Clear: {count} questions, {engagement}% engagement
- Cloudy: {count} questions, {engagement}% engagement
```

### 3. Time-of-Day Patterns

```markdown
## Usage by Time

- Morning (6am-12pm): {count} questions
- Afternoon (12pm-6pm): {count} questions
- Evening (6pm-12am): {count} questions
- Night (12am-6am): {count} questions

### Peak Hours
1. {hour}: {count} questions
2. {hour}: {count} questions
3. {hour}: {count} questions
```

### 4. Recommendations

```markdown
## Improvement Suggestions

### High Priority
- [ ] Add more {category} options for {weather_condition}
- [ ] Improve {time_period} recommendations
- [ ] Expand {location} database

### Medium Priority
- [ ] Optimize response time for {question_type}
- [ ] Add seasonal variations for {category}

### Low Priority
- [ ] Consider A/B testing for {feature}
```

## Implementation

```typescript
export const generateDailyReport = () => {
  const analytics = getAnalytics()
  const today = analytics.filter(isToday)
  
  const report = {
    date: new Date().toISOString().split('T')[0],
    summary: generateSummary(today),
    weatherAnalysis: analyzeWeather(today),
    timePatterns: analyzeTimePatterns(today),
    recommendations: generateRecommendations(today)
  }
  
  saveReport(report)
  return report
}
```

## Automation

Run daily at midnight:
```bash
# Cron job or scheduled task
0 0 * * * node scripts/generate-daily-report.js
```

## Benefits

- **Continuous Improvement**: Data-backed decisions
- **Trend Identification**: Spot patterns early
- **Resource Allocation**: Focus on high-impact areas
- **Quality Monitoring**: Track recommendation effectiveness
