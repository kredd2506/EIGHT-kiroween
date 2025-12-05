import React from 'react'
import { motion } from 'framer-motion'
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition'

interface VoiceInputProps {
  onTranscript: (text: string) => void
  disabled?: boolean
}

export const VoiceInput: React.FC<VoiceInputProps> = ({ onTranscript, disabled }) => {
  const { 
    isListening, 
    transcript, 
    error, 
    startListening, 
    stopListening, 
    resetTranscript,
    isSupported 
  } = useSpeechRecognition()

  React.useEffect(() => {
    if (transcript) {
      onTranscript(transcript)
      resetTranscript()
    }
  }, [transcript, onTranscript, resetTranscript])

  const handleToggleListening = () => {
    if (isListening) {
      stopListening()
    } else {
      startListening()
    }
  }

  if (!isSupported) {
    return (
      <div className="voice-input-unsupported">
        <p className="text-gray-500 text-sm">
          Voice input not supported in this browser
        </p>
      </div>
    )
  }

  return (
    <div className="voice-input">
      <motion.button
        className={`voice-button ${isListening ? 'listening' : ''} ${disabled ? 'disabled' : ''}`}
        onClick={handleToggleListening}
        disabled={disabled}
        whileHover={!disabled ? { scale: 1.05 } : {}}
        whileTap={!disabled ? { scale: 0.95 } : {}}
        animate={isListening ? { 
          boxShadow: [
            '0 0 0 0 rgba(74, 144, 226, 0.7)',
            '0 0 0 10px rgba(74, 144, 226, 0)',
            '0 0 0 0 rgba(74, 144, 226, 0.7)'
          ]
        } : {}}
        transition={isListening ? { 
          duration: 1.5, 
          repeat: Infinity 
        } : {}}
      >
        <svg 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M12 1C10.34 1 9 2.34 9 4V12C9 13.66 10.34 15 12 15C13.66 15 15 13.66 15 12V4C15 2.34 13.66 1 12 1Z" 
            fill="currentColor"
          />
          <path 
            d="M19 10V12C19 16.42 15.42 20 11 20H9V22H11C16.52 22 21 17.52 21 12V10H19Z" 
            fill="currentColor"
          />
          <path 
            d="M5 10V12C5 15.31 7.69 18 11 18V20C6.58 20 3 16.42 3 12V10H5Z" 
            fill="currentColor"
          />
        </svg>
      </motion.button>
      
      <div className="voice-status">
        {isListening && (
          <motion.div 
            className="listening-text"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            Listening...
          </motion.div>
        )}
        
        {error && (
          <div className="error-text">
            {error}
          </div>
        )}
      </div>
    </div>
  )
}