// "use client"

import type React from "react"
import { createContext, useState, useContext } from "react"

interface AdState {
  goal: string
  audience: {
    location: string
    ageRange: string
    gender: string
    interests: string[]
    language: string
  }
  budget: {
    dailyBudget: number
    duration: number
  }
}

interface AdContextType {
  adState: AdState
  updateAdState: (newState: Partial<AdState>) => void
}

const AdContext = createContext<AdContextType | undefined>(undefined)

export const AdContextProvider: React.FC = ({ children }) => {
  const [adState, setAdState] = useState<AdState>({
    goal: "",
    audience: {
      location: "",
      ageRange: "",
      gender: "",
      interests: [],
      language: "",
    },
    budget: {
      dailyBudget: 0,
      duration: 0,
    },
  })

  const updateAdState = (newState: Partial<AdState>) => {
    setAdState((prevState) => ({ ...prevState, ...newState }))
  }

  return <AdContext.Provider value={{ adState, updateAdState }}>{children}</AdContext.Provider>
}

export const useAdContext = () => {
  const context = useContext(AdContext)
  if (context === undefined) {
    throw new Error("useAdContext must be used within an AdContextProvider")
  }
  return context
}

