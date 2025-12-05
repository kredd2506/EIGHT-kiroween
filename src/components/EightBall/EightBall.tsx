import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AppState } from '@/types/oracle'
import './EightBall.css'

interface EightBallProps {
  state: AppState
  message?: string
  actionUrl?: string
  onShake: () => void
}

export const EightBall: React.FC<EightBallProps> = ({ state, message, actionUrl, onShake }) => {
  const isShaking = state === AppState.SHAKING
  const isRevealing = state === AppState.REVEALING
  const showMessage = isRevealing && message

  const getBallVariants = () => {
    switch (state) {
      case AppState.LISTENING:
        return {
          scale: [1, 1.02, 1]
        }
      case AppState.SHAKING:
        return {
          x: [-8, 8, -6, 6, -4, 4, 0],
          y: [-4, 4, -3, 3, -2, 2, 0],
          rotate: [-3, 3, -2, 2, -1, 1, 0]
        }
      case AppState.REVEALING:
        return {
          scale: [1, 1.05, 1]
        }
      default:
        return {
          y: [0, -8, 0]
        }
    }
  }

  const getTransition = () => {
    switch (state) {
      case AppState.LISTENING:
        return {
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut'
        }
      case AppState.SHAKING:
        return {
          duration: 0.8,
          ease: 'easeInOut'
        }
      case AppState.REVEALING:
        return {
          duration: 0.6,
          ease: 'easeOut'
        }
      default:
        return {
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut'
        }
    }
  }

  return (
    <div className="eight-ball-container">
      {/* Shadow */}
      <motion.div 
        className="ball-shadow"
        animate={{
          scale: isShaking ? 1.15 : 1,
          opacity: isShaking ? 0.5 : 0.4
        }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Main Ball */}
      <motion.div
        className="eight-ball-wrapper"
        animate={getBallVariants()}
        transition={getTransition()}
        onClick={onShake}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        <div className={`eight-ball ${state.toLowerCase()}`}>
          {/* Glossy Highlights */}
          <div className="ball-highlight-primary" />
          <div className="ball-highlight-secondary" />
          
          {/* White Circle Window */}
          <div className="ball-window">
            <AnimatePresence mode="wait">
              {showMessage ? (
                <motion.div
                  key="message"
                  className="answer-container"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5 }}
                >
                  <svg viewBox="0 0 100 100" className="triangle-border">
                    <polygon
                      points="50,15 85,80 15,80"
                      fill="none"
                      stroke="rgba(212,175,55,0.5)"
                      strokeWidth="2"
                    />
                  </svg>
                  <p className="answer-text font-oracle">
                    {message}
                  </p>
                </motion.div>
              ) : (
                <motion.span
                  key="number"
                  className="eight-number"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  8
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          
          {/* Rim Highlight */}
          <div className="ball-rim-highlight" />
        </div>
      </motion.div>
      
      {state === AppState.LISTENING && (
        <motion.div 
          className="listening-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <span className="text-weather-blue font-medium">Listening...</span>
        </motion.div>
      )}
      
      {state === AppState.REVEALING && actionUrl && (
        <motion.a
          href={actionUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ball-action-button"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Take Action →
        </motion.a>
      )}
    </div>
  )
}