"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

export default function ProgressDetailSection() {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(["gantt"]))

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev)
      if (next.has(section)) {
        next.delete(section)
      } else {
        next.add(section)
      }
      return next
    })
  }

  const ganttData = [
    { name: "Thành lập PMU", start: 1, duration: 2 },
    { name: "Đấu thầu Tư vấn", start: 1, duration: 4 },
    { name: "Thiết kế Tổng thể", start: 3, duration: 6 },
    { name: "Xây dựng IOC", start: 6, duration: 4 },
    { name: "Triển khai Data Center", start: 7, duration: 4 },
    { name: "Triển khai Phần mềm", start: 8, duration: 8 },
    { name: "Triển khai BIM", start: 8, duration: 8 },
    { name: "Thu thập Dữ liệu", start: 4, duration: 6 },
    { name: "Tích hợp Hệ thống", start: 11, duration: 6 },
    { name: "Testing", start: 15, duration: 4 },
    { name: "Đào tạo", start: 17, duration: 4 },
    { name: "Vận hành Thử nghiệm", start: 19, duration: 4 },
    { name: "Vận hành Chính thức", start: 21, duration: 6 },
    { name: "Tối ưu & Mở rộng", start: 23, duration: 4 },
    { name: "Đánh giá", start: 24, duration: 2 },
  ]

  const milestones = [
    {
      ms: "MS1",
      name: "Hoàn thành Thiết kế Tổng thể",
      deadline: "Tháng 6",
      criteria: "Tài liệu thiết kế được phê duyệt",
    },
    {
      ms: "MS2",
      name: "Hoàn thành Xây dựng IOC",
      deadline: "Tháng 8",
      criteria: "IOC đi vào hoạt động",
    },
    {
      ms: "MS3",
      name: "Hoàn thành Data Center",
      deadline: "Tháng 10",
      criteria: "Server/Storage online",
    },
    {
      ms: "MS4",
      name: "Hoàn thành IOC Platform",
      deadline: "Tháng 12",
      criteria: "8 modules chạy được",
    },
    {
      ms: "MS5",
      name: "Hoàn thành BIM 3 dự án",
      deadline: "Tháng 12",
      criteria: "Model LOD 300 hoàn thiện",
    },
    {
      ms: "MS6",
      name: "Hoàn thành Tích hợp 15 hệ thống",
      deadline: "Tháng 14",
      criteria: "Dữ liệu realtime từ 15 nguồn",
    },
    {
      ms: "MS7",
      name: "Hoàn thành Testing",
      deadline: "Tháng 16",
      criteria: "Pass UAT",
    },
    {
      ms: "MS8",
      name: "Nghiệm thu Dự án",
      deadline: "Tháng 18",
      criteria: "Biên bản nghiệm thu",
    },
    {
      ms: "MS9",
      name: "Vận hành Chính thức",
      deadline: "Tháng 19",
      criteria: "IOC vận hành 24/7",
    },
    {
      ms: "MS10",
      name: "Hoàn thành Đánh giá Năm 2",
      deadline: "Tháng 24",
      criteria: "Báo cáo đánh giá",
    },
  ]

  const getBarColor = (index: number) => {
    return "bg-cyan-500"
  }

  return (
    <div className="w-full space-y-6 p-6">
      {/* Title */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-[#F9D649] mb-2">TIẾN ĐỘ THỰC HIỆN CHI TIẾT</h2>
        <div className="h-1 w-32 bg-gradient-to-r from-[#F9D649] to-transparent mx-auto"></div>
      </div>

      {/* Gantt Chart Section */}
      <div className="bg-[#0d0d0d] rounded-lg border border-[#333333] overflow-hidden">
        <div
          onClick={() => toggleSection("gantt")}
          className="bg-gradient-to-r from-[#1a1a1a] to-[#0d0d0d] p-4 cursor-pointer hover:border-opacity-60 transition-all flex items-center justify-between border-b border-[#333333]"
        >
          <div className="flex items-center gap-3">
            <ChevronDown
              className={`w-5 h-5 text-[#F9D649] transition-transform duration-300 ${
                expandedSections.has("gantt") ? "rotate-180" : ""
              }`}
            />
            <h3 className="text-xl font-bold text-[#F9D649]">A. Biểu đồ Gantt Tổng thể</h3>
          </div>
        </div>

        {expandedSections.has("gantt") && (
          <div className="p-6 space-y-4">
            {/* Gantt Header */}
            <div className="overflow-x-auto">
              <div className="min-w-full">
                {/* Month Headers */}
                <div className="flex gap-0">
                  <div className="w-32 font-semibold text-[#F9D649] text-sm flex-shrink-0">Tháng</div>
                  <div className="flex gap-0">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div key={i} className="w-8 text-center text-xs text-[#999999] flex-shrink-0">
                        {i + 1}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Gantt Rows */}
                <div className="border-t border-[#333333] mt-2 pt-2 space-y-2">
                  {ganttData.map((item, idx) => (
                    <div key={idx} className="flex gap-0 items-center">
                      <div className="w-32 text-sm text-[#999999] flex-shrink-0 pr-2">{item.name}</div>
                      <div className="flex gap-0">
                        {Array.from({ length: 24 }).map((_, monthIdx) => {
                          const isInRange = monthIdx + 1 >= item.start && monthIdx + 1 < item.start + item.duration
                          return (
                            <div
                              key={monthIdx}
                              className={`w-8 h-6 flex-shrink-0 ${
                                isInRange ? `${getBarColor(idx)}` : "bg-[#1a1a1a]"
                              } border border-[#333333]`}
                            />
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Legend */}
          </div>
        )}
      </div>

      {/* Milestone Section */}
      <div className="bg-[#0d0d0d] rounded-lg border border-[#333333] overflow-hidden">
        <div
          onClick={() => toggleSection("milestone")}
          className="bg-gradient-to-r from-[#1a1a1a] to-[#0d0d0d] p-4 cursor-pointer hover:border-opacity-60 transition-all flex items-center justify-between border-b border-[#333333]"
        >
          <div className="flex items-center gap-3">
            <ChevronDown
              className={`w-5 h-5 text-[#F9D649] transition-transform duration-300 ${
                expandedSections.has("milestone") ? "rotate-180" : ""
              }`}
            />
            <h3 className="text-xl font-bold text-[#F9D649]">B. Milestone Chính</h3>
          </div>
        </div>

        {expandedSections.has("milestone") && (
          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#333333] bg-[#0d0d0d]">
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">MS</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">Milestone</th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-[#FFD700]">Thời hạn</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">Tiêu chí Đạt</th>
                  </tr>
                </thead>
                <tbody>
                  {milestones.map((milestone, idx) => (
                    <tr
                      key={idx}
                      className={`border-b border-[#333333] hover:bg-[#1a1a1a] transition-colors ${
                        idx % 2 === 0 ? "bg-[#0d0d0d]" : "bg-[#000000]"
                      }`}
                    >
                      <td className="px-4 py-3 text-sm font-semibold text-[#F9D649]">{milestone.ms}</td>
                      <td className="px-4 py-3 text-sm text-[#999999]">{milestone.name}</td>
                      <td className="px-4 py-3 text-sm text-center text-[#999999]">{milestone.deadline}</td>
                      <td className="px-4 py-3 text-sm text-[#999999]">{milestone.criteria}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Milestone Stats */}
           
          </div>
        )}
      </div>
    </div>
  )
}
