"use client"

import { useRef, useEffect, useState } from "react"
import gsap from "gsap"
import Link from "next/link"

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLHeadingElement>(null)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    if (!navRef.current || !logoRef.current) return
    
    gsap.from(navRef.current, {
      y: -80,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out"
    })

    gsap.from(logoRef.current, {
      scale: 0,
      opacity: 0,
      delay: 0.3,
      duration: 0.7,
      ease: "back.out(1.7)"
    })
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    if (!darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  return (
    <nav
      ref={navRef}
      className="fixed inset-x-4 w-5xl mx-auto top-4 backdrop-blur-2xl bg-white/20 dark:bg-gray-900/30 border border-white/30 dark:border-gray-700/40 rounded-2xl shadow-md z-50"
    >
      <div className="mx-auto w-full flex items-center justify-between py-1 px-3">
        
        {/* Logo */}
        <h1
          ref={logoRef}
          className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 hover:scale-105 transition-transform"
        >
          HyperLocal
        </h1>

        {/* Links */}
        <ul className="hidden md:flex gap-6 text-gray-800 dark:text-gray-200 font-medium">
          <li className="hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors"><Link href="/">Home</Link></li>
          <li className="hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors"><Link href="/services">Services</Link></li>
          <li className="hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors"><Link href="/providers">Providers</Link></li>
          <li className="hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors"><Link href="/about">About</Link></li>
          <li className="hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors"><Link href="/contact">Contact</Link></li>
        </ul>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {/* Dark/Light Toggle */}
          <button
            onClick={toggleDarkMode}
            className="text-lg p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            {darkMode ? "🌙" : "☀️"}
          </button>

          {/* Auth Buttons */}
          <Link
            href="/login"
            className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="text-sm font-semibold bg-indigo-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-700 transition"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile menu button */}
        <button className="block md:hidden p-2 text-gray-700 dark:text-gray-300 hover:text-indigo-500 transition-colors">
          <span className="text-xl">☰</span>
        </button>
      </div>
    </nav>
  )
}
