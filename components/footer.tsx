export default function Footer() {
  return (
    <footer className="border-t border-[#333333] bg-black mt-12 sm:mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
          <div>
            <h3 className="font-semibold mb-3 sm:mb-4 text-[#F9D649]">Ban Chỉ đạo</h3>
            <p className="text-[#999999] text-sm">Lãnh đạo bởi Chủ tịch UBND Thành phố</p>
          </div>
          <div>
            <h3 className="font-semibold mb-3 sm:mb-4 text-[#F9D649]">Văn phòng PMU</h3>
            <p className="text-[#999999] text-sm">17 chuyên viên quản lý dự án</p>
          </div>
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="font-semibold mb-3 sm:mb-4 text-[#F9D649]">Giai đoạn 1</h3>
            <p className="text-[#999999] text-sm">2025-2026: Chuẩn bị & thiết kế</p>
          </div>
        </div>
        <div className="border-t border-[#333333] pt-6 sm:pt-8 text-center text-[#999999] text-xs sm:text-sm">
          <p>© 2025 Kế hoạch Đô thị Thông minh. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  )
}
