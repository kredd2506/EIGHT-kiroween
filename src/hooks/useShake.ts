import { useState, useEffect, useCallback } from 'react'

interface ShakeOptions {
  threshold?: number
  timeout?: number
}

export const useShake = (onShake: () => void, options: ShakeOptions = {}) => {
  const { threshold = 15, timeout = 1000 } = options
  const [isShaking, setIsShaking] = useState(false)

  useEffect(() => {
    let lastUpdate = 0
    let lastX = 0
    let lastY = 0
    let lastZ = 0

    const handleDeviceMotion = (event: DeviceMotionEvent) => {
      const current = Date.now()
      
      if (current - lastUpdate > 100) {
        const diffTime = current - lastUpdate
        lastUpdate = current

        const acceleration = event.accelerationIncludingGravity
        if (!acceleration) return

        const x = acceleration.x || 0
        const y = acceleration.y || 0
        const z = acceleration.z || 0

        const speed = Math.abs(x + y + z - lastX - lastY - lastZ) / diffTime * 10000

        if (speed > threshold) {
          setIsShaking(true)
          onShake()
          
          // Reset shake state after timeout
          setTimeout(() => setIsShaking(false), timeout)
        }

        lastX = x
        lastY = y
        lastZ = z
      }
    }

    // Check if device motion is supported
    if (typeof DeviceMotionEvent !== 'undefined') {
      window.addEventListener('devicemotion', handleDeviceMotion)
    }

    return () => {
      if (typeof DeviceMotionEvent !== 'undefined') {
        window.removeEventListener('devicemotion', handleDeviceMotion)
      }
    }
  }, [onShake, threshold, timeout])

  // Manual shake trigger for desktop/testing
  const triggerShake = useCallback(() => {
    setIsShaking(true)
    onShake()
    setTimeout(() => setIsShaking(false), timeout)
  }, [onShake, timeout])

  return {
    isShaking,
    triggerShake,
    isSupported: typeof DeviceMotionEvent !== 'undefined'
  }
}