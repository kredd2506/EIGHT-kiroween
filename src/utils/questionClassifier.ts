import { CARDS } from '@/constants/cards'
import { CardType } from '@/types/cards'

export const classifyQuestion = (question: string): 'specific' | 'vague' => {
  const lowerQuestion = question.toLowerCase()
  
  // Check if question contains specific keywords from any card
  const hasSpecificKeywords = Object.values(CARDS).some(card =>
    card.keywords.some(keyword => lowerQuestion.includes(keyword))
  )
  
  // Specific question patterns
  const specificPatterns = [
    /what should i (eat|drink|wear|watch|listen)/i,
    /where should i go/i,
    /what to (eat|drink|wear|watch)/i,
    /(should i|can i) (eat|drink|wear|watch|go)/i
  ]
  
  const hasSpecificPattern = specificPatterns.some(pattern => pattern.test(question))
  
  return hasSpecificKeywords || hasSpecificPattern ? 'specific' : 'vague'
}

export const getRelevantCard = (question: string): CardType | null => {
  const lowerQuestion = question.toLowerCase()
  
  // Find the card with the most matching keywords
  let bestMatch: CardType | null = null
  let maxMatches = 0
  
  Object.values(CARDS).forEach(card => {
    const matches = card.keywords.filter(keyword => 
      lowerQuestion.includes(keyword)
    ).length
    
    if (matches > maxMatches) {
      maxMatches = matches
      bestMatch = card.type
    }
  })
  
  return bestMatch
}