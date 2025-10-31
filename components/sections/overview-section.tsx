"use client"

import { useEffect, useState } from "react"
import { MapPin, Clock, DollarSign } from "lucide-react"

export default function OverviewSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const objectives = [
    "Hoàn thiện khung pháp lý, tiêu chuẩn kỹ thuật",
    "Thiết lập Trung tâm IOC (Intelligent Operations Center)",
    "Xây dựng hạ tầng số cơ bản",
    "Triển khai thí điểm BIM tại 2-3 dự án",
  ]

  return (
    <div className="space-y-8">
      <div className="bg-[#1a1a1a] rounded-lg border border-[#333333] p-8 backdrop-blur-sm transition-smooth hover:border-[#F9D649]/30 hover:shadow-lg hover:shadow-[#F9D649]/10">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
          <span className="w-1 h-8 bg-gradient-to-b from-[#F9D649] to-[#FFD700] rounded-full"></span>
          Mục tiêu Giai đoạn
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {objectives.map((obj, idx) => (
            <div
              key={idx}
              className="flex gap-4 animate-fade-in-up transition-smooth hover:translate-x-1"
              style={{ animationDelay: `${idx * 0.1}s`, opacity: isVisible ? 1 : 0 }}
            >
              <div className="text-[#FFD700] font-bold text-lg flex-shrink-0">✓</div>
              <p className="text-[#999999] hover:text-[#F9D649] transition-smooth">{obj}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          { Icon: MapPin, title: "Địa bàn", desc: "1 Thành phố trực thuộc Trung ương (TP. HCM hoặc Hà Nội)" },
          { Icon: Clock, title: "Thời gian", desc: "24 tháng triển khai liên tục" },
          { Icon: DollarSign, title: "Ngân sách", desc: "500-800 tỷ VNĐ ước tính" },
        ].map((item, idx) => (
          <div
            key={idx}
            className="bg-[#1a1a1a] rounded-lg border border-[#333333] p-6 transition-smooth animate-fade-in-up hover:border-[#F9D649]/50 hover:shadow-lg hover:shadow-[#F9D649]/10 hover:-translate-y-1 group"
            style={{ animationDelay: `${idx * 0.15}s`, opacity: isVisible ? 1 : 0 }}
          >
            <div className="text-[#FFD700] text-3xl font-bold mb-2 transition-smooth group-hover:scale-110">
              <item.Icon className="w-8 h-8" />
            </div>
            <h3 className="font-semibold mb-2 text-[#F9D649]">{item.title}</h3>
            <p className="text-[#999999] text-sm group-hover:text-[#F9D649]/70 transition-smooth">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
