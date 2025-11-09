"use client"

import * as React from "react"

type Font = "inter" | "roboto" | "poppins" | "montserrat"
type ColorScheme = "default" | "blue" | "green" | "purple" | "orange"

interface CustomizationContextType {
  font: Font
  colorScheme: ColorScheme
  setFont: (font: Font) => void
  setColorScheme: (scheme: ColorScheme) => void
}

const CustomizationContext = React.createContext<CustomizationContextType | undefined>(
  undefined
)

const colorSchemes = {
  default: {
    primary: "221.2 83.2% 53.3%",
    primaryForeground: "210 40% 98%",
  },
  blue: {
    primary: "217 91% 60%",
    primaryForeground: "210 40% 98%",
  },
  green: {
    primary: "142 71% 45%",
    primaryForeground: "210 40% 98%",
  },
  purple: {
    primary: "262 83% 58%",
    primaryForeground: "210 40% 98%",
  },
  orange: {
    primary: "25 95% 53%",
    primaryForeground: "210 40% 98%",
  },
}

export function CustomizationProvider({ children }: { children: React.ReactNode }) {
  const [font, setFont] = React.useState<Font>("inter")
  const [colorScheme, setColorScheme] = React.useState<ColorScheme>("default")

  React.useEffect(() => {
    const root = document.documentElement
    const scheme = colorSchemes[colorScheme]
    root.style.setProperty("--primary", scheme.primary)
    root.style.setProperty("--primary-foreground", scheme.primaryForeground)
  }, [colorScheme])

  React.useEffect(() => {
    const root = document.documentElement
    const fontFamilies = {
      inter: "Inter, sans-serif",
      roboto: "Roboto, sans-serif",
      poppins: "Poppins, sans-serif",
      montserrat: "Montserrat, sans-serif",
    }
    root.style.fontFamily = fontFamilies[font]
  }, [font])

  return (
    <CustomizationContext.Provider value={{ font, colorScheme, setFont, setColorScheme }}>
      {children}
    </CustomizationContext.Provider>
  )
}

export function useCustomization() {
  const context = React.useContext(CustomizationContext)
  if (context === undefined) {
    throw new Error("useCustomization must be used within a CustomizationProvider")
  }
  return context
}
