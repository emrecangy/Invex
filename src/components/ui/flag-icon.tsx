import React from 'react'
import { cn } from '@/lib/utils'

interface FlagIconProps {
  countryCode: string
  className?: string
  title?: string
}

// Flag component using CSS with background images or SVG flags
export function FlagIcon({ countryCode, className, title }: FlagIconProps) {
  if (!countryCode) return null
  
  const code = countryCode.toLowerCase()
  
  // Using a CSS approach with flag background images
  return (
    <span
      className={cn(
        "inline-block w-6 h-4 rounded-sm bg-cover bg-center bg-no-repeat border border-gray-200",
        className
      )}
      style={{
        backgroundImage: `url(https://flagcdn.com/w40/${code}.png)`,
      }}
      title={title}
      role="img"
      aria-label={`${title || countryCode} flag`}
    />
  )
}

// Alternative SVG-based flag icon component
export function FlagIconSVG({ countryCode, className, title }: FlagIconProps) {
  if (!countryCode) return null
  
  const code = countryCode.toLowerCase()
  
  return (
    <img
      src={`https://flagcdn.com/w40/${code}.png`}
      alt={`${title || countryCode} flag`}
      className={cn("w-6 h-4 rounded-sm border border-gray-200", className)}
      title={title}
      loading="lazy"
      onError={(e) => {
        // Fallback to a generic flag or text if image fails to load
        const target = e.target as HTMLImageElement
        target.style.display = 'none'
        const parent = target.parentElement
        if (parent) {
          parent.innerHTML = `<span class="text-xs font-mono text-muted-foreground px-1 py-0.5 bg-muted rounded">${countryCode.toUpperCase()}</span>`
        }
      }}
    />
  )
}

// Emoji-based flag (fallback that converts country code to flag emoji)
export function FlagEmoji({ countryCode, className }: FlagIconProps) {
  if (!countryCode || countryCode.length !== 2) return null
  
  // Convert country code to flag emoji using Regional Indicator Symbol Letters
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0))
  
  const flagEmoji = String.fromCodePoint(...codePoints)
  
  return (
    <span 
      className={cn("text-lg", className)}
      role="img"
      aria-label={`${countryCode} flag`}
    >
      {flagEmoji}
    </span>
  )
}