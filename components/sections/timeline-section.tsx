"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

interface Task {
  work: string
  party: string
  product: string
  cost: number | string
  thoiGian?: string
  noiDung?: string
  nguon?: string
  khoiLuong?: string
  chiTiet?: string
  cauHinh?: string
  soLuong?: string
  donGia?: string
  thanhTien?: string
}

interface Week {
  week: string
  title: string
  tasks: Task[]
  weekCost: number | any
  hasTimeColumn?: boolean
  hasNoiDungColumn?: boolean
  hasCSDLColumns?: boolean
  hasIOCColumns?: boolean
  hasDataCenterColumns?: boolean
  hasDRColumns?: boolean
  hasModuleColumns?: boolean
  hasIntegrationColumns?: boolean
  hasTestingColumns?: boolean
  hasStaffColumns?: boolean
  hasOptimizationActivityColumns?: boolean
    type?: boolean
}

interface Month {
  monthRange: string
  monthTitle: string
  weeks: Week[]
  monthCost: number
}

interface Phase {
  phaseTitle: string
  months: Month[]
  phaseCost: number

}

export default function TimelineSection() {
  const [expandedMonths, setExpandedMonths] = useState<string[]>([])
  const [expandedWeeks, setExpandedWeeks] = useState<string[]>([])
  const [expandedPhases, setExpandedPhases] = useState<number[]>([])

  const phases: Phase[] = [
    {
      phaseTitle: "Giai đoạn 1: Tháng 1-6 - Chuẩn bị và Thiết kế",
      phaseCost: 110.5,
      months: [
        {
          monthRange: "Tháng 1-2",
          monthTitle: "KHỞI ĐỘNG DỰ ÁN",
          monthCost: 64,
          weeks: [
            {
              week: "Tuần 1-2",
              title: "Thành lập Tổ chức",
              weekCost: 3,
              hasTimeColumn: false,
              tasks: [
                {
                  work: "Quyết định thành lập Ban Chỉ đạo",
                  party: "UBND TP",
                  product: "Quyết định số XX/QĐ-UBND",
                  cost: 0,
                },
                {
                  work: "Thành lập PMU",
                  party: "Ban Chỉ đạo",
                  product: "Quyết định + Hợp đồng lao động 17 người",
                  cost: 0.5,
                },
                {
                  work: "Thuê văn phòng PMU (200m²)",
                  party: "PMU",
                  product: "Hợp đồng thuê 24 tháng",
                  cost: 1.0,
                },
                {
                  work: "Mua sắm trang thiết bị văn phòng",
                  party: "PMU",
                  product: "20 máy tính (i7, 16GB RAM), 5 máy in, Bàn ghế, tủ, phòng họp",
                  cost: 1.5,
                },
              ],
            },
            {
              week: "Tuần 3-4",
              title: "Khảo sát và Lập kế hoạch",
              weekCost: 1,
              hasTimeColumn: false,
              tasks: [
                {
                  work: "Khảo sát hiện trạng hạ tầng ICT",
                  party: "PMU + Sở TT&TT",
                  product: "Báo cáo hiện trạng (100 trang)",
                  cost: 0.5,
                },
                {
                  work: "Khảo sát nhu cầu các Sở, Ban, Ngành",
                  party: "PMU",
                  product: "Báo cáo nhu cầu (50 trang)",
                  cost: 0.3,
                },
                {
                  work: "Khảo sát thực tế 3 dự án thí điểm BIM",
                  party: "PMU + Sở XD",
                  product: "Báo cáo khả thi 3 dự án",
                  cost: 0.2,
                },
                {
                  work: "Lập Kế hoạch Tổng thể 24 tháng",
                  party: "PMU",
                  product: "Master Plan (150 trang)",
                  cost: "-",
                },
              ],
            },
            {
              week: "Tuần 5-8",
              title: "Đấu thầu Tư vấn",
              weekCost: 60,
              hasTimeColumn: false,
              tasks: [
                {
                  work: "Lập hồ sơ mời thầu Tư vấn Tổng thể",
                  party: "PMU",
                  product: "HSMT (Gói thầu 50 tỷ)",
                  cost: "-",
                },
                {
                  work: "Đấu thầu chọn Tư vấn",
                  party: "Ban Chỉ đạo",
                  product: "Hợp đồng Tư vấn (24 tháng)",
                  cost: 50.0,
                },
                {
                  work: "Lập hồ sơ mời thầu Tư vấn BIM",
                  party: "PMU + Sở XD",
                  product: "HSMT (Gói thầu 10 tỷ)",
                  cost: "-",
                },
                {
                  work: "Đấu thầu chọn Tư vấn BIM",
                  party: "Ban Chỉ đạo",
                  product: "Hợp đồng Tư vấn BIM (24 tháng)",
                  cost: 10.0,
                },
              ],
            },
          ],
        },
        {
          monthRange: "Tháng 3-4",
          monthTitle: "THIẾT KẾ TỔNG THỂ",
          monthCost: 10,
          weeks: [
            {
              week: "Công việc 1",
              title: "Dự thảo Quyết định về Đô thị Thông minh cấp TP",
              weekCost: 2,
              hasTimeColumn: true,
              type: true,
              tasks: [
                {
                  work: "Nghiên cứu các mô hình thế giới",
                  party: "Tư vấn + PMU",
                  product: "Báo cáo nghiên cứu (30 trang)",
                  cost: "-",
                  thoiGian: "2 tuần",
                },
                {
                  work: "Dự thảo Quyết định",
                  party: "Tư vấn + Nhóm Pháp lý",
                  product: "Dự thảo Quyết định (20 trang)",
                  cost: "-",
                  thoiGian: "3 tuần",
                },
                {
                  work: "Lấy ý kiến các Sở, Ban, Ngành",
                  party: "PMU",
                  product: "Báo cáo tổng hợp ý kiến",
                  cost: "-",
                  thoiGian: "2 tuần",
                },
                {
                  work: "Hoàn thiện và trình UBND",
                  party: "PMU",
                  product: "Quyết định chính thức",
                  cost: "-",
                  thoiGian: "1 tuần",
                },
              ],
            },
            {
              week: "Công việc 2",
              title: "Xây dựng Bộ Tiêu chuẩn Kỹ thuật",
              weekCost: 8,
              hasTimeColumn: true,
              hasNoiDungColumn: true,
              tasks: [
                {
                  work: "TC1: Tiêu chuẩn Kiến trúc Tổng thể",
                  noiDung: "- Kiến trúc 4 lớp (Hạ tầng, Nền tảng, Tích hợp, Ứng dụng)\n- Nguyên tắc thiết kế\n- Mô hình tham chiếu",
                  party: "Tư vấn ICT",
                  thoiGian: "4 tuần",
                  product: "Tài liệu 80 trang",
                  cost: "-",
                },
                {
                  work: "TC2: Tiêu chuẩn Dữ liệu",
                  noiDung: "- Data Model\n- Metadata Standard\n- Data Quality Rules\n- Data Governance",
                  party: "Tư vấn ICT + Sở TT&TT",
                  thoiGian: "4 tuần",
                  product: "Tài liệu 100 trang",
                  cost: "-",
                },
                {
                  work: "TC3: Tiêu chuẩn Tích hợp",
                  noiDung: "- API Standard (RESTful)\n- ESB Protocol\n- Message Format\n- Security",
                  party: "Tư vấn ICT",
                  thoiGian: "3 tuần",
                  product: "Tài liệu 60 trang",
                  cost: "-",
                },
                {
                  work: "TC4: Tiêu chuẩn BIM",
                  noiDung: "- BIM LOD Definition\n- BIM Execution Plan Template\n- Naming Convention\n- File Format (IFC, BCF)",
                  party: "Tư vấn BIM + Sở XD",
                  thoiGian: "4 tuần",
                  product: "Tài liệu 120 trang",
                  cost: "-",
                },
                {
                  work: "TC5: Tiêu chuẩn An toàn An ninh",
                  noiDung: "- Security by Design\n- Zero-Trust Framework\n- Encryption Standard\n- Incident Response",
                  party: "Tư vấn ICT + Công an",
                  thoiGian: "3 tuần",
                  product: "Tài liệu 70 trang",
                  cost: "-",
                },
              ],
            },
          ],
        },
        {
          monthRange: "Tháng 5-6",
          monthTitle: "THIẾT KẾ BIM VÀ CHUẨN BỊ DỮ LIỆU",
          monthCost: 36.5,
          weeks: [
            {
              week: "A. Xây dựng BIM Execution Plan (BEP)",
              title: "Xây dựng BIM Execution Plan (BEP)",
              weekCost: 0,
              hasTimeColumn: false,
              type: true,
              tasks: [
                {
                  work: "A. Xây dựng BIM Execution Plan (BEP)\nSản phẩm: BIM Execution Plan cho mỗi dự án (150 trang/dự án)\nPHẦN 1-8: Thông tin dự án; Mục tiêu & Phạm vi; Tổ chức & Vai trò; Tiêu chuẩn BIM;\nQuy trình BIM; Hạ tầng kỹ thuật; Lịch trình & Milestone; Quản lý chất lượng; Phụ lục.",
                  party: "",
                  product: "",
                  cost: "-",
                },
              ],
            },
            {
              week: "Xây dựng CSDL Nền",
              title: "Xây dựng Cơ sở Dữ liệu Nền",
              weekCost: 30.5,
              hasTimeColumn: true,
              hasCSDLColumns: true,
              tasks: [
                {
                  work: "Dữ liệu GIS - Bản đồ địa chính",
                  nguon: "Sở TN&MT",
                  khoiLuong: "500 km²",
                  party: "Sở TN&MT + Đơn vị số hóa",
                  thoiGian: "2 tháng",
                  product: "",
                  cost: 5,
                },
                {
                  work: "Dữ liệu GIS - Bản đồ quy hoạch",
                  nguon: "Sở XD",
                  khoiLuong: "200 bản vẽ",
                  party: "Sở XD + Đơn vị số hóa",
                  thoiGian: "2 tháng",
                  product: "",
                  cost: 3,
                },
                {
                  work: "Dữ liệu GIS - Bản đồ giao thông",
                  nguon: "Sở GTVT",
                  khoiLuong: "2,000 km đường",
                  party: "Sở GTVT + Đơn vị số hóa",
                  thoiGian: "2 tháng",
                  product: "",
                  cost: 4,
                },
                {
                  work: "Dữ liệu GIS - Hạ tầng kỹ thuật",
                  nguon: "Các Công ty Điện, Nước, Thoát nước",
                  khoiLuong: "5,000 km mạng lưới",
                  party: "Các Công ty + Đơn vị số hóa",
                  thoiGian: "3 tháng",
                  product: "",
                  cost: 10,
                },
                {
                  work: "Dữ liệu Hành chính - Dân cư",
                  nguon: "Công an TP",
                  khoiLuong: "10 triệu hồ sơ",
                  party: "Công an + Nhà thầu CNTT",
                  thoiGian: "2 tháng",
                  product: "",
                  cost: 2,
                },
                {
                  work: "Dữ liệu Hành chính - Hộ kinh doanh",
                  nguon: "Sở KH&ĐT",
                  khoiLuong: "500,000 hồ sơ",
                  party: "Sở KH&ĐT + Nhà thầu CNTT",
                  thoiGian: "1 tháng",
                  product: "",
                  cost: 1,
                },
                {
                  work: "Dữ liệu Hành chính - Doanh nghiệp",
                  nguon: "Sở KH&ĐT",
                  khoiLuong: "100,000 hồ sơ",
                  party: "Sở KH&ĐT + Nhà thầu CNTT",
                  thoiGian: "1 tháng",
                  product: "",
                  cost: 0.5,
                },
                {
                  work: "Tài sản công - Công trình công cộng",
                  nguon: "Sở XD",
                  khoiLuong: "5,000 công trình",
                  party: "Sở XD + Đơn vị khảo sát",
                  thoiGian: "3 tháng",
                  product: "",
                  cost: 8,
                },
                {
                  work: "Tài sản công - Trường học",
                  nguon: "Sở GD&ĐT",
                  khoiLuong: "1,200 trường",
                  party: "Sở GD&ĐT + Đơn vị khảo sát",
                  thoiGian: "1 tháng",
                  product: "",
                  cost: 2,
                },
                {
                  work: "Tài sản công - Bệnh viện",
                  nguon: "Sở Y tế",
                  khoiLuong: "150 bệnh viện",
                  party: "Sở Y tế + Đơn vị khảo sát",
                  thoiGian: "1 tháng",
                  product: "",
                  cost: 1,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      phaseTitle: "Giai đoạn 2: Tháng 7-12 - Triển khai và Thí điểm",
      phaseCost: 314.3,
      months: [
        {
          monthRange: "Tháng 7-10",
          monthTitle: "XÂY DỰNG HẠ TẦNG IOC & DATA CENTER",
          monthCost: 154.3,
          weeks: [
            {
              week: "Công việc 7",
              title: "Xây dựng Trung tâm IOC",
              weekCost: 20.3,
              hasTimeColumn: true,
              hasIOCColumns: true,
              tasks: [
                {
                  work: "Thuê văn phòng",
                  chiTiet: "300m², vị trí trung tâm, tầng cao",
                  party: "Chủ đầu tư",
                  thoiGian: "1 tuần",
                  product: "",
                  cost: 1.5,
                },
                {
                  work: "Thiết kế nội thất",
                  chiTiet: "Theo bản vẽ thiết kế",
                  party: "Công ty Thiết kế",
                  thoiGian: "2 tuần",
                  product: "",
                  cost: 0.5,
                },
                {
                  work: "Thi công cải tạo",
                  chiTiet: "Vách thạch cao, sàn nâng, trần, điện, điều hòa",
                  party: "Công ty Xây dựng",
                  thoiGian: "6 tuần",
                  product: "",
                  cost: 5.0,
                },
                {
                  work: "UPS 200 kVA",
                  chiTiet: "Online, backup 30 phút",
                  party: "Nhà cung cấp UPS",
                  thoiGian: "2 tuần",
                  product: "",
                  cost: 3.0,
                },
                {
                  work: "Máy phát điện 250 kVA",
                  chiTiet: "Dự phòng, ATS",
                  party: "Nhà cung cấp Genset",
                  thoiGian: "2 tuần",
                  product: "",
                  cost: 2.5,
                },
                {
                  work: "Điều hòa chính xác",
                  chiTiet: "2 bộ, 50 kW",
                  party: "Nhà cung cấp PAC",
                  thoiGian: "2 tuần",
                  product: "",
                  cost: 4.0,
                },
                {
                  work: "Kiểm soát ra vào",
                  chiTiet: "Card, vân tay, camera",
                  party: "Access Control",
                  thoiGian: "2 tuần",
                  product: "",
                  cost: 1.0,
                },
                {
                  work: "Camera giám sát",
                  chiTiet: "20 camera IP, 4MP",
                  party: "Nhà cung cấp Camera",
                  thoiGian: "2 tuần",
                  product: "",
                  cost: 0.8,
                },
                {
                  work: "Báo cháy tự động",
                  chiTiet: "FM-200",
                  party: "Nhà cung cấp PCCC",
                  thoiGian: "2 tuần",
                  product: "",
                  cost: 2.0,
                },
              ],
            },
            {
              week: "Công việc 8",
              title: "Lắp đặt Hệ thống Video Wall",
              weekCost: 20.0,
              hasTimeColumn: true,
              hasIOCColumns: true,
              tasks: [
                {
                  work: "Màn hình chính",
                  chiTiet: "6m x 3m (18m²), Pixel Pitch 1.5mm, 4K",
                  party: "Samsung/LG/Leyard",
                  thoiGian: "2 tuần",
                  product: "",
                  cost: 8.0,
                },
                {
                  work: "Khung giá đỡ",
                  chiTiet: "Thép, 500kg",
                  party: "",
                  thoiGian: "1 tuần",
                  product: "",
                  cost: 0.5,
                },
                {
                  work: "Video Processor",
                  chiTiet: "Barco ImagePRO-4K, 16 inputs",
                  party: "Barco",
                  thoiGian: "1 tuần",
                  product: "",
                  cost: 3.0,
                },
                {
                  work: "Video Matrix",
                  chiTiet: "32x32, HDMI/SDI",
                  party: "Crestron",
                  thoiGian: "1 tuần",
                  product: "",
                  cost: 2.0,
                },
                {
                  work: "Điều khiển trung tâm",
                  chiTiet: "Crestron CP4, touch panel",
                  party: "Crestron",
                  thoiGian: "1 tuần",
                  product: "",
                  cost: 1.5,
                },
                {
                  work: "Phần mềm quản lý",
                  chiTiet: "Custom dashboard",
                  party: "Nhà thầu SW",
                  thoiGian: "4 tuần",
                  product: "",
                  cost: 2.0,
                },
                {
                  work: "Lắp đặt & Tích hợp",
                  chiTiet: "",
                  party: "Nhà thầu tích hợp",
                  thoiGian: "2 tuần",
                  product: "",
                  cost: 3.0,
                },
              ],
            },
            {
              week: "Công việc 9",
              title: "Xây dựng Data Center",
              weekCost: 89.0,
              hasTimeColumn: false,
              hasDataCenterColumns: true,
              tasks: [
                {
                  work: "Dell PowerEdge R750",
                  cauHinh: "2x Xeon Gold 6330 (56 cores), 512GB RAM, 4x1.92TB SSD",
                  soLuong: "20",
                  donGia: "1.2",
                  thanhTien: "24.0",
                  party: "",
                  product: "",
                  cost: "",
                },
                {
                  work: "Dell EMC PowerStore 500T",
                  cauHinh: "100TB Raw, All-Flash, Dual Controller",
                  soLuong: "1",
                  donGia: "15.0",
                  thanhTien: "15.0",
                  party: "",
                  product: "",
                  cost: "",
                },
                {
                  work: "Cisco Nexus 9300 (Core)",
                  cauHinh: "48 x 40GbE, Redundant",
                  soLuong: "2",
                  donGia: "3.0",
                  thanhTien: "6.0",
                  party: "",
                  product: "",
                  cost: "",
                },
                {
                  work: "Cisco Catalyst 9300 (Access)",
                  cauHinh: "48 x 10GbE",
                  soLuong: "10",
                  donGia: "0.5",
                  thanhTien: "5.0",
                  party: "",
                  product: "",
                  cost: "",
                },
                {
                  work: "Palo Alto PA-5220",
                  cauHinh: "Firewall, IPS, 20 Gbps throughput",
                  soLuong: "2",
                  donGia: "4.0",
                  thanhTien: "8.0",
                  party: "",
                  product: "",
                  cost: "",
                },
                {
                  work: "F5 BIG-IP i4800",
                  cauHinh: "Load Balancer, 40 Gbps",
                  soLuong: "2",
                  donGia: "3.5",
                  thanhTien: "7.0",
                  party: "",
                  product: "",
                  cost: "",
                },
                {
                  work: "Veeam Backup & Replication",
                  cauHinh: "Enterprise Plus, 200TB",
                  soLuong: "1",
                  donGia: "2.0",
                  thanhTien: "2.0",
                  party: "",
                  product: "",
                  cost: "",
                },
                {
                  work: "Backup Storage",
                  cauHinh: "200TB Disk Array",
                  soLuong: "1",
                  donGia: "5.0",
                  thanhTien: "5.0",
                  party: "",
                  product: "",
                  cost: "",
                },
                {
                  work: "Zabbix Enterprise",
                  cauHinh: "Monitoring Platform",
                  soLuong: "1",
                  donGia: "0.5",
                  thanhTien: "0.5",
                  party: "",
                  product: "",
                  cost: "",
                },
                {
                  work: "Splunk Enterprise",
                  cauHinh: "SIEM, Log Management",
                  soLuong: "1",
                  donGia: "1.5",
                  thanhTien: "1.5",
                  party: "",
                  product: "",
                  cost: "",
                },
                {
                  work: "Cài đặt và Cấu hình",
                  cauHinh: "",
                  soLuong: "",
                  donGia: "",
                  thanhTien: "10.0",
                  party: "",
                  product: "",
                  cost: "",
                },
                {
                  work: "Bảo hành 3 năm",
                  cauHinh: "",
                  soLuong: "",
                  donGia: "",
                  thanhTien: "5.0",
                  party: "",
                  product: "",
                  cost: "",
                },
              ],
            },
            {
              week: "Công việc 10",
              title: "Triển khai DR Site",
              weekCost: 25.0,
              hasTimeColumn: false,
              hasDRColumns: true,
              tasks: [
                {
                  work: "DR Server (50% capacity)",
                  party: "",
                  product: "10 x Dell R750 – cách Site chính 50km",
                  cost: 12.0,
                },
                {
                  work: "DR Storage",
                  party: "",
                  product: "50TB – cách Site chính 50km",
                  cost: 8.0,
                },
                {
                  work: "DR Network",
                  party: "",
                  product: "Firewall, Switch – cách Site chính 50km",
                  cost: 3.0,
                },
                {
                  work: "Kết nối Site chính - DR",
                  party: "",
                  product: "Dedicated line 10 Gbps – ISP (24 tháng)",
                  cost: 2.0,
                },
              ],
            },
          ],
        },
        {
          monthRange: "Tháng 11-12",
          monthTitle: "TRIỂN KHAI PHẦN MỀM VÀ THÍ ĐIỂM",
          monthCost: 160.0,
          weeks: [
            {
              week: "Công việc 11",
              title: "Triển khai IOC Platform",
              weekCost: 65.0,
              hasTimeColumn: true,
              hasModuleColumns: true,
              tasks: [
                {
                  work: "API Gateway",
                  party: "",
                  product: "Kong Enterprise",
                  cost: 3.0,
                  thoiGian: "4 tuần",
                },
                {
                  work: "ESB",
                  party: "",
                  product: "Apache ServiceMix",
                  cost: 2.0,
                  thoiGian: "4 tuần",
                },
                {
                  work: "ETL",
                  party: "",
                  product: "Talend Data Integration",
                  cost: 5.0,
                  thoiGian: "6 tuần",
                },
                {
                  work: "PostgreSQL Cluster",
                  party: "",
                  product: "PostgreSQL 14, 3 nodes",
                  cost: 2.0,
                  thoiGian: "3 tuần",
                },
                {
                  work: "MongoDB Sharded Cluster",
                  party: "",
                  product: "MongoDB 6.0, 3 shards",
                  cost: 2.0,
                  thoiGian: "3 tuần",
                },
                {
                  work: "InfluxDB",
                  party: "",
                  product: "Time-series DB",
                  cost: 1.0,
                  thoiGian: "2 tuần",
                },
                {
                  work: "Hadoop HDFS",
                  party: "",
                  product: "Data Lake, 100TB",
                  cost: 5.0,
                  thoiGian: "4 tuần",
                },
                {
                  work: "Kafka + Spark Streaming",
                  party: "",
                  product: "Realtime analytics",
                  cost: 8.0,
                  thoiGian: "6 tuần",
                },
                {
                  work: "Apache Spark",
                  party: "",
                  product: "Batch processing",
                  cost: 4.0,
                  thoiGian: "4 tuần",
                },
                {
                  work: "Apache Druid",
                  party: "",
                  product: "OLAP",
                  cost: 3.0,
                  thoiGian: "4 tuần",
                },
                {
                  work: "Grafana Dashboards",
                  party: "",
                  product: "10 dashboards",
                  cost: 5.0,
                  thoiGian: "6 tuần",
                },
                {
                  work: "Custom React App",
                  party: "",
                  product: "Frontend",
                  cost: 10.0,
                  thoiGian: "8 tuần",
                },
                {
                  work: "QGIS Server + Mapbox",
                  party: "",
                  product: "GIS Platform",
                  cost: 8.0,
                  thoiGian: "6 tuần",
                },
                {
                  work: "Testing & Integration",
                  party: "",
                  product: "",
                  cost: 7.0,
                  thoiGian: "4 tuần",
                },
              ],
            },
            {
              week: "Công việc 12",
              title: "Phát triển 8 Module Chức năng IOC",
              weekCost: 95.0,
              hasTimeColumn: true,
              hasModuleColumns: true,
              tasks: [
                {
                  work: "M01: Giám sát Tổng hợp",
                  party: "",
                  product: "Dashboard tổng quan, KPI realtime",
                  cost: 8.0,
                  thoiGian: "8 tuần",
                },
                {
                  work: "M02: Giao thông Thông minh",
                  party: "",
                  product: "Giám sát camera, phân tích lưu lượng, phát hiện sự cố, điều khiển đèn",
                  cost: 15.0,
                  thoiGian: "10 tuần",
                },
                {
                  work: "M03: Môi trường",
                  party: "",
                  product: "AQI, nước, cảnh báo ô nhiễm",
                  cost: 10.0,
                  thoiGian: "8 tuần",
                },
                {
                  work: "M04: An ninh An toàn",
                  party: "",
                  product: "Tích hợp camera, phát hiện bất thường, quản lý tuần tra",
                  cost: 12.0,
                  thoiGian: "10 tuần",
                },
                {
                  work: "M05: Hạ tầng Kỹ thuật",
                  party: "",
                  product: "Điện, nước, thoát nước, bảo trì",
                  cost: 13.0,
                  thoiGian: "10 tuần",
                },
                {
                  work: "M06: Ứng phó Sự cố",
                  party: "",
                  product: "Tiếp nhận 911, điều phối cứu hộ, realtime",
                  cost: 10.0,
                  thoiGian: "8 tuần",
                },
                {
                  work: "M07: Báo cáo Phân tích",
                  party: "",
                  product: "Report Builder, BI, AI Prediction",
                  cost: 12.0,
                  thoiGian: "10 tuần",
                },
                {
                  work: "M08: Quản trị Hệ thống",
                  party: "",
                  product: "User, Access, Audit Log, Monitoring",
                  cost: 5.0,
                  thoiGian: "6 tuần",
                },
                {
                  work: "Testing & Integration",
                  party: "",
                  product: "",
                  cost: 10.0,
                  thoiGian: "4 tuần",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      phaseTitle: "Giai đoạn 3: Tháng 13-18 - Tích hợp và Testing",
      phaseCost: 64.0,
      months: [
        {
          monthRange: "Tháng 13-14",
          monthTitle: "TÍCH HỢP IOC VỚI HỆ THỐNG HIỆN CÓ",
          monthCost: 54.0,
          weeks: [
            {
              week: "Công việc 15",
              title: "Tích hợp IOC với Hệ thống Hiện có",
              weekCost: 36.0,
              hasTimeColumn: true,
              hasIntegrationColumns: true,
              tasks: [
                {
                  work: "Hệ thống Một cửa điện tử",
                  party: "Văn phòng UBND",
                  product: "API RESTful",
                  chiTiet: "API RESTful",
                  cost: 1.0,
                  thoiGian: "2 tuần",
                },
                {
                  work: "Hệ thống Quản lý đất đai",
                  party: "Sở TN&MT",
                  product: "Database Integration",
                  chiTiet: "Database Integration",
                  cost: 2.0,
                  thoiGian: "3 tuần",
                },
                {
                  work: "Hệ thống Camera giao thông",
                  party: "Sở GTVT",
                  product: "Video Streaming (RTSP)",
                  chiTiet: "Video Streaming (RTSP)",
                  cost: 3.0,
                  thoiGian: "4 tuần",
                },
                {
                  work: "Hệ thống Đèn tín hiệu",
                  party: "Sở GTVT",
                  product: "API + MQTT",
                  chiTiet: "API + MQTT",
                  cost: 2.5,
                  thoiGian: "3 tuần",
                },
                {
                  work: "Giám sát môi trường",
                  party: "Sở TN&MT",
                  product: "IoT Platform (MQTT)",
                  chiTiet: "IoT Platform (MQTT)",
                  cost: 1.5,
                  thoiGian: "2 tuần",
                },
                {
                  work: "Hệ thống 911",
                  party: "Công an TP",
                  product: "API + WebSocket",
                  chiTiet: "API + WebSocket",
                  cost: 3.0,
                  thoiGian: "4 tuần",
                },
                {
                  work: "Camera an ninh",
                  party: "Công an TP",
                  product: "Video Streaming",
                  chiTiet: "Video Streaming",
                  cost: 3.0,
                  thoiGian: "4 tuần",
                },
                {
                  work: "Quản lý điện",
                  party: "Công ty Điện lực",
                  product: "SCADA Integration",
                  chiTiet: "SCADA Integration",
                  cost: 4.0,
                  thoiGian: "4 tuần",
                },
                {
                  work: "Quản lý nước",
                  party: "Công ty Cấp nước",
                  product: "SCADA Integration",
                  chiTiet: "SCADA Integration",
                  cost: 4.0,
                  thoiGian: "4 tuần",
                },
                {
                  work: "Y tế",
                  party: "Sở Y tế",
                  product: "HL7 Integration",
                  chiTiet: "HL7 Integration",
                  cost: 2.0,
                  thoiGian: "3 tuần",
                },
                {
                  work: "Giáo dục",
                  party: "Sở GD&ĐT",
                  product: "API RESTful",
                  chiTiet: "API RESTful",
                  cost: 1.0,
                  thoiGian: "2 tuần",
                },
                {
                  work: "Dân cư",
                  party: "Công an TP",
                  product: "Database Integration",
                  chiTiet: "Database Integration",
                  cost: 2.0,
                  thoiGian: "3 tuần",
                },
                {
                  work: "Thuế",
                  party: "Cục Thuế",
                  product: "API RESTful",
                  chiTiet: "API RESTful",
                  cost: 1.5,
                  thoiGian: "2 tuần",
                },
                {
                  work: "Tài chính",
                  party: "Sở Tài chính",
                  product: "Database Integration",
                  chiTiet: "Database Integration",
                  cost: 1.0,
                  thoiGian: "2 tuần",
                },
                {
                  work: "Báo cáo thống kê",
                  party: "Cục Thống kê",
                  product: "ETL",
                  chiTiet: "ETL",
                  cost: 1.0,
                  thoiGian: "2 tuần",
                },
                {
                  work: "Testing Integration",
                  party: "",
                  product: "",
                  chiTiet: "",
                  cost: 3.5,
                  thoiGian: "4 tuần",
                },
              ],
            },
            {
              week: "Công việc 16",
              title: "Tích hợp BIM-GIS",
              weekCost: 18.0,
              hasTimeColumn: true,
              hasModuleColumns: true,
              tasks: [
                {
                  work: "Chuyển đổi BIM → GIS",
                  party: "",
                  product: "FME Desktop, IFC → CityGML",
                  cost: 2.0,
                  thoiGian: "4 tuần",
                },
                {
                  work: "Xây dựng 3D City Model",
                  party: "",
                  product: "CesiumJS, 3D Tiles",
                  cost: 5.0,
                  thoiGian: "6 tuần",
                },
                {
                  work: "Web GIS Platform",
                  party: "",
                  product: "Mapbox GL JS + Custom Backend",
                  cost: 6.0,
                  thoiGian: "6 tuần",
                },
                {
                  work: "Mobile GIS App",
                  party: "",
                  product: "React Native (iOS + Android)",
                  cost: 4.0,
                  thoiGian: "6 tuần",
                },
                {
                  work: "Testing & Deployment",
                  party: "",
                  product: "",
                  cost: 1.0,
                  thoiGian: "2 tuần",
                },
              ],
            },
          ],
        },
        {
          monthRange: "Tháng 15-16",
          monthTitle: "TESTING VÀ ĐÁNH GIÁ",
          monthCost: 10.0,
          weeks: [
            {
              week: "Công việc 17-18",
              title: "Testing và Nghiệm thu",
              weekCost: 10.0,
              hasTimeColumn: true,
              hasTestingColumns: true,
              tasks: [
                {
                  work: "Functional Testing",
                  party: "",
                  product: "8 modules IOC",
                  cost: 2.0,
                  thoiGian: "4 tuần",
                },
                {
                  work: "Integration Testing",
                  party: "",
                  product: "15 hệ thống tích hợp",
                  cost: 1.5,
                  thoiGian: "3 tuần",
                },
                {
                  work: "Performance Testing",
                  party: "",
                  product: "Load/Stress test",
                  cost: 2.0,
                  thoiGian: "2 tuần",
                },
                {
                  work: "Security Testing",
                  party: "",
                  product: "Pentest, Vulnerability scan",
                  cost: 3.0,
                  thoiGian: "2 tuần",
                },
                {
                  work: "UAT",
                  party: "",
                  product: "End-users 10 Sở/Ban/Ngành",
                  cost: 1.0,
                  thoiGian: "4 tuần",
                },
                {
                  work: "BIM Quality Check",
                  party: "",
                  product: "3 dự án BIM",
                  cost: 0.5,
                  thoiGian: "2 tuần",
                },
                {
                  work: "Nghiệm thu – chuẩn bị tài liệu",
                  party: "",
                  product: "Chuẩn bị tài liệu",
                  cost: 0.5,
                  thoiGian: "2 tuần",
                },
                {
                  work: "Nghiệm thu – các cấp",
                  party: "",
                  product: "PMU/BCĐ/UBND",
                  cost: 1.5,
                  thoiGian: "3 tuần",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      phaseTitle: "Giai đoạn 4: Tháng 19-24 - Tối ưu và Mở rộng",
      phaseCost: 39.3,
      months: [
        {
          monthRange: "Tháng 19-21",
          monthTitle: "VẬN HÀNH CHÍNH THỨC",
          monthCost: 0,
          weeks: [
            {
              week: "Công việc 22",
              title: "Vận hành Chính thức - Nhân sự IOC",
              weekCost: `Chi phí vận hành 6 tháng: 17.3 tỷ VNĐ (nhân sự, điện nước, ISP, bảo trì, license, khác...) - 24`,
              hasStaffColumns: true,
              tasks: [
                {
                  work: "Ban Giám đốc",
                  party: "Giám đốc IOC",
                  product: "1",
                  cost: 70,
                },
                {
                  work: "Ban Giám đốc",
                  party: "Phó Giám đốc (Kỹ thuật)",
                  product: "1",
                  cost: 60,
                },
                {
                  work: "Ban Giám đốc",
                  party: "Phó Giám đốc (Vận hành)",
                  product: "1",
                  cost: 60,
                },
                {
                  work: "Phòng Giám sát",
                  party: "Trưởng phòng",
                  product: "1",
                  cost: 50,
                },
                {
                  work: "Phòng Giám sát",
                  party: "Giám sát viên (3 ca)",
                  product: "15",
                  cost: 25,
                },
                {
                  work: "Phòng Phân tích",
                  party: "Trưởng phòng",
                  product: "1",
                  cost: 50,
                },
                {
                  work: "Phòng Phân tích",
                  party: "Data Analyst",
                  product: "8",
                  cost: 30,
                },
                {
                  work: "Phòng Kỹ thuật",
                  party: "Trưởng phòng",
                  product: "1",
                  cost: 50,
                },
                {
                  work: "Phòng Kỹ thuật",
                  party: "Kỹ sư IT (Network, Server, Security)",
                  product: "12",
                  cost: 30,
                },
                {
                  work: "Phòng Kỹ thuật",
                  party: "Kỹ sư BIM",
                  product: "3",
                  cost: 35,
                },
                {
                  work: "Phòng Hỗ trợ",
                  party: "Trưởng phòng",
                  product: "1",
                  cost: 40,
                },
                {
                  work: "Phòng Hỗ trợ",
                  party: "Helpdesk",
                  product: "10",
                  cost: 15,
                },
                {
                  work: "Phòng Hành chính",
                  party: "Trưởng phòng",
                  product: "1",
                  cost: 40,
                },
                {
                  work: "Phòng Hành chính",
                  party: "Nhân viên",
                  product: "4",
                  cost: 15,
                },
              ],
            },
          ],
        },
        {
          monthRange: "Tháng 22-24",
          monthTitle: "TỐI ƯU HÓA VÀ MỞ RỘNG",
          monthCost: 22.0,
          weeks: [
            {
              week: "Công việc 23-24",
              title: "Tối ưu hóa và Mở rộng Chức năng",
              weekCost: 22.0,
              hasOptimizationActivityColumns: true,
              tasks: [
                {
                  work: "Performance Tuning",
                  party: "",
                  product: "Phân tích bottleneck",
                  cost: 1.0,
                  thoiGian: "2 tuần",
                },
                {
                  work: "Tối ưu Database",
                  party: "",
                  product: "Indexing, Query",
                  cost: 0.5,
                  thoiGian: "2 tuần",
                },
                {
                  work: "Tối ưu API",
                  party: "",
                  product: "Caching, Load balancing",
                  cost: 0.5,
                  thoiGian: "2 tuần",
                },
                {
                  work: "Tối ưu Frontend",
                  party: "",
                  product: "Lazy loading, CDN",
                  cost: 0.3,
                  thoiGian: "2 tuần",
                },
                {
                  work: "Nâng cấp phần cứng",
                  party: "",
                  product: "Theo nhu cầu",
                  cost: 2.0,
                  thoiGian: "2 tuần",
                },
                {
                  work: "AI/ML Prediction",
                  party: "",
                  product: "Dự báo giao thông, sự cố",
                  cost: 8.0,
                  thoiGian: "8 tuần",
                },
                {
                  work: "Chatbot hỗ trợ",
                  party: "",
                  product: "Hỏi đáp cho dân",
                  cost: 5.0,
                  thoiGian: "6 tuần",
                },
                {
                  work: "Mobile App for Citizens",
                  party: "",
                  product: "iOS + Android",
                  cost: 6.0,
                  thoiGian: "8 tuần",
                },
                {
                  work: "Dashboard for Leaders",
                  party: "",
                  product: "Dành cho Lãnh đạo",
                  cost: 3.0,
                  thoiGian: "4 tuần",
                },
              ],
            },
          ],
        },
      ],
    },
  ]

  const togglePhase = (phaseIdx: number) => {
    setExpandedPhases((prev) =>
      prev.includes(phaseIdx) ? prev.filter((p) => p !== phaseIdx) : [...prev, phaseIdx],
    )
  }

  const toggleMonth = (monthRange: string) => {
    setExpandedMonths((prev) =>
      prev.includes(monthRange) ? prev.filter((m) => m !== monthRange) : [...prev, monthRange],
    )
  }

  const toggleWeek = (weekId: string) => {
    setExpandedWeeks((prev) => (prev.includes(weekId) ? prev.filter((w) => w !== weekId) : [...prev, weekId]))
  }

  const getWeekId = (monthRange: string, week: string) => `${monthRange}-${week}`

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-gradient">Kế hoạch Chi tiết Dự án</h2>
        <p className="text-[#999999] text-sm sm:text-base">Hiển thị chi tiết theo giai đoạn, tháng, tuần và công việc</p>
      </div>

      <div className="space-y-6">
        {phases.map((phase, phaseIdx) => {
          const isExpandedPhase = expandedPhases.includes(phaseIdx)
          return (
            <div key={phaseIdx} className="space-y-6">
              {/* Phase Header - Click to expand */}
              <div
                onClick={() => togglePhase(phaseIdx)}
                className="bg-gradient-to-r from-[#1a1a1a] to-[#0d0d0d] rounded-lg border border-[#F9D649] border-opacity-30 p-6 animate-fade-in-up cursor-pointer hover:border-opacity-60 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="text-[#F9D649]">
                      <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isExpandedPhase ? "rotate-180" : ""}`} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-[#F9D649] mb-1">{phase.phaseTitle}</h3>
                      <p className="text-[#999999] text-sm">Tổng kinh phí: {phase.phaseCost} tỷ VNĐ</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-bold text-[#F9D649]">{phase.phaseCost}</div>
                    <div className="text-[#999999] text-xs mt-1">Tỷ VNĐ</div>
                  </div>
                </div>
              </div>

              {/* Months - Collapsible */}
              {isExpandedPhase && (
                <div className="space-y-4 pl-4 animate-fade-in-up">
                  {phase.months.map((month, monthIdx) => {
                    const isExpandedMonth = expandedMonths.includes(month.monthRange)
                    return (
                      <div
                        key={monthIdx}
                        className="border-l-4 border-[#F9D649] border-opacity-40 hover:border-opacity-100 transition-all duration-300"
                      >
                        {/* Month Header - Click to expand */}
                        <div
                          onClick={() => toggleMonth(month.monthRange)}
                          className="bg-[#1a1a1a] hover:bg-[#222222] rounded-lg border border-[#333333] p-5 cursor-pointer transition-all duration-300 group hover:border-[#F9D649] hover:border-opacity-40 animate-fade-in-up"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <div className="text-[#F9D649]">
                                  <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isExpandedMonth ? "rotate-180" : ""}`} />
                                </div>
                                <h4 className="text-lg font-bold text-[#F9D649]">{month.monthRange}</h4>
                                <span className="text-sm text-[#999999] bg-[#000000] px-3 py-1 rounded">
                                  {month.monthTitle}
                                </span>
                              </div>
                            </div>
                            <div className="text-right">
                              {month.monthCost !== 0 && (
                                <>
                                  <div className="text-xl font-bold text-[#F9D649]">{month.monthCost} tỷ</div>
                                  <p className="text-xs text-[#999999]">Chi phí tháng</p>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Week Details - Collapsible */}
                        {isExpandedMonth && (
                          <div className="mt-3 space-y-3 pl-6 animate-fade-in-up">
                            {month.weeks.map((week, weekIdx) => {
                              const weekId = getWeekId(month.monthRange, week.week)
                              const isExpandedWeek = expandedWeeks.includes(weekId)
                              return (
                                <div key={weekIdx} className="space-y-2">
                                  {/* Week Header */}
                                  <div
                                    onClick={() => toggleWeek(weekId)}
                                    className="bg-[#0d0d0d] hover:bg-[#1a1a1a] border border-[#444444] hover:border-[#F9D649] hover:border-opacity-40 rounded-lg p-4 cursor-pointer transition-all duration-300 group animate-fade-in-up"
                                  >
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-3 flex-1">
                                        <div className="text-[#FFD700]">
                                          <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isExpandedWeek ? "rotate-180" : ""}`} />
                                        </div>
                                        <div>
                                          <p className="text-sm font-semibold text-[#FFD700]">{week.week}</p>
                                          <p className="text-xs text-[#999999]">{week.title}</p>
                                        </div>
                                      </div>
                                      <div className="text-right">
                                        {week.weekCost !== 0 && <p className="text-sm font-bold text-[#F9D649]">{week.weekCost} tỷ</p>}
                                      </div>
                                    </div>
                                  </div>

                                  {/* Week Tasks - Table View */}
                                  {isExpandedWeek && (
                                    <div className="animate-fade-in-up bg-[#000000] rounded-lg border border-[#333333] overflow-hidden">
                                      <div className="overflow-x-auto">
                                        <table className="w-full">
                                          <thead>
                                            <tr className="border-b border-[#333333] bg-[#0d0d0d]">
                                              {week.hasIntegrationColumns ? (
                                                <>
                                                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">
                                                    Hệ thống
                                                  </th>
                                                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">
                                                    Phương thức tích hợp
                                                  </th>
                                                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">
                                                    Đơn vị quản lý
                                                  </th>
                                                </>
                                              ) : (
                                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">
                                                  {week.hasCSDLColumns
                                                    ? "Loại dữ liệu"
                                                    : week.hasNoiDungColumn
                                                      ? "Tiêu chuẩn"
                                                      : week.hasIOCColumns
                                                        ? "Hạng mục"
                                                        : week.hasDataCenterColumns
                                                          ? "Hạng mục"
                                                          : week.hasDRColumns
                                                            ? "Hạng mục"
                                                            : week.hasModuleColumns
                                                              ? "Module"
                                                              : week.hasTestingColumns
                                                                ? "Loại Testing/Hoạt động"
                                                                : week.hasStaffColumns
                                                                  ? "Phòng/Ban"
                                                                  : week.hasOptimizationActivityColumns
                                                                    ? "Hoạt động/Chức năng"
                                                                    : "Công việc"}
                                                </th>
                                              )}
                                              {week.hasCSDLColumns && (
                                                <>
                                                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">
                                                    Nguồn
                                                  </th>
                                                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">
                                                    Khối lượng
                                                  </th>
                                                </>
                                              )}
                                              {week.hasDataCenterColumns && (
                                                <>
                                                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">
                                                    Cấu hình
                                                  </th>
                                                  <th className="px-4 py-3 text-center text-xs font-semibold text-[#FFD700]">
                                                    Số lượng
                                                  </th>
                                                  <th className="px-4 py-3 text-right text-xs font-semibold text-[#FFD700]">
                                                    Đơn giá (tỷ)
                                                  </th>
                                                  <th className="px-4 py-3 text-right text-xs font-semibold text-[#FFD700]">
                                                    Thành tiền (tỷ)
                                                  </th>
                                                </>
                                              )}
                                              {week.hasDRColumns && (
                                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">
                                                  Cấu hình/Địa điểm
                                                </th>
                                              )}
                                              {week.hasModuleColumns && (
                                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">
                                                  Công nghệ
                                                </th>
                                              )}
                                              {week.hasTestingColumns && (
                                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">
                                                  Phạm vi/Chi tiết
                                                </th>
                                              )}
                                              {week.hasStaffColumns && (
                                                <>
                                                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">
                                                    Chức danh
                                                  </th>
                                                  <th className="px-4 py-3 text-center text-xs font-semibold text-[#FFD700]">
                                                    Số lượng
                                                  </th>
                                                  <th className="px-4 py-3 text-right text-xs font-semibold text-[#FFD700]">
                                                    Lương TB (triệu/tháng)
                                                  </th>
                                                </>
                                              )}
                                              {week.hasOptimizationActivityColumns && (
                                                <>
                                                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">
                                                    Mô tả
                                                  </th>
                                                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">
                                                    Thời gian
                                                  </th>
                                                  <th className="px-4 py-3 text-right text-xs font-semibold text-[#FFD700]">
                                                    Kinh phí (tỷ)
                                                  </th>
                                                </>
                                              )}
                                              {!week.type && <> </> }
                                              {week.hasIOCColumns && (
                                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">
                                                  Chi tiết
                                                </th>
                                              )}
                                              {week.hasNoiDungColumn && (
                                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">
                                                  Nội dung
                                                </th>
                                              )}
                                              {!week.hasDataCenterColumns && !week.hasDRColumns && !week.hasModuleColumns && !week.hasIntegrationColumns && !week.hasTestingColumns && !week.hasStaffColumns && !week.hasOptimizationActivityColumns && (
                                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">
                                                  {week.hasIOCColumns ? "Nhà thầu" : "Bên"} {week.hasNoiDungColumn ? "soạn thảo" : "thực hiện"}
                                                </th>
                                              )}
                                              {week.hasTimeColumn && (
                                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">
                                                  Thời gian
                                                </th>
                                              )}
                                              {!week.hasCSDLColumns && !week.hasIOCColumns && !week.hasDataCenterColumns && !week.hasDRColumns && !week.hasModuleColumns && !week.hasIntegrationColumns && !week.hasTestingColumns && !week.hasStaffColumns && !week.hasOptimizationActivityColumns && (
                                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#FFD700]">
                                                  Sản phẩm
                                                </th>
                                              )}
                                              {!week.hasNoiDungColumn && !week.hasDataCenterColumns && !week.hasDRColumns && !week.hasModuleColumns && !week.hasIntegrationColumns && !week.hasTestingColumns && !week.hasStaffColumns && !week.hasOptimizationActivityColumns && !week.type && (
                                                <th className="px-4 py-3 text-right text-xs font-semibold text-[#FFD700]">
                                                  Kinh phí (tỷ)
                                                </th>
                                              )}
                                              {week.hasDRColumns && !week.type && (
                                                <th className="px-4 py-3 text-right text-xs font-semibold text-[#FFD700]">
                                                  Kinh phí (tỷ)
                                                </th>
                                              )}
                                              {week.hasModuleColumns && !week.type && (
                                                <th className="px-4 py-3 text-right text-xs font-semibold text-[#FFD700]">
                                                  Kinh phí (tỷ)
                                                </th>
                                              )}
                                              {week.hasIntegrationColumns && !week.type && (
                                                <th className="px-4 py-3 text-right text-xs font-semibold text-[#FFD700]">
                                                  Kinh phí (tỷ)
                                                </th>
                                              )}
                                              {week.hasTestingColumns && !week.type && (
                                                <th className="px-4 py-3 text-right text-xs font-semibold text-[#FFD700]">
                                                  Kinh phí (tỷ)
                                                </th>
                                              )}
                                            </tr>
                                          </thead>
                                          <tbody>
                                            {week.tasks.map((task, taskIdx) => (
                                              <tr
                                                key={taskIdx}
                                                className="border-b border-[#222222] hover:bg-[#1a1a1a] transition-colors duration-200"
                                              >
                                                {week.hasIntegrationColumns ? (
                                                  <>
                                                    <td className="px-4 py-3 text-sm text-[#999999]">
                                                      {task.work}
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-[#999999]">
                                                      {task.product}
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-[#999999]">
                                                      {task.party}
                                                    </td>
                                                  </>
                                                ) : (
                                                  <td className="px-4 py-3 text-sm" style={{color: task.work === "TỔNG" ? "#F9D649" : "#F9D649"}}>{task.work}</td>
                                                )}
                                                {week.hasCSDLColumns && (
                                                  <>
                                                    <td className="px-4 py-3 text-sm text-[#999999]">
                                                      {task.nguon || "-"}
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-[#999999]">
                                                      {task.khoiLuong || "-"}
                                                    </td>
                                                  </>
                                                )}
                                                {week.hasDataCenterColumns && (
                                                  <>
                                                    <td className="px-4 py-3 text-sm text-[#999999]">
                                                      {task.cauHinh || "-"}
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-center text-[#999999]">
                                                      {task.soLuong || "-"}
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-right text-[#999999]">
                                                      {task.donGia || "-"}
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-right text-[#F9D649] font-semibold">
                                                      {task.thanhTien || "-"}
                                                    </td>
                                                  </>
                                                )}
                                                {week.hasDRColumns && (
                                                  <td className="px-4 py-3 text-sm text-[#999999]">
                                                    {task.product}
                                                  </td>
                                                )}
                                                {week.hasModuleColumns && (
                                                  <td className="px-4 py-3 text-sm text-[#999999]">
                                                    {task.product}
                                                  </td>
                                                )}
                                                {week.hasTestingColumns && (
                                                  <td className="px-4 py-3 text-sm text-[#999999]">
                                                    {task.product}
                                                  </td>
                                                )}
                                                {week.hasStaffColumns && (
                                                  <>
                                                    <td className="px-4 py-3 text-sm text-[#999999]">
                                                      {task.party}
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-center text-[#999999]">
                                                      {task.product}
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-right text-[#999999]">
                                                      {task.cost}
                                                    </td>
                                                  </>
                                                )}
                                                {week.hasOptimizationActivityColumns && (
                                                  <>
                                                    <td className="px-4 py-3 text-sm text-[#999999]">
                                                      {task.product}
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-[#999999]">
                                                      {task.thoiGian}
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-right font-semibold" style={{color: task.work === "TỔNG" ? "#F9D649" : "#999999"}}>
                                                      {task.cost}
                                                    </td>
                                                  </>
                                                )}
                                                {week.hasIOCColumns && (
                                                  <td className="px-4 py-3 text-sm text-[#999999]">
                                                    {task.chiTiet || "-"}
                                                  </td>
                                                )}
                                                {week.hasNoiDungColumn && (
                                                  <td className="px-4 py-3 text-sm text-[#999999] whitespace-pre-line">
                                                    {task.noiDung || "-"}
                                                  </td>
                                                )}
                                                {!week.hasDataCenterColumns && !week.hasDRColumns && !week.hasModuleColumns && !week.hasIntegrationColumns && !week.hasTestingColumns && !week.hasStaffColumns && !week.hasOptimizationActivityColumns && (
                                                  <td className="px-4 py-3 text-sm text-[#999999]">{task.party}</td>
                                                )}
                                                {week.hasTimeColumn && (
                                                  <td className="px-4 py-3 text-sm text-[#999999]">
                                                    {task.thoiGian || "-"}
                                                  </td>
                                                )}
                                                {!week.hasCSDLColumns && !week.hasIOCColumns && !week.hasDataCenterColumns && !week.hasDRColumns && !week.hasModuleColumns && !week.hasIntegrationColumns && !week.hasTestingColumns && !week.hasStaffColumns && !week.hasOptimizationActivityColumns && (
                                                  <td className="px-4 py-3 text-sm text-[#999999]">{task.product}</td>
                                                )}
                                                {!week.hasNoiDungColumn && !week.hasDataCenterColumns && !week.hasDRColumns && !week.hasModuleColumns && !week.hasIntegrationColumns && !week.hasTestingColumns && !week.hasStaffColumns && !week.hasOptimizationActivityColumns && !week.type && (
                                                  <td className="px-4 py-3 text-sm text-right text-[#F9D649] font-semibold">
                                                    {typeof task.cost === "number" && task.cost > 0
                                                      ? `${task.cost}`
                                                      : task.cost === 0
                                                        ? "0"
                                                        : task.cost === "string"
                                                        ? task.cost
                                                        : "-"}
                                                  </td>
                                                )}
                                                {week.hasDRColumns && !week.type && (
                                                  <td className="px-4 py-3 text-sm text-right text-[#F9D649] font-semibold">
                                                    {typeof task.cost === "number" && task.cost > 0
                                                      ? `${task.cost}`
                                                      : task.cost === 0
                                                        ? "0"
                                                        : task.cost === "string"
                                                        ? task.cost
                                                        : "-"}
                                                  </td>
                                                )}
                                                {week.hasModuleColumns && !week.type && (
                                                  <td className="px-4 py-3 text-sm text-right text-[#F9D649] font-semibold">
                                                    {typeof task.cost === "number" && task.cost > 0
                                                      ? `${task.cost}`
                                                      : task.cost === 0
                                                        ? "0"
                                                        : task.cost === "string"
                                                        ? task.cost
                                                        : "-"}
                                                  </td>
                                                )}
                                                {week.hasTestingColumns && !week.type && (
                                                  <td className="px-4 py-3 text-sm text-right text-[#F9D649] font-semibold">
                                                    {typeof task.cost === "number" && task.cost > 0
                                                      ? `${task.cost}`
                                                      : task.cost === 0
                                                        ? "0"
                                                        : task.cost === "string"
                                                        ? task.cost
                                                        : "-"}
                                                  </td>
                                                )}
                                                {week.hasIntegrationColumns && !week.type && (
                                                  <td className="px-4 py-3 text-sm text-right text-[#F9D649] font-semibold">
                                                    {typeof task.cost === "number" && task.cost > 0
                                                      ? `${task.cost}`
                                                      : task.cost === 0
                                                        ? "0"
                                                        : task.cost === "string"
                                                        ? task.cost
                                                        : "-"}
                                                  </td>
                                                )}
                                              </tr>
                                            ))}
                                          </tbody>
                                        </table>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              )
                            })}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
