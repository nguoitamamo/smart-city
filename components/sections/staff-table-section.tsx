export default function StaffTableSection() {
  const staff = [
    {
      position: "Giám đốc PMU",
      qty: 1,
      requirement: "Thạc sĩ CNTT/Quản lý dự án, 10+ năm kinh nghiệm",
      salary: "50-70",
    },
    { position: "Phó Giám đốc (Kỹ thuật)", qty: 1, requirement: "Thạc sĩ CNTT, 8+ năm", salary: "40-50" },
    { position: "Phó Giám đốc (Hành chính)", qty: 1, requirement: "Cử nhân, 8+ năm", salary: "35-45" },
    { position: "Chuyên viên Quản lý dự án", qty: 3, requirement: "PMP, 5+ năm", salary: "25-35" },
    { position: "Chuyên viên Kỹ thuật ICT", qty: 4, requirement: "Cử nhân CNTT, 3+ năm", salary: "20-30" },
    { position: "Chuyên viên BIM", qty: 2, requirement: "Kiến trúc sư/KS Xây dựng + BIM, 3+ năm", salary: "25-35" },
    { position: "Chuyên viên Tài chính", qty: 2, requirement: "Kế toán viên, 3+ năm", salary: "15-25" },
    { position: "Chuyên viên Pháp lý", qty: 1, requirement: "Luật sư, 3+ năm", salary: "20-30" },
    { position: "Trợ lý hành chính", qty: 2, requirement: "Văn phòng, 2+ năm", salary: "10-15" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Cơ cấu Văn phòng Ban Chỉ đạo (PMU)</h2>
        <p className="text-[#999999] mb-6">Chi phí nhân sự PMU: ~40 tỷ VNĐ / 2 năm</p>
      </div>

      <div className="bg-[#1a1a1a] rounded-lg border border-[#333333] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#333333] bg-[#000000]">
                <th className="px-6 py-4 text-left text-sm font-bold text-[#F9D649]">STT</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-[#F9D649]">Vị trí</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-[#F9D649]">Số lượng</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-[#F9D649]">Yêu cầu</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-[#F9D649]">Lương (triệu/tháng)</th>
              </tr>
            </thead>
            <tbody>
              {staff.map((item, idx) => (
                <tr key={idx} className="border-b border-[#333333] hover:bg-[#0a0a0a] transition">
                  <td className="px-6 py-4 text-sm text-[#F9D649] font-medium">{idx + 1}</td>
                  <td className="px-6 py-4 text-sm text-[#F9D649] font-medium">{item.position}</td>
                  <td className="px-6 py-4 text-sm text-[#999999]">{item.qty}</td>
                  <td className="px-6 py-4 text-sm text-[#999999]">{item.requirement}</td>
                  <td className="px-6 py-4 text-sm text-[#FFD700] font-medium">{item.salary}</td>
                </tr>
              ))}
              <tr className="bg-[#0a0a0a] font-bold">
                <td colSpan={2} className="px-6 py-4 text-sm">
                  TỔNG CỘNG
                </td>
                <td className="px-6 py-4 text-sm text-[#FFD700]">17</td>
                <td colSpan={2} className="px-6 py-4 text-sm text-[#F9D649]">
                  Chi phí: ~40 tỷ/2 năm
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
