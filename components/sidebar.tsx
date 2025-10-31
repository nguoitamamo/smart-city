"use client"

import { useEffect, useState } from "react"
import type { LucideIcon } from "lucide-react"

interface SidebarProps {
  sections: Array<{ id: string; label: string; iconComponent: LucideIcon }>
  activeSection: string
  onSectionClick: (sectionId: string) => void
  isOpen?: boolean
}

export default function Sidebar({ sections, activeSection, onSectionClick, isOpen = false }: SidebarProps) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const handleClick = (sectionId: string) => {
    onSectionClick(sectionId)
  }

  return (
    <>
      {/* Sidebar Navigation */}
      <aside
        className={`fixed lg:sticky lg:top-0 left-0 top-0 h-screen lg:h-screen w-72 sm:w-64 bg-gradient-to-b from-[#0a0a0a] to-black border-r border-[#333333] z-40 transition-all duration-300 overflow-y-auto ${
          isMobile && !isOpen ? "-translate-x-full" : "translate-x-0"
        } lg:translate-x-0`}
      >
        <nav className="p-3 sm:p-4 space-y-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => handleClick(section.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left font-medium transition-all duration-300 group ${
                activeSection === section.id
                  ? "bg-[#F9D649] text-black shadow-lg shadow-[#F9D649]/20"
                  : "text-[#F9D649] hover:bg-[#1a1a1a] hover:translate-x-1"
              }`}
            >
              <span className="text-lg transition-transform duration-300 group-hover:scale-110">
                <section.iconComponent className="w-5 h-5" />
              </span>
              <span className="flex-1">{section.label}</span>
              {activeSection === section.id && <span className="w-2 h-2 bg-black rounded-full animate-pulse"></span>}
            </button>
          ))}
        </nav>

        {/* Decorative element */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F9D649]/5 to-transparent pointer-events-none"></div>
      </aside>
    </>
  )
}
