import { useState } from 'react'
import type { Registration as RegistrationRecord } from './lib/types'
import { Benefits } from './components/sections/Benefits'
import { CreatorShowcase } from './components/sections/CreatorShowcase'
import { Footer } from './components/sections/Footer'
import { Hero } from './components/sections/Hero'
import { Highlights } from './components/sections/Highlights'
import { Marquee } from './components/sections/Marquee'
import { Navbar } from './components/sections/Navbar'
import { Registration } from './components/sections/Registration'
import { SuccessScreen } from './components/sections/SuccessScreen'

export default function App() {
  // Mock "database": registrations live only in memory for this session.
  const [registrations, setRegistrations] = useState<RegistrationRecord[]>([])
  const [justRegistered, setJustRegistered] = useState<RegistrationRecord | null>(null)

  const handleRegistered = (registration: RegistrationRecord) => {
    setRegistrations((prev) => [...prev, registration])
    setJustRegistered(registration)
    if (import.meta.env.DEV) console.info('[mock] registration saved', registration)
  }

  if (justRegistered) {
    return (
      <SuccessScreen
        registration={justRegistered}
        onBack={() => {
          setJustRegistered(null)
          requestAnimationFrame(() => window.scrollTo({ top: 0 }))
        }}
      />
    )
  }

  return (
    <>
      <a
        href="#join"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-cyan focus:px-4 focus:py-2 focus:font-bold focus:text-bg"
      >
        Skip to registration
      </a>
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <div className="overflow-hidden py-4">
          <Marquee />
        </div>
        <CreatorShowcase />
        <Benefits />
        <Registration existing={registrations} onRegistered={handleRegistered} />
      </main>
      <Footer />
    </>
  )
}
