import { useState, useEffect } from 'react'
import { Home, Briefcase, Wrench, User, DollarSign, Mail } from 'lucide-react'
import { NavBar } from '@/components/ui/tubelight-navbar'

export default function TubelightNavbar() {
  const navItems = [
    { name: 'Home', url: '#hero', icon: Home },
    { name: 'Portfolio', url: '#portfolio', icon: Briefcase },
    { name: 'Services', url: '#services', icon: Wrench },
    { name: 'About', url: '#about', icon: User },
    { name: 'Pricing', url: '#pricing', icon: DollarSign },
    { name: 'Contact', url: '#contact', icon: Mail },
  ]

  const [activeTab, setActiveTab] = useState(navItems[0].name)

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => ({ id: item.url.substring(1), name: item.name }))
      const scrollPosition = window.scrollY + 150

      for (const section of sections) {
        const element = document.getElementById(section.id)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveTab(section.name)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <NavBar
      items={navItems}
      activeTab={activeTab}
      onActiveChange={setActiveTab}
    />
  )
}
