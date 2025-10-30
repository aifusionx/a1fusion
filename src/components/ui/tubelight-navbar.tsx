import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface NavItem {
  name: string
  url: string
  icon: LucideIcon
}

interface NavBarProps {
  items: NavItem[]
  className?: string
  activeTab?: string
  onActiveChange?: (name: string) => void
  logo?: React.ReactNode
  onLogoClick?: () => void
}

export function NavBar({ items, className, activeTab: externalActiveTab, onActiveChange, logo, onLogoClick }: NavBarProps) {
  const [internalActiveTab, setInternalActiveTab] = useState(items[0].name)
  const [isMobile, setIsMobile] = useState(false)

  const activeTab = externalActiveTab || internalActiveTab

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    e.preventDefault()
    setInternalActiveTab(item.name)
    if (onActiveChange) {
      onActiveChange(item.name)
    }

    if (item.url.startsWith('#')) {
      const sectionId = item.url.substring(1)
      const element = document.getElementById(sectionId)
      if (element) {
        const navbarHeight = 80
        const targetPosition = element.offsetTop - navbarHeight
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        })
      }
    } else {
      window.location.href = item.url
    }
  }

  return (
    <div className={cn("py-2", className)}>
      <div className="flex items-center gap-3 bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10 backdrop-blur-xl py-1 px-1 sm:px-3 rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_8px_32px_rgba(0,0,0,0.1)]">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.name

          return (
            <a
              key={item.name}
              href={item.url}
              onClick={(e) => handleClick(e, item)}
              className={cn(
                "relative cursor-pointer text-sm font-semibold px-6 py-2 rounded-full transition-colors",
                "text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white",
                isActive && "text-black dark:text-white",
              )}
            >
              <span className="relative z-10">
                <span className="hidden md:inline">{item.name}</span>
                <span className="md:hidden">
                  <Icon size={18} strokeWidth={2.5} />
                </span>
              </span>
              {isActive && (
                <motion.div
                  layoutId="lamp"
                  className="absolute inset-0 w-full bg-black/10 dark:bg-white/10 rounded-full -z-10"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                >
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-black dark:bg-white rounded-t-full">
                    <div className="absolute w-12 h-6 bg-black/30 dark:bg-white/30 rounded-full blur-md -top-2 -left-2" />
                    <div className="absolute w-8 h-6 bg-black/30 dark:bg-white/30 rounded-full blur-md -top-1" />
                    <div className="absolute w-4 h-4 bg-black/30 dark:bg-white/30 rounded-full blur-sm top-0 left-2" />
                  </div>
                </motion.div>
              )}
            </a>
          )
        })}
      </div>
    </div>
  )
}
