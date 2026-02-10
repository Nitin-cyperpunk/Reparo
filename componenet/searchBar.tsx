"use client"

import { useState, useEffect, useRef, ChangeEvent } from "react"

type SearchBarProps = {
  placeholder?: string
  onSearch: (value: string) => void
  debounceTime?: number
}

export default function SearchBar({
  placeholder = "Search…",
  onSearch,
  debounceTime = 400,
}: SearchBarProps) {
  const [input, setInput] = useState("")
  const debounceRef = useRef<NodeJS.Timeout | null>(null)

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setInput(val)

    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }

    debounceRef.current = setTimeout(() => {
      onSearch(val)
    }, debounceTime)
  }

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [])

  return (
    <div className="w-full max-w-xl mx-auto relative">
      <input
        type="text"
        value={input}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-full px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
      />
      {input && (
        <button
          onClick={() => {
            setInput("")
            onSearch("") // reset search
          }}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-indigo-500 transition"
        >
          ✕
        </button>
      )}
    </div>
  )
}
