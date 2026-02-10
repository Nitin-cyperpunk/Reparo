"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Link from "next/link"
import SearchBar from "./searchBar"
import ServiceCard from "./serviceCard"
import { providers, services } from "../lib/dummyData"
import ProviderCard from "./ServiceProviderCard"

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // HERO Animation
    if (heroRef.current) {
      gsap.from(heroRef.current, {
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      })
    }

    // SERVICES Animation (stagger)
    if (servicesRef.current) {
      const cards = Array.from(servicesRef.current.children) as HTMLElement[]
      gsap.from(cards, {
        scrollTrigger: {
          trigger: servicesRef.current,
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        stagger: 0.25,
        duration: 0.9,
        ease: "power3.out",
      })
    }

    // CTA Section
    if (ctaRef.current) {
      gsap.from(ctaRef.current, {
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 80%",
        },
        scale: 0.95,
        opacity: 0,
        duration: 1.0,
      })
    }
  }, [])

  return (
    <main className="bg-color-background text-color-foreground min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <div ref={heroRef}>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-4">
            Local Service Pros at Your Doorstep
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl">
            Connect instantly with trusted professionals — from cleaning and repairs
            to beauty and wellness — right in your neighborhood.
          </p>
          <Link
            href="#services"
            className="bg-indigo-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-indigo-700 transition"
          >
            Explore Services
          </Link>
        </div>
      </section>
       

      {/* Services Section */}
 <section className="py-24 px-6 bg-gray-50 dark:bg-gray-900">
      <h2 className="text-4xl font-bold text-center mb-12">
        What We Offer
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            title={service.title}
            description={service.description}
            icon={service.icon}
          />
        ))}
      </div>
    </section>


      {/* Call To Action */}
      <section
        ref={ctaRef}
        className="py-20 px-6 text-center bg-indigo-400 text-white"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to Get Started?
        </h2>
        <p className="mb-8 max-w-2xl mx-auto">
          Join as a customer to find trusted pros or as a provider to grow your
          business locally.
        </p>
        <div className="flex justify-center gap-6">
          <Link
            href="/signup"
            className="bg-white text-indigo-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
          >
            Join Now
          </Link>
          <Link
            href="/providers"
            className="border border-white px-6 py-3 rounded-full hover:bg-white hover:text-indigo-600 transition"
          >
            Explore Providers
          </Link>
          
        </div>
          <div className="top-4 flex flex-col items-center justify-center text-center mt-16">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {providers.map((provider) => (
          <ProviderCard
                key={provider.id}
                name={provider.name}
                rating={provider.rating} service={provider.service} image={provider.image}          />
        ))}
      </div>
          </div>
      </section>
    </main>
  )
}
