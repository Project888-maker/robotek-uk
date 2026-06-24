'use client'
import Navbar from '../components/Navbar'
import Hero from '../components/sections/Hero'
import Collection from '../components/sections/Collection'
import Technology from '../components/sections/Technology'
import Stats from '../components/sections/Stats'
import Testimonials from '../components/sections/Testimonials'
import FAQ from '../components/sections/FAQ'
import Footer from '../components/Footer'
import Modal from '../components/Modal'
import { useState } from 'react'

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedRobot, setSelectedRobot] = useState('')

  const openModal = (robot: string) => {
    setSelectedRobot(robot)
    setModalOpen(true)
  }

  return (
    <main className="bg-[#0a0a0a] min-h-screen">
      <Navbar />
      <Hero onCTA={() => openModal('General Enquiry')} />
      <Collection onRequest={openModal} />
      <Technology />
      <Stats />
      <Testimonials />
      <FAQ />
      <Footer />
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} robot={selectedRobot} />
    </main>
  )
}