"use client"

import React from "react"

export default function BudgetSummarySection() {
  // Dữ liệu tổng hợp theo giai đoạn
  const phaseData = [
    {
      phase: "Giai đoạn 1",
      time: "Tháng 1-6",
      content: "Chuẩn bị và Thiết kế",
      budget: 110.5,
      percentage: 17.5,
    },
    {
      phase: "Giai đoạn 2",
      time: "Tháng 7-12",
      content: "Triển khai và Thí điểm",
      budget: 380.4,
      percentage: 60.2,
    },
    {
      phase: "Giai đoạn 3",
      time: "Tháng 13-18",
      content: "Tích hợp và Testing",
      budget: 76.15,
      percentage: 12.1,
    },
    {
      phase: "Giai đoạn 4",
      time: "Tháng 19-24",
      content: "Tối ưu và Mở rộng",
      budget: 68.7,
      percentage: 10.9,
    },
    {
      phase: "Dự phòng 5%",
      time: "",
      content: "",
      budget: 31.8,
      percentage: null,
    },
  ]

  const totalBudget = 667.55

  // Dữ liệu tổng hợp theo hạng mục
  const categoryData = [
    {
      category: "1. Tư vấn và Thiết kế",
      items: [
        { name: "Tư vấn Tổng thể", budget: 50.0, percentage: 7.5 },
        { name: "Tư vấn BIM", budget: 10.0, percentage: 1.5 },
        { name: "Thiết kế IOC", budget: 10.0, percentage: 1.5 },
      ],
      subtotal: 70.0,
      subtotalPercentage: 10.5,
    },
    {
      category: "2. Hạ tầng Vật lý",
      items: [
        { name: "Xây dựng IOC (mặt bằng, cải tạo)", budget: 20.3, percentage: 3.0 },
        { name: "Video Wall", budget: 20.0, percentage: 3.0 },
      ],
      subtotal: 40.3,
      subtotalPercentage: 6.0,
    },
    {
      category: "3. Hạ tầng Số",
      items: [
        { name: "Data Center (Server, Storage, Network)", budget: 89.0, percentage: 13.3 },
        { name: "DR Site", budget: 25.0, percentage: 3.7 },
        { name: "Workstation", budget: 1.5, percentage: 0.2 },
      ],
      subtotal: 115.5,
      subtotalPercentage: 17.3,
    },
    {
      category: "4. Phần mềm",
      items: [
        { name: "IOC Platform", budget: 65.0, percentage: 9.7 },
        { name: "8 Modules IOC", budget: 95.0, percentage: 14.2 },
        { name: "BIM Platform", budget: 7.0, percentage: 1.0 },
        { name: "Tích hợp BIM-GIS", budget: 18.0, percentage: 2.7 },
        { name: "Mở rộng chức năng (AI, Mobile)", budget: 22.0, percentage: 3.3 },
      ],
      subtotal: 207.0,
      subtotalPercentage: 31.0,
    },
  ]

  const otherCategories = [
    { name: "5. Tích hợp Hệ thống", budget: 36.0, percentage: 5.4 },
    { name: "6. Triển khai BIM 3 dự án", budget: 19.1, percentage: 2.9 },
    { name: "7. Thu thập và Số hóa Dữ liệu", budget: 36.5, percentage: 5.5 },
    { name: "8. Testing và Nghiệm thu", budget: 12.0, percentage: 1.8 },
    { name: "9. Đào tạo", budget: 3.65, percentage: 0.5 },
    { name: "10. Bàn giao và Tài liệu", budget: 2.0, percentage: 0.3 },
    { name: "11. Chi phí Quản lý (PMU)", budget: 40.0, percentage: 6.0 },
    { name: "12. Vận hành 6 tháng", budget: 17.3, percentage: 2.6 },
    { name: "13. Tối ưu và Đánh giá", budget: 8.6, percentage: 1.3 },
    { name: "14. Dự phòng 5%", budget: 31.8, percentage: 4.8 },
  ]

  // Dữ liệu nguồn vốn
  const fundingData = [
    {
      source: "Ngân sách Thành phố",
      amount: 400,
      percentage: 60,
      note: "HĐND phê duyệt",
    },
    {
      source: "Ngân sách Trung ương",
      amount: 167,
      percentage: 25,
      note: "Chương trình Đô thị Thông Minh Quốc gia",
    },
    {
      source: "Vốn PPP (Doanh nghiệp)",
      amount: 100,
      percentage: 15,
      note: "Hạ tầng Cloud, Viễn thông",
    },
  ]

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-gradient">Tổng Hợp Kinh Phí 24 Tháng</h2>
        <p className="text-[#999999] text-sm sm:text-base">Phân tích chi tiết ngân sách theo giai đoạn, hạng mục và nguồn vốn</p>
      </div>

      {/* A. Bảng Tổng hợp theo Giai đoạn */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-[#F9D649]">A. Tổng hợp theo Giai đoạn</h3>
        <div className="bg-[#0d0d0d] rounded-lg border border-[#333333] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#333333] bg-[#1a1a1a]">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#F9D649]">Giai đoạn</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#F9D649]">Thời gian</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#F9D649]">Nội dung chính</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-[#F9D649]">Kinh phí (tỷ VNĐ)</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-[#F9D649]">%</th>
                </tr>
              </thead>
              <tbody>
                {phaseData.map((item, index) => (
                  <tr
                    key={index}
                    className={`border-b border-[#222222] hover:bg-[#1a1a1a] transition-colors ${
                      item.phase === "Dự phòng 5%" ? "bg-[#1a1a1a] font-semibold" : ""
                    }`}
                  >
                    <td className="px-6 py-4 text-sm text-[#F9D649]">{item.phase}</td>
                    <td className="px-6 py-4 text-sm text-[#999999]">{item.time}</td>
                    <td className="px-6 py-4 text-sm text-[#999999]">{item.content}</td>
                    <td className="px-6 py-4 text-sm text-right text-[#F9D649] font-semibold">{item.budget}</td>
                    <td className="px-6 py-4 text-sm text-right text-[#999999]">
                      {item.percentage ? `${item.percentage}%` : "-"}
                    </td>
                  </tr>
                ))}
                <tr className="bg-[#1a1a1a] font-bold">
                  <td colSpan={3} className="px-6 py-4 text-sm text-[#FFD700]">
                    TỔNG CỘNG
                  </td>
                  <td className="px-6 py-4 text-sm text-right text-[#FFD700]">{totalBudget}</td>
                  <td className="px-6 py-4 text-sm text-right text-[#FFD700]">100%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* B. Bảng Tổng hợp theo Hạng mục */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-[#F9D649]">B. Tổng hợp theo Hạng mục</h3>
        <div className="bg-[#0d0d0d] rounded-lg border border-[#333333] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#333333] bg-[#1a1a1a]">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#F9D649]">Hạng mục</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-[#F9D649]">Kinh phí (tỷ VNĐ)</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-[#F9D649]">%</th>
                </tr>
              </thead>
              <tbody>
                {/* Các hạng mục có tiểu cộng */}
                {categoryData.map((category, catIndex) => (
                  <React.Fragment key={catIndex}>
                    <tr className="border-b border-[#222222] bg-[#0d0d0d]">
                      <td className="px-6 py-3 text-sm font-bold text-[#F9D649]" colSpan={3}>
                        {category.category}
                      </td>
                    </tr>
                    {category.items.map((item, itemIndex) => (
                      <tr key={itemIndex} className="border-b border-[#1a1a1a] hover:bg-[#1a1a1a] transition-colors">
                        <td className="px-6 py-3 text-sm text-[#999999] pl-12">- {item.name}</td>
                        <td className="px-6 py-3 text-sm text-right text-[#F9D649]">{item.budget.toFixed(1)}</td>
                        <td className="px-6 py-3 text-sm text-right text-[#999999]">{item.percentage}%</td>
                      </tr>
                    ))}
                    <tr className="border-b border-[#333333] bg-[#1a1a1a]">
                      <td className="px-6 py-3 text-sm font-semibold text-[#FFD700]">Tiểu cộng</td>
                      <td className="px-6 py-3 text-sm text-right font-semibold text-[#FFD700]">
                        {category.subtotal.toFixed(1)}
                      </td>
                      <td className="px-6 py-3 text-sm text-right font-semibold text-[#FFD700]">
                        {category.subtotalPercentage}%
                      </td>
                    </tr>
                  </React.Fragment>
                ))}

                {/* Các hạng mục khác */}
                {otherCategories.map((item, index) => (
                  <tr key={index} className="border-b border-[#222222] hover:bg-[#1a1a1a] transition-colors">
                    <td className="px-6 py-4 text-sm text-[#F9D649]">{item.name}</td>
                    <td className="px-6 py-4 text-sm text-right text-[#F9D649]">{item.budget.toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm text-right text-[#999999]">{item.percentage}%</td>
                  </tr>
                ))}

                {/* Tổng cộng */}
                <tr className="bg-[#1a1a1a] font-bold">
                  <td className="px-6 py-4 text-sm text-[#FFD700]">TỔNG CỘNG</td>
                  <td className="px-6 py-4 text-sm text-right text-[#FFD700]">{totalBudget}</td>
                  <td className="px-6 py-4 text-sm text-right text-[#FFD700]">100%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* C. Nguồn Vốn Đề xuất */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-[#F9D649]">C. Nguồn Vốn Đề xuất</h3>
        <div className="bg-[#0d0d0d] rounded-lg border border-[#333333] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#333333] bg-[#1a1a1a]">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#F9D649]">Nguồn vốn</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-[#F9D649]">Số tiền (tỷ VNĐ)</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-[#F9D649]">%</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#F9D649]">Ghi chú</th>
                </tr>
              </thead>
              <tbody>
                {fundingData.map((item, index) => (
                  <tr key={index} className="border-b border-[#222222] hover:bg-[#1a1a1a] transition-colors">
                    <td className="px-6 py-4 text-sm text-[#F9D649]">{item.source}</td>
                    <td className="px-6 py-4 text-sm text-right text-[#F9D649] font-semibold">{item.amount}</td>
                    <td className="px-6 py-4 text-sm text-right text-[#999999]">{item.percentage}%</td>
                    <td className="px-6 py-4 text-sm text-[#999999]">{item.note}</td>
                  </tr>
                ))}
                <tr className="bg-[#1a1a1a] font-bold">
                  <td className="px-6 py-4 text-sm text-[#FFD700]">TỔNG</td>
                  <td className="px-6 py-4 text-sm text-right text-[#FFD700]">667</td>
                  <td className="px-6 py-4 text-sm text-right text-[#FFD700]">100%</td>
                  <td className="px-6 py-4 text-sm text-[#999999]"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Biểu đồ tóm tắt */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] rounded-lg border border-[#F9D649] border-opacity-30 p-6">
          <div className="text-[#999999] text-sm mb-2">Tổng kinh phí dự án</div>
          <div className="text-4xl font-bold text-[#F9D649] mb-1">{totalBudget}</div>
          <div className="text-[#999999] text-xs">Tỷ VNĐ</div>
        </div>

        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] rounded-lg border border-[#F9D649] border-opacity-30 p-6">
          <div className="text-[#999999] text-sm mb-2">Thời gian thực hiện</div>
          <div className="text-4xl font-bold text-[#F9D649] mb-1">24</div>
          <div className="text-[#999999] text-xs">Tháng</div>
        </div>

        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] rounded-lg border border-[#F9D649] border-opacity-30 p-6">
          <div className="text-[#999999] text-sm mb-2">Giai đoạn triển khai</div>
          <div className="text-4xl font-bold text-[#F9D649] mb-1">4</div>
          <div className="text-[#999999] text-xs">Giai đoạn</div>
        </div>
      </div>
    </div>
  )
}
