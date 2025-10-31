"use client"

import { useState, useEffect } from "react"
import { BarChart3, Building2, Users, Calendar, DollarSign, TrendingUp, AlertCircle, CheckCircle } from "lucide-react"
import Header from "@/components/header"
import OverviewSection from "@/components/sections/overview-section"
import OrganizationChart from "@/components/sections/organization-chart"
import StaffTableSection from "@/components/sections/staff-table-section"
import TimelineSection from "@/components/sections/timeline-section"
import ProgressDetailSection from "@/components/sections/progress-detail-section"
import BudgetSummarySection from "@/components/sections/budget-summary-section"
import RiskManagementSection from "@/components/sections/risk-management-section"
import ConclusionSection from "@/components/sections/conclusion-section"
import Footer from "@/components/footer"
import Sidebar from "@/components/sidebar"

export default function Page() {
  const [activeSection, setActiveSection] = useState("overview")
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const sections = [
    { id: "overview", label: "Tổng quan", iconComponent: BarChart3 },
    { id: "organization", label: "Tổ chức", iconComponent: Building2 },
    { id: "staff", label: "Nhân sự PMU", iconComponent: Users },
    { id: "timeline", label: "Timeline", iconComponent: Calendar },
    { id: "budget", label: "Kinh phí", iconComponent: DollarSign },
    { id: "progress", label: "Tiến độ Chi tiết", iconComponent: TrendingUp },
    { id: "risk", label: "Rủi ro", iconComponent: AlertCircle },
    { id: "conclusion", label: "Kết luận", iconComponent: CheckCircle },
  ]

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200

      for (const section of sections) {
        const element = document.getElementById(section.id)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [sections])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
      setIsSidebarOpen(false) // Close sidebar after navigation on mobile
    }
  }

  return (
    <div className="min-h-screen bg-black text-[#F9D649] flex flex-col">
      <Header />

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="lg:hidden fixed bottom-6 right-6 z-50 bg-[#F9D649] text-black p-4 rounded-full shadow-lg hover:bg-[#FFD700] transition-all duration-300"
        aria-label="Toggle Menu"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          {isSidebarOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className="flex flex-1">
        <Sidebar
          sections={sections}
          activeSection={activeSection}
          onSectionClick={scrollToSection}
          isOpen={isSidebarOpen}
        />

        {/* Main Content - display all sections in single page */}
        <main className="flex-1 flex flex-col w-full lg:ml-0">
          <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <section id="overview" className="mb-12 sm:mb-16 scroll-mt-20">
              <OverviewSection />
            </section>

            <section id="organization" className="mb-12 sm:mb-16 scroll-mt-20">
              <OrganizationChart />
            </section>

            <section id="staff" className="mb-12 sm:mb-16 scroll-mt-20">
              <StaffTableSection />
            </section>

            <section id="timeline" className="mb-12 sm:mb-16 scroll-mt-20">
              <TimelineSection />
            </section>

            <section id="budget" className="mb-12 sm:mb-16 scroll-mt-20">
              <BudgetSummarySection />
            </section>

            <section id="progress" className="mb-12 sm:mb-16 scroll-mt-20">
              <ProgressDetailSection />
            </section>

            <section id="risk" className="mb-12 sm:mb-16 scroll-mt-20">
              <RiskManagementSection />
            </section>

            <section id="conclusion" className="mb-12 sm:mb-16 scroll-mt-20">
              <ConclusionSection />
            </section>
          </div>

          <Footer />
        </main>
      </div>
    </div>
  )
}
