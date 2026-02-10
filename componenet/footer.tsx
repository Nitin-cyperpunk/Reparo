"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Link from "next/link"

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (footerRef.current) {
      gsap.from(footerRef.current, {
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
        },
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      })
    }
  }, [])

  return (
    <footer
      ref={footerRef}
      className="bg-gray-100 dark:bg-gray-900 text-color-foreground py-12 px-6"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        {/* Logo + Social */}
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
            HyperLocal
          </h3>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Connect with trusted local pros for all your service needs.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="text-xl hover:text-indigo-500 dark:hover:text-indigo-300 transition"
            >
              📘
            </a>
            <a
              href="#"
              className="text-xl hover:text-indigo-500 dark:hover:text-indigo-300 transition"
            >
              🐦
            </a>
            <a
              href="#"
              className="text-xl hover:text-indigo-500 dark:hover:text-indigo-300 transition"
            >
              📸
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-2">
          <h4 className="font-semibold text-lg">Quick Links</h4>
          <Link href="/" className="block hover:text-indigo-500 dark:hover:text-indigo-300 transition">
            Home
          </Link>
          <Link href="/services" className="block hover:text-indigo-500 dark:hover:text-indigo-300 transition">
            Services
          </Link>
          <Link href="/providers" className="block hover:text-indigo-500 dark:hover:text-indigo-300 transition">
            Providers
          </Link>
          <Link href="/about" className="block hover:text-indigo-500 dark:hover:text-indigo-300 transition">
            About
          </Link>
          <Link href="/contact" className="block hover:text-indigo-500 dark:hover:text-indigo-300 transition">
            Contact
          </Link>
        </div>

        {/* Subscribe / Contact */}
        <div className="space-y-2">
          <h4 className="font-semibold text-lg">Stay Updated</h4>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Subscribe to our newsletter for updates & offers.
          </p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="w-full p-2 border rounded-lg bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700"
            />
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
              Send
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-8 border-t border-gray-300 dark:border-gray-700 pt-4 text-center text-sm text-gray-600 dark:text-gray-400">
        © {new Date().getFullYear()} HyperLocal Services. All rights reserved.
      </div>
    </footer>
  )
}
