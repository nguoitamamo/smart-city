"use client"

import { useEffect, useState } from "react"
import { BarChart3 } from "lucide-react"

export default function OrganizationChart() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const members = [
    "Phó CT UBND phụ trách (Trưởng Ban)",
    "Giám đốc Sở Xây dựng (Phó Ban thường trực)",
    "Giám đốc Sở TT&TT",
    "Giám đốc Sở KH&CN",
    "Giám đốc Sở Tài chính",
    "Giám đốc Sở GTVT",
    "Giám đốc Sở TN&MT",
    "Đại diện Công an TP",
  ]

  const workgroups = ["Nhóm Pháp lý", "Nhóm Kỹ thuật", "Nhóm Tài chính", "Nhóm Đào tạo", "Nhóm Truyền thông"]

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
          <span className="w-1 h-8 bg-gradient-to-b from-[#F9D649] to-[#FFD700] rounded-full"></span>
          Cấu trúc Tổ chức Triển khai
        </h2>

        {/* Main structure */}
        <div className="bg-[#1a1a1a] rounded-lg border border-[#333333] p-8 backdrop-blur-sm transition-smooth hover:border-[#F9D649]/30 hover:shadow-lg hover:shadow-[#F9D649]/10 animate-fade-in">
          <div className="text-center mb-8">
            <div className="inline-block bg-[#F9D649] text-black px-6 py-3 rounded-lg font-bold transition-smooth transform hover:scale-105 animate-glow">
              BAN CHỈ ĐẠO ĐÔ THỊ THÔNG MINH
            </div>
            <p className="text-[#999999] text-sm mt-2">(Chủ tịch UBND Thành phố)</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {/* Left - Members */}
            <div className="bg-[#000000] rounded-lg border border-[#333333] p-6 transition-smooth animate-slide-in-left hover:border-[#F9D649]/30">
              <h3 className="font-bold text-[#FFD700] mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-[#F9D649] rounded-full"></span>
                Thành viên Ban Chỉ đạo
              </h3>
              <ul className="space-y-3">
                {members.map((member, idx) => (
                  <li
                    key={idx}
                    className="flex gap-3 text-sm transition-smooth animate-fade-in-up hover:translate-x-1"
                    style={{ animationDelay: `${idx * 0.05}s`, opacity: isVisible ? 1 : 0 }}
                  >
                    <span className="text-[#FFD700] flex-shrink-0">→</span>
                    <span className="text-[#999999] hover:text-[#F9D649] transition-smooth">{member}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right - Structure */}
            <div className="space-y-6">
              <div className="bg-[#000000] rounded-lg border border-[#333333] p-6 transition-smooth animate-fade-in-up hover:border-[#F9D649]/30 hover:shadow-lg hover:shadow-[#F9D649]/10">
                <h3 className="font-bold text-[#FFD700] mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#F9D649] rounded-full"></span>
                  Văn phòng Ban Chỉ đạo (PMU)
                </h3>
                <div className="space-y-2 text-sm">
                  <p className="text-[#999999] hover:text-[#F9D649] transition-smooth flex items-center gap-2"><BarChart3 className="w-4 h-4" /> Quy mô: 15-20 người</p>
                  <p className="text-[#999999] hover:text-[#F9D649] transition-smooth">✓ Điều phối dự án</p>
                  <p className="text-[#999999] hover:text-[#F9D649] transition-smooth">✓ Theo dõi tiến độ</p>
                  <p className="text-[#999999] hover:text-[#F9D649] transition-smooth">✓ Báo cáo & giám sát</p>
                </div>
              </div>

              <div
                className="bg-[#000000] rounded-lg border border-[#333333] p-6 transition-smooth animate-fade-in-up hover:border-[#F9D649]/30 hover:shadow-lg hover:shadow-[#F9D649]/10"
                style={{ animationDelay: "0.1s" }}
              >
                <h3 className="font-bold text-[#FFD700] mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#F9D649] rounded-full"></span>
                  Các Nhóm Công tác
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {workgroups.map((group, idx) => (
                    <div
                      key={idx}
                      className="bg-[#1a1a1a] px-3 py-2 rounded text-sm text-[#999999] transition-smooth hover:bg-[#F9D649] hover:text-black hover:translate-y-[-2px]"
                    >
                      {group}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
