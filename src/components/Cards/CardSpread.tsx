import React from 'react'
import { motion } from 'framer-motion'
import { CardResponse } from '@/types/cards'
import { TarotCard } from './TarotCard'

interface CardSpreadProps {
  cards: CardResponse[]
  onAllRevealed?: () => void
}

export const CardSpread: React.FC<CardSpreadProps> = ({ cards, onAllRevealed }) => {
  const [revealedCount, setRevealedCount] = React.useState(0)

  const handleCardReveal = () => {
    const newCount = revealedCount + 1
    setRevealedCount(newCount)
    
    if (newCount === cards.length) {
      onAllRevealed?.()
    }
  }

  return (
    <motion.div
      className="card-spread"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        className="spread-title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="font-oracle text-2xl text-accent-gold">
          The Oracle Speaks
        </h2>
        <p className="text-gray-400 mt-2">
          Three paths reveal themselves
        </p>
      </motion.div>

      <div className="cards-container">
        {cards.map((cardResponse, index) => (
          <TarotCard
            key={`${cardResponse.card}-${index}`}
            cardResponse={cardResponse}
            delay={0.5 + index * 0.2}
            onReveal={handleCardReveal}
          />
        ))}
      </div>

      {revealedCount === cards.length && (
        <motion.div
          className="spread-complete"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <p className="font-oracle text-accent-gold">
            The path is illuminated
          </p>
        </motion.div>
      )}
    </motion.div>
  )
}