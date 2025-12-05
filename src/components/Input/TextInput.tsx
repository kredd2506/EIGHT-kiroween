import React, { useState } from 'react'
import { motion } from 'framer-motion'

interface TextInputProps {
  onSubmit: (text: string) => void
  disabled?: boolean
  placeholder?: string
}

export const TextInput: React.FC<TextInputProps> = ({ 
  onSubmit, 
  disabled, 
  placeholder = "Ask the oracle..." 
}) => {
  const [input, setInput] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && !disabled) {
      onSubmit(input.trim())
      setInput('')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="text-input-form">
      <div className="input-container">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          disabled={disabled}
          className={`text-input ${disabled ? 'disabled' : ''}`}
          maxLength={200}
        />
        
        <motion.button
          type="submit"
          disabled={!input.trim() || disabled}
          className={`submit-button ${!input.trim() || disabled ? 'disabled' : ''}`}
          whileHover={input.trim() && !disabled ? { scale: 1.05 } : {}}
          whileTap={input.trim() && !disabled ? { scale: 0.95 } : {}}
        >
          <svg 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              d="M2.01 21L23 12L2.01 3L2 10L17 12L2 14L2.01 21Z" 
              fill="currentColor"
            />
          </svg>
        </motion.button>
      </div>
      
      <div className="input-hint">
        <span className="text-gray-500 text-sm">
          Ask about what to eat, wear, watch, or just say "I'm bored"
        </span>
      </div>
    </form>
  )
}