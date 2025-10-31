"use client"

import { Users, ListChecks, DollarSign, Clock, Shield, Target, Zap, Coins, Handshake, Cpu, User, Rocket, CheckCircle2, TrendingUp, AlertTriangle, Award, BarChart3, Building2 } from "lucide-react"

export default function ConclusionSection() {
  // Dữ liệu tổng kết
  const summaryItems = [
    {
      icon: Users,
      title: "Cấu trúc tổ chức rõ ràng",
      description: "17 người PMU và 60 người IOC",
    },
    {
      icon: ListChecks,
      title: "Công việc cụ thể",
      description: "Theo tuần/tháng với sản phẩm đầu ra rõ ràng",
    },
    {
      icon: DollarSign,
      title: "Kinh phí chi tiết",
      description: "667.55 tỷ VNĐ, phân bổ hợp lý",
    },
    {
      icon: Clock,
      title: "Tiến độ khả thi",
      description: "24 tháng với 10 milestones chính",
    },
    {
      icon: Shield,
      title: "Quản lý rủi ro",
      description: "Chủ động và toàn diện",
    },
  ]

  // Yếu tố thành công
  const successFactors = [
    {
      icon: Target,
      title: "Cam kết lãnh đạo",
      description: "UBND TP phải kiên định",
      color: "text-[#F9D649]",
    },
    {
      icon: Zap,
      title: "Đội ngũ mạnh",
      description: "PMU chuyên nghiệp, IOC có năng lực",
      color: "text-[#FFD700]",
    },
    {
      icon: Coins,
      title: "Ngân sách đầy đủ",
      description: "667 tỷ phải được bảo đảm",
      color: "text-[#F9D649]",
    },
    {
      icon: Handshake,
      title: "Phối hợp tốt",
      description: "15 Sở/Ban/Ngành + doanh nghiệp",
      color: "text-[#FFD700]",
    },
    {
      icon: Cpu,
      title: "Công nghệ phù hợp",
      description: "Không quá mới, không lỗi thời",
      color: "text-[#F9D649]",
    },
    {
      icon: User,
      title: "Lấy người dùng làm trung tâm",
      description: "Giải quyết vấn đề thực tế",
      color: "text-[#FFD700]",
    },
  ]

  // Khuyến nghị
  const recommendations = [
    {
      icon: Rocket,
      title: "Khởi động ngay",
      description: "Thời gian là yếu tố quan trọng",
      details: "Bắt đầu ngay từ quý tiếp theo để tận dụng tối đa nguồn lực và đà phát triển",
    },
    {
      icon: CheckCircle2,
      title: "Làm thật, không hình thức",
      description: "Tránh 'đô thị thông minh trên giấy'",
      details: "Tập trung vào kết quả thực tế, giải pháp thiết thực cho người dân",
    },
    {
      icon: TrendingUp,
      title: "Bắt đầu từ nhỏ, mở rộng dần",
      description: "Pilot thành công mới nhân rộng",
      details: "Thử nghiệm tại khu vực nhỏ trước khi triển khai toàn thành phố",
    },
    {
      icon: AlertTriangle,
      title: "Học hỏi kinh nghiệm",
      description: "Tham quan Seoul, Singapore, Shenzhen",
      details: "Nghiên cứu các mô hình thành công để tránh sai lầm và rút ngắn thời gian",
    },
    {
      icon: Award,
      title: "Xây dựng năng lực nội tại",
      description: "Không phụ thuộc hoàn toàn vào Nhà thầu",
      details: "Đào tạo đội ngũ nội bộ để chủ động vận hành và phát triển lâu dài",
    },
    {
      icon: BarChart3,
      title: "Đo lường liên tục",
      description: "KPI, Dashboard để theo dõi tiến độ",
      details: "Thiết lập hệ thống theo dõi và đánh giá hiệu quả thường xuyên",
    },
  ]

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-gradient">Kết luận</h2>
        <p className="text-[#999999] text-sm sm:text-base">Tổng kết dự án và định hướng thực hiện</p>
      </div>

      {/* A. Tổng kết */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-[#F9D649]">A. Tổng kết</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {summaryItems.map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] rounded-lg border border-[#F9D649] border-opacity-30 p-6 hover:border-opacity-100 transition-all duration-300"
            >
              <div className="text-4xl mb-3 text-[#F9D649]">
                <item.icon className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-[#F9D649] mb-2">{item.title}</h4>
              <p className="text-sm text-[#999999]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* B. Yếu tố Thành công */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-[#F9D649]">B. Yếu tố Thành công</h3>
        <div className="bg-[#0d0d0d] rounded-lg border border-[#333333] p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {successFactors.map((factor, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 rounded-lg bg-[#1a1a1a] hover:bg-[#222222] transition-colors duration-300"
              >
                <div className="text-3xl flex-shrink-0 text-[#F9D649]">
                  <factor.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h4 className={`text-lg font-bold ${factor.color} mb-1`}>{factor.title}</h4>
                  <p className="text-sm text-[#999999]">{factor.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* C. Khuyến nghị */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-[#F9D649]">C. Khuyến nghị</h3>
        <div className="space-y-4">
          {recommendations.map((rec, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] rounded-lg border border-[#F9D649] border-opacity-30 hover:border-opacity-100 transition-all duration-300 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="text-4xl flex-shrink-0 text-[#F9D649]">
                    <rec.icon size={32} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-[#F9D649] mb-2">{rec.title}</h4>
                    <p className="text-sm text-[#FFD700] mb-2">{rec.description}</p>
                    <p className="text-sm text-[#999999]">{rec.details}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lời kết */}
      <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] rounded-lg border-2 border-[#F9D649] p-8">
        <div className="text-center space-y-4">
          <div className="text-5xl mb-4 text-[#F9D649]">
            <Building2 size={48} />
          </div>
          <h3 className="text-2xl font-bold text-[#F9D649]">Hướng tới Đô thị Thông minh Bền vững</h3>
          <p className="text-[#999999] max-w-3xl mx-auto">
            Dự án Đô thị Thông minh không chỉ là việc triển khai công nghệ, mà là một cuộc cách mạng trong cách
            quản lý và phục vụ người dân. Với kế hoạch chi tiết 24 tháng, ngân sách 667.55 tỷ VNĐ và đội ngũ
            chuyên nghiệp, chúng ta hoàn toàn có thể biến tầm nhìn thành hiện thực.
          </p>
          <div className="pt-4 border-t border-[#333333] mt-6">
            <p className="text-[#F9D649] font-semibold text-lg">
              "Thành công của dự án phụ thuộc vào sự cam kết, hợp tác và quyết tâm của tất cả các bên liên quan"
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
