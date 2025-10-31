"use client"

import { FileText, Search, CheckCircle, Settings, Target } from "lucide-react"

export default function RiskManagementSection() {
  // Dữ liệu các rủi ro chính
  const risks = [
    {
      id: "R1",
      risk: "Chậm tiến độ do đấu thầu kéo dài",
      level: "Cao",
      impact: "Trễ 2-3 tháng",
      solution: "Chuẩn bị HSMT sớm; Song song nhiều gói thầu",
      levelColor: "text-red-500",
      levelBg: "bg-red-500/10",
    },
    {
      id: "R2",
      risk: "Thiếu nhân lực có trình độ",
      level: "Trung bình",
      impact: "Chất lượng giảm",
      solution: "Tuyển dụng sớm; Đào tạo kịp thời; Thuê chuyên gia",
      levelColor: "text-yellow-500",
      levelBg: "bg-yellow-500/10",
    },
    {
      id: "R3",
      risk: "Khó khăn tích hợp hệ thống cũ",
      level: "Cao",
      impact: "Chi phí tăng, tiến độ chậm",
      solution: "Khảo sát kỹ; Middleware linh hoạt; Dự phòng thời gian",
      levelColor: "text-red-500",
      levelBg: "bg-red-500/10",
    },
    {
      id: "R4",
      risk: "An ninh mạng bị tấn công",
      level: "Trung bình",
      impact: "Mất dữ liệu, ngừng hoạt động",
      solution: "Security by Design; Pentest thường xuyên; Backup liên tục",
      levelColor: "text-yellow-500",
      levelBg: "bg-yellow-500/10",
    },
    {
      id: "R5",
      risk: "Ngân sách không đủ",
      level: "Thấp",
      impact: "Cắt giảm phạm vi",
      solution: "Ưu tiên chức năng cốt lõi; Phân kỳ đầu tư",
      levelColor: "text-green-500",
      levelBg: "bg-green-500/10",
    },
    {
      id: "R6",
      risk: "Thay đổi lãnh đạo, chính sách",
      level: "Thấp",
      impact: "Dừng dự án",
      solution: "Cam kết dài hạn từ UBND; Pháp lý rõ ràng",
      levelColor: "text-green-500",
      levelBg: "bg-green-500/10",
    },
    {
      id: "R7",
      risk: "BIM chưa quen, kháng cự",
      level: "Trung bình",
      impact: "Không áp dụng được",
      solution: "Đào tạo kỹ; Pilot nhỏ; Khuyến khích",
      levelColor: "text-yellow-500",
      levelBg: "bg-yellow-500/10",
    },
    {
      id: "R8",
      risk: "Công nghệ lỗi thời nhanh",
      level: "Thấp",
      impact: "Đầu tư lại sớm",
      solution: "Chọn công nghệ phổ biến; Thiết kế linh hoạt dễ nâng cấp",
      levelColor: "text-green-500",
      levelBg: "bg-green-500/10",
    },
  ]

  // Quy trình quản lý thay đổi
  const changeManagementSteps = [
    {
      step: 1,
      title: "Đề xuất thay đổi",
      description: "Change Request Form",
      icon: FileText,
    },
    {
      step: 2,
      title: "Đánh giá tác động",
      description: "Impact Analysis",
      icon: Search,
    },
    {
      step: 3,
      title: "Phê duyệt",
      description: "Change Control Board",
      icon: CheckCircle,
    },
    {
      step: 4,
      title: "Triển khai thay đổi",
      description: "Implementation",
      icon: Settings,
    },
    {
      step: 5,
      title: "Kiểm tra và Đóng",
      description: "Verification & Closure",
      icon: Target,
    },
  ]

  // Thống kê rủi ro
  const riskStats = {
    high: risks.filter((r) => r.level === "Cao").length,
    medium: risks.filter((r) => r.level === "Trung bình").length,
    low: risks.filter((r) => r.level === "Thấp").length,
  }

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-gradient">Rủi ro và Giải pháp</h2>
        <p className="text-[#999999] text-sm sm:text-base">Phân tích rủi ro dự án và các biện pháp quản lý thay đổi</p>
      </div>

      {/* Thống kê rủi ro */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] rounded-lg border border-[#F9D649] border-opacity-30 p-6">
          <div className="text-[#999999] text-sm mb-2">Tổng số rủi ro</div>
          <div className="text-4xl font-bold text-[#F9D649] mb-1">{risks.length}</div>
          <div className="text-[#999999] text-xs">Đã xác định</div>
        </div>

        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] rounded-lg border border-red-500 border-opacity-30 p-6">
          <div className="text-[#999999] text-sm mb-2">Rủi ro cao</div>
          <div className="text-4xl font-bold text-red-500 mb-1">{riskStats.high}</div>
          <div className="text-[#999999] text-xs">Cần ưu tiên</div>
        </div>

        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] rounded-lg border border-yellow-500 border-opacity-30 p-6">
          <div className="text-[#999999] text-sm mb-2">Rủi ro trung bình</div>
          <div className="text-4xl font-bold text-yellow-500 mb-1">{riskStats.medium}</div>
          <div className="text-[#999999] text-xs">Cần theo dõi</div>
        </div>

        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] rounded-lg border border-green-500 border-opacity-30 p-6">
          <div className="text-[#999999] text-sm mb-2">Rủi ro thấp</div>
          <div className="text-4xl font-bold text-green-500 mb-1">{riskStats.low}</div>
          <div className="text-[#999999] text-xs">Kiểm soát được</div>
        </div>
      </div>

      {/* A. Các Rủi ro Chính */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-[#F9D649]">A. Các Rủi ro Chính</h3>
        <div className="bg-[#0d0d0d] rounded-lg border border-[#333333] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#333333] bg-[#1a1a1a]">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#F9D649] w-16">STT</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#F9D649]">Rủi ro</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-[#F9D649] w-32">Mức độ</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#F9D649]">Tác động</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#F9D649]">Giải pháp</th>
                </tr>
              </thead>
              <tbody>
                {risks.map((item, index) => (
                  <tr key={index} className="border-b border-[#222222] hover:bg-[#1a1a1a] transition-colors">
                    <td className="px-6 py-4 text-sm font-semibold text-[#F9D649]">{item.id}</td>
                    <td className="px-6 py-4 text-sm text-[#F9D649]">{item.risk}</td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${item.levelBg} ${item.levelColor}`}
                      >
                        {item.level}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#999999]">{item.impact}</td>
                    <td className="px-6 py-4 text-sm text-[#999999]">{item.solution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* B. Quản lý Thay đổi */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-[#F9D649]">B. Quản lý Thay đổi</h3>
        <p className="text-[#999999] text-sm">
          Quy trình quản lý thay đổi đảm bảo mọi thay đổi được kiểm soát chặt chẽ và có tác động tích cực
        </p>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {changeManagementSteps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connecting Line */}
              {index < changeManagementSteps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-[#F9D649] to-transparent -z-10" />
              )}

              {/* Step Card */}
              <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] rounded-lg border border-[#F9D649] border-opacity-30 p-6 hover:border-opacity-100 transition-all duration-300 h-full">
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="text-4xl mb-2 text-[#F9D649]">
                    <step.icon className="w-8 h-8 mx-auto" />
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#F9D649] flex items-center justify-center">
                    <span className="text-[#000000] font-bold text-sm">{step.step}</span>
                  </div>
                  <h4 className="text-lg font-bold text-[#F9D649]">{step.title}</h4>
                  <p className="text-sm text-[#999999]">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Chi tiết quy trình */}
        
      </div>

      {/* Risk Mitigation Strategy */}
    </div>
  )
}
