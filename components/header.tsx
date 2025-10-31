"use client"

import { useEffect, useState } from "react"

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`border-b border-[#333333] bg-black transition-smooth ${
        isScrolled ? "shadow-lg shadow-[#F9D649]/10" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 animate-fade-in">
        <div className="text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-3 sm:mb-4 bg-gradient-to-r from-[#F9D649] to-[#FFD700] bg-clip-text text-transparent">
            Kế Hoạch Đô Thị Thông Minh
          </h1>
          <p className="text-[#999999] text-sm sm:text-base lg:text-lg max-w-3xl mx-auto transition-smooth px-4">
            Tổng Quan Giai Đoạn
          </p>
          <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row justify-center gap-3 sm:gap-6 text-xs sm:text-sm">
            <div className="flex items-center justify-center gap-2 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <span className="text-[#FFD700]">●</span>
              <span>Thời gian: 24 tháng</span>
            </div>
            <div className="flex items-center justify-center gap-2 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <span className="text-[#FFD700]">●</span>
              <span>Ngân sách: 500-800 tỷ VNĐ</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
