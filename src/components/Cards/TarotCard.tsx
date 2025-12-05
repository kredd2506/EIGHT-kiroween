import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CardResponse } from '@/types/cards'
import { CARDS } from '@/constants/cards'

interface TarotCardProps {
  cardResponse: CardResponse
  delay?: number
  onReveal?: () => void
}

export const TarotCard: React.FC<TarotCardProps> = ({ 
  cardResponse, 
  delay = 0, 
  onReveal 
}) => {
  const [isRevealed, setIsRevealed] = useState(false)
  const [isEnlarged, setIsEnlarged] = useState(false)
  const card = CARDS[cardResponse.card]

  const handleReveal = () => {
    setIsRevealed(true)
    onReveal?.()
  }

  const handleEnlarge = () => {
    if (isRevealed) {
      setIsEnlarged(true)
    }
  }

  const handleClose = () => {
    setIsEnlarged(false)
  }

  return (
    <>
      <motion.div
        className="tarot-card-container"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.6 }}
      >
        <motion.div
          className="tarot-card"
          onClick={isRevealed ? handleEnlarge : handleReveal}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            className="card-inner"
            animate={{ rotateY: isRevealed ? 180 : 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          >
            {/* Card Back */}
            <div className="card-face card-back">
              <div className="card-back-pattern">
                <div className="eight-logo">8</div>
              </div>
            </div>
            
            {/* Card Front */}
            <div className="card-face card-front">
              <div className="card-image">
                <img 
                  src={card.image} 
                  alt={card.name}
                  onError={(e) => {
                    // Fallback to placeholder if image fails to load
                    e.currentTarget.src = '/assets/cards/card-placeholder.png'
                  }}
                />
              </div>
              <div className="card-info">
                <h3 className="card-name font-card">{card.name}</h3>
                <p className="card-domain text-accent-gold">{card.domain}</p>
                <p className="card-message font-oracle">{cardResponse.message}</p>
                {cardResponse.actionUrl && (
                  <a 
                    href={cardResponse.actionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-button"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Take Action →
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
        
        {!isRevealed && (
          <motion.div 
            className="tap-hint"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Tap to reveal
          </motion.div>
        )}

        {isRevealed && (
          <motion.div 
            className="enlarge-hint"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Tap to enlarge
          </motion.div>
        )}
      </motion.div>

      {/* Enlarged Card Modal */}
      <AnimatePresence>
        {isEnlarged && (
          <motion.div
            className="card-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          >
            <motion.div
              className="enlarged-card"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="enlarged-card-image">
                <img 
                  src={card.image} 
                  alt={card.name}
                />
              </div>
              <div className="enlarged-card-info">
                <h2 className="enlarged-card-name font-card">{card.name}</h2>
                <p className="enlarged-card-domain">{card.domain}</p>
                <p className="enlarged-card-message font-oracle">{cardResponse.message}</p>
                {cardResponse.actionUrl && (
                  <a 
                    href={cardResponse.actionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="enlarged-action-button"
                  >
                    Take Action →
                  </a>
                )}
              </div>
              <button className="close-button" onClick={handleClose}>
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}