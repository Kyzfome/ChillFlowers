import { useState, useEffect, useCallback } from 'react'

/**
 * useLocalStorage Hook
 * 
 * Custom hook for local storage persistence
 * 
 * Features:
 * - Save value to localStorage automatically
 * - Load value from localStorage on mount
 * - Handle errors gracefully
 * - Sync across tabs (optional)
 * 
 * Story 7.1: Save system - local storage integration
 */
export function useLocalStorage(key, initialValue) {
  // Initialize state with value from localStorage or initialValue
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.warn(`Error loading ${key} from localStorage:`, error)
      return initialValue
    }
  })

  // Save value to localStorage when it changes
  const setValue = useCallback((value) => {
    try {
      // Allow value to be a function so we have same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value
      
      // Save state
      setStoredValue(valueToStore)
      
      // Save to localStorage (async, non-blocking)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.warn(`Error saving ${key} to localStorage:`, error)
      // Gracefully handle errors (e.g., storage quota exceeded, disabled storage)
    }
  }, [key, storedValue])

  return [storedValue, setValue]
}

/**
 * Save game state to localStorage
 * 
 * @param {string} key - Storage key
 * @param {Object} state - Game state object
 */
export function saveGameState(key, state) {
  try {
    const serializedState = JSON.stringify(state)
    window.localStorage.setItem(key, serializedState)
    return true
  } catch (error) {
    console.warn('Error saving game state to localStorage:', error)
    return false
  }
}

/**
 * Load game state from localStorage
 * 
 * @param {string} key - Storage key
 * @returns {Object|null} - Loaded game state or null if error
 */
export function loadGameState(key) {
  try {
    const serializedState = window.localStorage.getItem(key)
    if (serializedState === null) {
      return null
    }
    return JSON.parse(serializedState)
  } catch (error) {
    console.warn('Error loading game state from localStorage:', error)
    return null
  }
}

