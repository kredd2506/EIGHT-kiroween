/**
 * Brave MCP Diagnostic Tool
 * 
 * Helps troubleshoot Brave Search API connection issues
 */

export const diagnoseBraveAPI = () => {
  const apiKey = import.meta.env.VITE_BRAVE_API_KEY
  
  console.log('🔍 Brave API Diagnostic\n')
  console.log('=' .repeat(50))
  
  // Check 1: API Key exists
  if (!apiKey) {
    console.log('❌ No API key found in environment')
    console.log('   Add VITE_BRAVE_API_KEY to your .env file')
    return false
  }
  console.log('✅ API key found in environment')
  
  // Check 2: API Key format
  console.log(`   Length: ${apiKey.length} characters`)
  
  if (apiKey.length < 20) {
    console.log('⚠️  API key seems too short')
    console.log('   Brave API keys are typically longer')
  }
  
  // Check 3: Key structure
  if (!apiKey.startsWith('BSA')) {
    console.log('⚠️  API key format may be incorrect')
    console.log('   Brave API keys typically start with "BSA"')
  } else {
    console.log('✅ API key format looks correct')
  }
  
  console.log('\n📋 Troubleshooting Steps:\n')
  console.log('1. Visit https://brave.com/search/api/')
  console.log('2. Sign in to your account')
  console.log('3. Check your subscription status')
  console.log('4. Verify your API key is active')
  console.log('5. Copy the full API key (should be ~40+ characters)')
  console.log('6. Update .env file with the correct key')
  console.log('7. Restart the development server')
  
  console.log('\n💡 Common Issues:\n')
  console.log('• Email not verified - Check your inbox')
  console.log('• Subscription not activated - Activate free tier')
  console.log('• Wrong key copied - Copy the full key')
  console.log('• Rate limit exceeded - Wait and try again')
  
  console.log('\n🔄 Alternative: Use Fetch MCP Instead\n')
  console.log('The Fetch MCP server is already enabled and works')
  console.log('without an API key. It can fetch data from any URL.')
  
  return true
}

// Auto-run diagnostic in development
if (import.meta.env.DEV) {
  console.log('\n🎱 EIGHT - Brave MCP Diagnostic')
  diagnoseBraveAPI()
}
