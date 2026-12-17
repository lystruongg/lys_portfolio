/**
 * THE LYS CHRONICLE — Single Source of Truth (Bilingual VI / EN)
 * Profile: Trương Thị Kim Lý (Lys / Roxanne)
 * Roles: Business Analysis · Frontend Developer · UI/UX Design
 * Data synced from CVs + GitHub (lystruongg active, lystruong archive, SEP490 Capstone)
 */

import { protectTypographyTree } from '../utils/typography';

export const PROFILE_CONFIG = {
  fullName: 'Trương Thị Kim Lý',
  author: 'Lys (Roxanne)',
  dob: '06/02/2004',
  zodiacVi: 'Bảo Bình (Aquarius)',
  zodiacEn: 'Aquarius',
  hometownVi: 'Ba Chúc, An Giang',
  hometownEn: 'Ba Chuc, An Giang',
  locationVi: 'Thủ Đức, TP. Hồ Chí Minh',
  locationEn: 'Thu Duc, Ho Chi Minh City',
  phoneDisplay: '0378 052 785',
  phoneHref: '+84378052785',
  email: 'truongly439@gmail.com',
  githubUrl: 'https://github.com/lystruongg',
  githubHandle: 'github.com/lystruongg',
  githubArchiveUrl: 'https://github.com/lystruong',
  githubArchiveHandle: 'github.com/lystruong',
  certificatesUrl: 'https://github.com/lystruong/certifactes',
  linkedinUrl: 'https://www.linkedin.com/in/lys-trương-374780276',
  linkedinHandle: 'linkedin.com/in/lys-trương',
  facebookUrl: 'https://www.facebook.com/lys.truong.2025',
  facebookHandle: 'fb.com/lys.truong.2025',
  editionNumber: 'NO. 006',
  volume: 'VOL. MMIV',
  foundedYear: 'BORN 06·02·2004',
};

const RAW_EDITIONS = {
  vi: {
    langLabel: 'Tiếng Việt',
    utility: {
      status: 'Tìm Intern / Full-time · BA · FE · UI/UX',
      pressMorning: 'Hồng Sáng',
      pressEvening: 'Hồng Cổ',
      gridOn: 'Tắt Lưới',
      gridOff: 'Lưới 12-Cột',
      printBtn: 'In Bản CV',
      editionSwitch: 'English',
    },
    masthead: {
      overline: 'ẤN PHẨM CÁ NHÂN • BUSINESS ANALYSIS • FRONTEND • UI/UX DESIGN',
      wordmark: 'The Lys Chronicle',
      motto: '“Hiểu đúng bài toán nghiệp vụ, chăm chút từng điểm chạm giao diện.”',
      leftEarLabel: 'Trạng Thái Ứng Tuyển',
      leftEarLines: ['Intern / Full-time', 'tại TP. Hồ Chí Minh'],
      rightEarLabel: 'Bút Danh Biên Tập',
      rightEarLines: ['Trương Thị Kim Lý', 'Lys · Roxanne'],
      datelineLeft: 'THỦ ĐỨC, TP. HỒ CHÍ MINH — HỒ SƠ 2026',
      datelineCenter: 'FPT UNIVERSITY • KỸ THUẬT PHẦN MỀM',
      datelineRight: 'BA CHÚC, AN GIANG → SAIGON • AQUARIUS',
    },
    nav: [
      { id: 'front-page', label: 'Trang Nhất' },
      { id: 'selected-works', label: 'Dự Án Thực Hiện' },
      { id: 'technical-ledger', label: 'Bảng Kỹ Năng' },
      { id: 'career-chronicle', label: 'Hành Trình & Chứng Chỉ' },
      { id: 'telegraph', label: 'Rao Vặt & Điện Tín' },
    ],
    ticker: {
      label: 'ĐIỆN TÍN MỚI',
      items: [
        'ĐẠT DANH HIỆU HONORABLE STUDENT OF TRIMESTER (SUMMER 2026) — ĐẠI HỌC FPT',
        'ĐIỂM TUYỆT ĐỐI 10.0/10 MÔN UI/UX DESIGN · 9.3/10 MOBILE · 8.8/10 WEB DESIGN',
        'SONOTHECA MUSIC PLAYER ĐÃ PHÁT HÀNH LIVE TRÊN VERCEL',
        'ĐỒ ÁN TỐT NGHIỆP CITYFIX (SEP490) — REACT · TYPESCRIPT · ANT DESIGN',
        'HISTORICAL VR 360° & BẢN ĐỒ LEAFLET ĐÃ TRIỂN KHAI TRỰC TUYẾN',
        'THỰC TẬP QUỐC TẾ TẠI FPT SOFTWARE MANILA, PHILIPPINES',
        'SẴN SÀNG CHO VỊ TRÍ INTERN / FULL-TIME: BA · FRONTEND · UI/UX',
      ],
    },
    hero: {
      kicker: 'HỒ SƠ TRANG NHẤT • KỸ THUẬT PHẦN MỀM',
      byline: 'Bởi Trương Thị Kim Lý (Lys / Roxanne)',
      headline: 'Kết Nối Tư Duy Nghiệp Vụ, Thiết Kế Trải Nghiệm & Nền Tảng Kỹ Thuật',
      deck: 'Sinh viên năm cuối ngành Kỹ thuật Phần mềm tại Đại học FPT TP.HCM — định hướng Business Analyst, Frontend Developer và UI/UX Designer với hệ sinh thái dự án từ phân tích CSDL/ERD, thiết kế UX đến các ứng dụng React đã phát hành trực tuyến.',
      plateImage: '/images/portrait-sea.jpg',
      plateCaptionLabel: 'Ảnh trang nhất:',
      plateCaptionText:
        'Trương Thị Kim Lý (Lys / Roxanne) — sinh viên năm cuối Kỹ thuật Phần mềm ĐH FPT TP.HCM, yêu thích thiết kế giao diện, âm nhạc và đọc sách.',
      plateCredit: 'CHÂN DUNG BIÊN TẬP • SÀI GÒN',
      datelineCity: 'TP. HỒ CHÍ MINH — ',
      paragraphs: [
        'Xin chào, mình là Trương Thị Kim Lý — thường gọi là Lys hoặc tên tiếng Anh là Roxanne, sinh ngày 06/02/2004 (cung Bảo Bình) tại xã Ba Chúc, tỉnh An Giang và hiện đang sinh sống, học tập tại Thủ Đức, TP. Hồ Chí Minh.',
        'Xuất thân từ chuyên ngành Kỹ thuật Phần mềm (Đại học FPT, 2022–2026) cùng trải nghiệm thực tập quốc tế tại FPT Software Manila (Philippines), trao đổi học thuật tại Penang (Malaysia) và 6 chứng chỉ Coursera về UX Design, SDLC & Software Development, mình quen nhìn sản phẩm từ nhiều chiều: phân tích yêu cầu (BA), thiết kế trải nghiệm (UI/UX), lập trình giao diện (Frontend) và kiểm thử chất lượng.',
        'Ngoài giờ học và làm dự án, mình thích nghe nhạc, đọc báo và đi dạo — cũng chính niềm yêu thích đó đã truyền cảm hứng để mình xây dựng ứng dụng nghe nhạc Sonotheca và nền tảng sách cũ BookSoul. Hiện mình đang tìm kiếm cơ hội Thực tập sinh (Intern) hoặc Fresher / Full-time để học hỏi sâu hơn và đóng góp vào các sản phẩm thực tế.',
      ],
      primaryCta: 'Xem 9 Dự Án & Live Demo',
      secondaryCta: 'Gửi Điện Tín Liên Hệ',
      highlightsTitle: 'ĐIỂM NHẤN SỐ BÁO • TÓM LƯỢC NĂNG LỰC',
      highlightsCode: 'INDEX · 2026',
      highlights: [
        { value: '10.0 / 10', label: 'UI/UX Design', sub: 'Môn WDU203c · ĐH FPT' },
        { value: 'Summer 2026', label: 'Honorable Student', sub: 'Giấy khen Sinh viên Giỏi' },
        { value: '9 Dự Án', label: '6 Live Demos', sub: 'CityFix · BookSoul · Vercel' },
        { value: '2 Quốc Gia', label: 'PH & Malaysia', sub: 'FPT Software · TAR UMT' },
      ],
    },
    sidebar: {
      telemetryTitle: 'Hồ Sơ Cá Nhân',
      telemetryCode: 'PROFILE',
      avatar: '/images/avatar-lys.jpg',
      avatarName: 'Trương Thị Kim Lý',
      avatarSub: 'Lys · Roxanne • SE181957',
      telemetry: [
        { key: 'Họ và tên', val: 'Trương Thị Kim Lý' },
        { key: 'Tên gọi', val: 'Lys / Roxanne', rose: true },
        { key: 'Ngày sinh', val: '06/02/2004 (Bảo Bình)' },
        { key: 'Quê quán', val: 'Ba Chúc, An Giang' },
        { key: 'Hiện tại', val: 'Thủ Đức, TP.HCM' },
        { key: 'Định hướng', val: 'BA · Frontend · UI/UX', rose: true },
        { key: 'Mục tiêu', val: 'Intern / Full-time', rose: true },
      ],
      dispatchesTitle: 'Hoạt Động GitHub & Mới Nhất',
      dispatchesCode: 'WIRE',
      dispatches: [
        {
          date: '10/2026',
          tag: 'HONOR',
          title: 'Honorable Student of Trimester (Summer 2026)',
          body: 'Đạt giấy khen Sinh viên Giỏi Học kỳ Summer 2026 của Đại học FPT (QĐ 1394/QĐ-ĐHFPT) với điểm UI/UX Design 10.0/10, Mobile 9.3/10.',
        },
        {
          date: '12/2026',
          tag: 'DEPLOYED',
          title: 'Phát hành Sonotheca Music Player trên Vercel',
          body: 'Ứng dụng nghe nhạc Web & Mobile hỗ trợ lưu thư viện offline bằng IndexedDB, đọc metadata bài hát và chuyển đổi theme preset.',
        },
        {
          date: '09–12/2026',
          tag: 'CAPSTONE',
          title: 'Đóng góp giao diện đồ án tốt nghiệp CityFix (SEP490)',
          body: 'Tham gia hoàn thiện & tối ưu UI cho nền tảng phản ánh sự cố hạ tầng đô thị (React + TypeScript + Ant Design + React Native).',
        },
      ],
      quote:
        '“Một sản phẩm tốt bắt đầu từ việc lắng nghe đúng nhu cầu người dùng, làm rõ từng luồng nghiệp vụ và hoàn thiện bằng một giao diện dễ hiểu, chỉn chu.”',
      quoteCite: '— Góc ghi chép của Lys • Sở thích: Nghe nhạc, đọc báo & đi dạo',
    },
    projectsSection: {
      kicker: 'MỤC II',
      title: 'Kho Dự Án GitHub & Hồ Sơ Sản Phẩm',
      folio: 'TRANG 02 — 9 DỰ ÁN',
      filters: [
        { key: 'all', label: 'Tất Cả (9)' },
        { key: 'frontend', label: 'Frontend & Live Demo' },
        { key: 'ba-ux', label: 'BA, ERD & UI/UX' },
        { key: 'game', label: 'EdTech & Game' },
        { key: 'qa-sql', label: 'SQL, QA & Cộng Đồng' },
      ],
      readMore: 'Mở Bài Báo Chi Tiết →',
      liveDemoBadge: 'Live Demo ↗',
      featuredLabel: 'DỰ ÁN NỔI BẬT',
      items: [
        {
          id: 'sonotheca',
          issue: 'GITHUB 01 • MỚI NHẤT',
          categories: ['frontend', 'ba-ux'],
          categoryLabel: 'Web Music App • Frontend & UI/UX',
          year: '12/2026',
          featured: true,
          image: '/images/project-sonotheca.jpg',
          mediaType: 'screenshot',
          browserSlug: 'sonotheca.vercel.app',
          title: 'Sonotheca — Ứng Dụng Nghe Nhạc Cá Nhân Hỗ Trợ Offline & Theme Presets',
          subtitle:
            'Trình phát nhạc hiện đại xây dựng bằng React + Vite, đọc trực tiếp thẻ metadata bài hát trên trình duyệt, lưu trữ thư viện cục bộ qua IndexedDB và tùy biến chủ đề giao diện.',
          summary:
            'Dự án cá nhân xuất phát từ sở thích nghe nhạc của Lys — tập trung mạnh vào trải nghiệm thị giác (`themePresets.js`, hơn 150KB CSS thủ công), quản lý thư viện nhạc offline bằng IndexedDB (`idb`) và bản mở rộng cho mobile.',
          metrics: [
            { value: 'Vercel', label: 'Live Demo' },
            { value: 'IndexedDB', label: 'Lưu Offline' },
            { value: 'Themes', label: 'Tùy Biến UI' },
          ],
          stack: ['React', 'Vite', 'JavaScript', 'CSS3', 'IndexedDB (idb)', 'music-metadata-browser', 'Vercel'],
          problem:
            'Người dùng muốn quản lý bộ sưu tập nhạc cá nhân trực tiếp trên trình duyệt với giao diện giàu cảm xúc, giữ nguyên thông tin ca sĩ/ảnh bìa và không bị mất thư viện khi tải lại trang.',
          solution:
            'Kết hợp `music-metadata-browser` trích xuất tự động ID3 metadata/artwork từ tệp âm thanh, lưu bền vững vào `IndexedDB` qua thư viện `idb`, đồng thời tách hệ thống `themePresets.js` giúp đổi phong cách nghe nhạc mượt mà.',
          snippet: `// Trích xuất metadata & lưu thư viện bài hát cục bộ bằng IndexedDB
import { parseBlob } from 'music-metadata-browser';
import { openDB } from 'idb';

const meta = await parseBlob(audioFile);
const track = { title: meta.common.title, artist: meta.common.artist };`,
          liveUrl: 'https://sonotheca.vercel.app',
          repoUrl: 'https://github.com/lystruongg/Sonotheca',
        },
        {
          id: 'cityfix-capstone',
          issue: 'CAPSTONE • SEP490',
          categories: ['frontend', 'ba-ux'],
          categoryLabel: 'Đồ Án Tốt Nghiệp • Smart City',
          year: '09/2026 – 12/2026',
          featured: false,
          image: '/images/project-cityfix.jpg',
          mediaType: 'screenshot',
          browserSlug: 'cityfix.cloud',
          title: 'CityFix — Nền Tảng Phản Ánh & Quản Lý Sự Cố Đô Thị (SEP490)',
          subtitle:
            'Hệ sinh thái Monorepo gồm Mobile App (React Native) cho người dân gửi phản ánh và Web Admin Dashboard (React + TypeScript + Ant Design) cập nhật thời gian thực.',
          summary:
            'Tham gia đội ngũ phát triển đồ án tốt nghiệp SEP490 với vai trò hoàn thiện & tinh chỉnh giao diện người dùng (UI/UX fixes & Pull Requests nhánh `feature/fix-ui`) trên React, TypeScript, Redux Toolkit và STOMP WebSockets.',
          metrics: [
            { value: 'Monorepo', label: 'Web + Mobile' },
            { value: 'TypeScript', label: 'Ant Design + Redux' },
            { value: 'Realtime', label: 'STOMP / SockJS' },
          ],
          stack: ['TypeScript', 'React', 'Vite', 'Ant Design', 'Redux Toolkit', 'React Native', 'STOMP/SockJS'],
          problem:
            'Quản lý báo cáo sự cố hạ tầng đô thị đòi hỏi sự đồng bộ giao diện mạch lạc giữa ứng dụng người dân và bảng điều khiển quản trị viên có nhiều trạng thái xử lý theo thời gian thực.',
          solution:
            'Phối hợp theo quy trình Git branch & Pull Request (`feature/fix-ui` → `main`), rà soát và khắc phục các lỗi hiển thị, nâng cao tính nhất quán của component bảng, modal và bố cục quản trị.',
          snippet: `// Kiến trúc Monorepo CityFix (SEP490 Capstone)
cityFix-FrontEnd/
├── mobile/  # React Native App cho người dân báo cáo sự cố
├── web/     # React + Vite + TS + Ant Design + Redux Toolkit
└── shared/  # Dùng chung types & tiện ích giữa Web & Mobile`,
          liveUrl: 'https://cityfix.cloud',
          repoUrl: 'https://github.com/sep490-capstone-project/cityFix-FrontEnd',
        },
        {
          id: 'historical-vr',
          issue: 'GITHUB 02 • EDTECH',
          categories: ['frontend', 'ba-ux', 'game'],
          categoryLabel: 'EdTech • 360° VR & Bản Đồ',
          year: '05/2026 – 06/2026',
          featured: false,
          image: '/images/project-historical-vr.jpg',
          mediaType: 'screenshot',
          browserSlug: 'historical-vr.vercel.app',
          title: 'Historical VR — Hệ Thống Học Tập Chủ Nghĩa Mác – Lênin & Ảo Hóa 360°',
          subtitle:
            'Nền tảng giáo dục lịch sử – lý luận tích hợp bản đồ tương tác Leaflet và không gian ảo 360°, đã triển khai trực tuyến trên Vercel.',
          summary:
            'Kết hợp phân tích yêu cầu học tập, thiết kế hành trình người dùng, xây dựng giao diện bằng React + Tailwind CSS + Leaflet và kiểm thử toàn trình trải nghiệm 360°.',
          metrics: [
            { value: 'Vercel', label: 'Live Demo' },
            { value: '360° VR', label: 'Bản Đồ Leaflet' },
            { value: 'UX + QA', label: 'Kiểm Thử E2E' },
          ],
          stack: ['React', 'Vite', 'Tailwind CSS', 'Leaflet / React-Leaflet', 'React Router', 'UI/UX & QA'],
          problem:
            'Môn học lý luận và lịch sử thường khô khan nếu chỉ đọc văn bản; việc đưa vào bản đồ địa lý và không gian 360° đòi hỏi luồng điều hướng trực quan để sinh viên không bị rối.',
          solution:
            'Tổ chức tuyến trải nghiệm theo các mốc lịch sử trên bản đồ Leaflet kết nối thẳng tới khung cảnh 360°, đồng thời rà soát kỹ các lỗi giao diện và luồng điều hướng trước khi phát hành.',
          snippet: `// Tuyến kiến trúc Historical_VR (React Router + Leaflet)
src/
├── router/      # Điều hướng giữa trang giới thiệu, bản đồ & phòng VR 360°
├── data/        # Dữ liệu các mốc sự kiện lịch sử & tọa độ bản đồ
└── components/  # Bản đồ tương tác React-Leaflet & trình xem 360°`,
          liveUrl: 'https://historical-vr.vercel.app',
          repoUrl: 'https://github.com/lystruongg/Historical_VR',
        },
        {
          id: 'hiv-treatment-system',
          issue: 'SWP391 • HEALTHCARE',
          categories: ['frontend', 'ba-ux', 'qa-sql'],
          categoryLabel: 'Healthcare Web • BA, UI & QA',
          year: '05/2025 – 07/2025',
          featured: false,
          image: '/images/project-chronos.jpg',
          browserSlug: 'github.com/lystruong/swphivproject',
          title: 'SWP HIV Project — Hệ Thống Đặt Lịch Khám & Theo Dõi Điều Trị HIV',
          subtitle:
            'Ứng dụng web y tế toàn diện xây dựng trên React, Ant Design, Tailwind CSS, Redux Toolkit, Framer Motion & biểu đồ Recharts/Chart.js.',
          summary:
            'Tham gia phân tích yêu cầu, viết đặc tả chức năng, thiết kế luồng người dùng đa vai trò và kiểm thử chức năng/UI-UX/tích hợp trên kho mã nguồn thực tế hơn 340KB JavaScript.',
          metrics: [
            { value: 'SWP391', label: 'Đồ án chuyên ngành' },
            { value: 'Charts + UI', label: 'AntD & Recharts' },
            { value: 'BA + QA', label: 'User Flow & Test' },
          ],
          stack: ['React', 'Ant Design', 'Tailwind CSS', 'Redux Toolkit', 'Framer Motion', 'Chart.js / Recharts', 'BA & QA'],
          problem:
            'Quy trình đặt lịch khám kín đáo và theo dõi phác đồ điều trị y tế liên quan nhiều vai trò (bệnh nhân, bác sĩ, quản trị) với yêu cầu cao về độ chính xác và giao diện thân thiện.',
          solution:
            'Thiết kế sơ đồ User Flow chi tiết cho từng nhóm người dùng, trực quan hóa số liệu theo dõi bằng biểu đồ và phối hợp chặt chẽ cùng đội dev xử lý lỗi qua issue tracking.',
          snippet: `// Tech stack thực tế từ repo swphivproject (React + Vite)
"dependencies": [
  "react", "antd", "tailwindcss", "@reduxjs/toolkit",
  "framer-motion", "chart.js", "recharts", "@testing-library/react"
]`,
          liveUrl: null,
          repoUrl: 'https://github.com/lystruong/swphivproject',
        },
        {
          id: 'pico-sql-db',
          issue: 'DBI202 • BA & SQL',
          categories: ['ba-ux', 'qa-sql'],
          categoryLabel: 'Database & Business Analysis',
          year: 'Fall 2024 – 2025',
          featured: false,
          image: '/images/project-pico-erd.jpg',
          mediaType: 'diagram',
          browserSlug: 'github.com/lystruong/picosqldb_dbi',
          title: 'Web Pico — Phân Tích Yêu Cầu, Thiết Kế ERD & Hệ CSDL SQL',
          subtitle:
            'Bộ hồ sơ phân tích hệ thống thương mại điện tử hoàn chỉnh: tài liệu User Requirements (UR), Entity-Relationship (ER), Logical Design (LD), sơ đồ ERD và kịch bản SQL triển khai.',
          summary:
            'Minh chứng rõ nét cho năng lực nền tảng Business Analysis & Data Modeling: đi trọn quy trình từ phân tích nghiệp vụ thực tế, chuẩn hóa thực thể quan hệ đến viết script SQL `QL_WEBPICO_ASM_GROUP04.sql`.',
          metrics: [
            { value: 'UR · ER · LD', label: 'Bộ tài liệu BA chuẩn' },
            { value: 'ERD', label: 'Mô hình hóa dữ liệu' },
            { value: 'SQL Script', label: 'Triển khai CSDL' },
          ],
          stack: ['User Requirements', 'ER Modeling', 'Logical Design', 'ERD Diagram', 'SQL Server', 'Documentation'],
          problem:
            'Hệ thống bán lẻ điện máy có nhiều thực thể phức tạp (sản phẩm, kho hàng, đơn hàng, khách hàng, bảo hành) dễ bị dư thừa hoặc xung đột dữ liệu nếu thiết kế sơ sài.',
          solution:
            'Chuẩn hóa đầy đủ 3 lớp tài liệu phân tích (`UR` → `ER` → `LD`), trực quan hóa bằng sơ đồ `ERD_ASM.jpg` và hiện thực hóa thành bộ script SQL hoàn chỉnh kèm các truy vấn nghiệp vụ.',
          snippet: `// Bộ sản phẩm bàn giao trong kho picosqldb_dbi
├── DB-SE1812-UR-...-LyTTK-...docx  # Tài liệu User Requirements
├── DB_SE1812_ER_...-LyTTK-...docx  # Phân tích Entity-Relationship
├── DB_SE1812_LD_...-LyTTK-...docx  # Thiết kế Logical Database
├── ERD_ASM.jpg                     # Sơ đồ thực thể quan hệ (ERD)
└── QL_WEBPICO_ASM_GROUP04.sql      # Mã nguồn SQL triển khai CSDL`,
          liveUrl: null,
          repoUrl: 'https://github.com/lystruong/picosqldb_dbi',
        },
        {
          id: 'bomb-game',
          issue: 'GITHUB 03 • GAME',
          categories: ['frontend', 'game'],
          categoryLabel: 'Gamification • React Web Game',
          year: '08/2026 – 09/2026',
          featured: false,
          image: '/images/project-bomb-game.jpg',
          mediaType: 'screenshot',
          browserSlug: 'bomb-game-alpha.vercel.app',
          title: 'Trò Chơi: Tư Tưởng Hồ Chí Minh (Bomb Defusal Quiz)',
          subtitle:
            'Web game trắc nghiệm tương tác theo cơ chế gỡ bom đếm ngược, biến việc ôn tập kiến thức môn học thành trải nghiệm giải trí đầy kịch tính.',
          summary:
            'Tự thiết kế giao diện và lập trình hoàn chỉnh bằng React, Vite và CSS thuần không phụ thuộc thư viện UI ngoài — tối ưu hiệu ứng phản hồi nhanh và đã deploy sẵn trên Vercel.',
          metrics: [
            { value: 'Vercel', label: 'Live Game' },
            { value: 'Pure CSS', label: 'Không UI Lib' },
            { value: 'Timer', label: 'Gỡ Bom Quiz' },
          ],
          stack: ['React', 'Vite', 'JavaScript', 'Custom CSS', 'Game UX', 'Vercel'],
          problem:
            'Ôn tập câu hỏi lý thuyết theo danh sách tĩnh dễ gây buồn ngủ và thiếu động lực tương tác trong các buổi thuyết trình lớp học.',
          solution:
            'Gamification hóa bộ câu hỏi Tư tưởng Hồ Chí Minh thành trò chơi gỡ bom theo thời gian thực với phản hồi thị giác rõ ràng cho từng lượt chọn đúng/sai.',
          snippet: `// Cấu trúc gọn nhẹ của ứng dụng Bomb Game
src/
├── App.jsx      # State vòng chơi, bộ đếm ngược & logic gỡ bom
├── App.css      # Thiết kế giao diện & hiệu ứng cảnh báo trực quan
└── assets/      # Tài nguyên hình ảnh & âm thanh tương tác`,
          liveUrl: 'https://bomb-game-alpha.vercel.app',
          repoUrl: 'https://github.com/lystruongg/bomb-game',
        },
        {
          id: 'word-game',
          issue: 'GITHUB 04 • PUZZLE',
          categories: ['frontend', 'game'],
          categoryLabel: 'Web Puzzle • Crossword Game',
          year: '08/2026',
          featured: false,
          image: '/images/project-word-game.jpg',
          mediaType: 'screenshot',
          browserSlug: 'word-game-phi-beige.vercel.app',
          title: 'Crossword Game — Trò Chơi Ô Chữ Tương Tác Trực Tuyến',
          subtitle:
            'Ứng dụng giải ô chữ trực quan xây dựng bằng React, Tailwind CSS và hiệu ứng pháo giấy ăn mừng (`canvas-confetti`) khi hoàn thành màn chơi.',
          summary:
            'Thiết kế bảng ô chữ gọn gàng dễ thao tác nhập liệu, tách riêng tệp dữ liệu câu hỏi (`data.js`) giúp mở rộng bộ đề nhanh chóng và triển khai tức thì trên Vercel.',
          metrics: [
            { value: 'Vercel', label: 'Live Puzzle' },
            { value: 'Tailwind', label: 'Lưới Ô Chữ' },
            { value: 'Confetti', label: 'Hiệu Ứng UX' },
          ],
          stack: ['React', 'Vite', 'Tailwind CSS', 'canvas-confetti', 'JavaScript', 'Vercel'],
          problem:
            'Trò chơi ô chữ trên web thường gặp khó khăn ở trải nghiệm gõ phím liên tiếp giữa các ô và phản hồi trạng thái khi người chơi giải đúng từ khóa.',
          solution:
            'Tách cấu trúc dữ liệu lưới ô chữ độc lập trong `data.js`, tối ưu trải nghiệm hiển thị gợi ý hàng ngang/dọc bằng Tailwind CSS và kích hoạt `canvas-confetti` khi hoàn thành.',
          snippet: `// Phản hồi ăn mừng khi người chơi hoàn thành toàn bộ ô chữ
import confetti from 'canvas-confetti';

if (isAllWordsSolved) {
  confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
}`,
          liveUrl: 'https://word-game-phi-beige.vercel.app',
          repoUrl: 'https://github.com/lystruongg/word_game',
        },
        {
          id: 'used-book-platform',
          issue: 'EXE101/201 • LIVE',
          categories: ['frontend', 'ba-ux', 'qa-sql'],
          categoryLabel: 'Khởi Nghiệp • BookSoul (EXE)',
          year: '02/2026 – Hiện tại',
          featured: false,
          image: '/images/project-folio.jpg',
          mediaType: 'engraving',
          browserSlug: 'booksoul.io.vn',
          title: 'BookSoul — Nền Tảng Mua Bán & Trao Đổi Sách Cũ Sinh Viên (EXE)',
          subtitle:
            'Dự án khởi nghiệp môn EXE101/EXE201 (8.5 & 8.3/10) kết nối sinh viên trao đổi sách cũ trực tuyến tại booksoul.io.vn — kết hợp BA User Stories, Postman API và SQL.',
          summary:
            'Phát triển và vận hành nền tảng trao đổi sách cũ BookSoul cho sinh viên: thu thập nhu cầu người dùng, viết User Stories, lập kế hoạch tính năng, kiểm thử API bằng Postman và đối chiếu dữ liệu SQL.',
          metrics: [
            { value: 'Live Web', label: 'booksoul.io.vn' },
            { value: '8.5 & 8.3', label: 'Điểm EXE101/201' },
            { value: 'BA + QA', label: 'Postman & SQL' },
          ],
          stack: ['EXE101 / EXE201', 'Business Analysis', 'User Stories', 'Postman API', 'SQL', 'Web Platform'],
          problem:
            'Sinh viên cần một kênh trao đổi sách cũ và giáo trình đáng tin cậy, đồng thời các luồng đăng bán và đồng bộ trạng thái đơn hàng phải chính xác giữa giao diện và cơ sở dữ liệu.',
          solution:
            'Chuẩn hóa nhu cầu người dùng thành bộ User Stories và kịch bản test rõ ràng cho nền tảng booksoul.io.vn; kiểm chứng API qua Postman kết hợp truy vấn SQL sau mỗi vòng cập nhật.',
          snippet: `-- Truy vấn SQL kiểm chứng tính đồng nhất trạng thái sách trên BookSoul
SELECT b.book_id, b.title, b.status, o.order_state
FROM books b
JOIN book_orders o ON b.book_id = o.book_id
WHERE o.order_state = 'COMPLETED' AND b.status <> 'SOLD';`,
          liveUrl: 'https://booksoul.io.vn/',
          repoUrl: 'https://github.com/lystruongg',
        },
        {
          id: 'light-of-life',
          issue: 'SSG104 • CỘNG ĐỒNG',
          categories: ['qa-sql'],
          categoryLabel: 'Social Project • Light of Life',
          year: 'Summer 2024',
          featured: false,
          image: '/images/project-candle.jpg',
          mediaType: 'photo',
          browserSlug: 'github.com/lystruong/lightoflife-ssg104',
          videoUrl: '/media/light-of-life.mp4',
          videoTitle: 'Thước phim chiến dịch nến thủ công Light of Life',
          title: 'Light of Life — Dự Án Kinh Doanh Nến Thủ Công Gây Quỹ Từ Thiện',
          subtitle:
            'Dự án khởi nghiệp xã hội môn SSG104: kinh doanh nến thủ công gây quỹ thiện nguyện kèm quản lý danh sách khách hàng (`customers_list.xlsx`), truyền thông fanpage và báo cáo tổng kết.',
          summary:
            'Trải nghiệm thực tế về quản lý thông tin sản phẩm, theo dõi dữ liệu khách hàng & đơn hàng bằng Excel, thuyết trình dự án và điều phối phối hợp nhóm.',
          metrics: [
            { value: 'SSG104', label: 'Cộng Đồng' },
            { value: 'Excel', label: 'Quản Lý Đơn' },
            { value: '100%', label: 'Thiện Nguyện' },
          ],
          stack: ['Business Operations', 'Customer Tracking (Excel)', 'Presentation', 'Fanpage Comms', 'Teamwork'],
          problem:
            'Triển khai dự án bán hàng thiện nguyện theo nhóm đòi hỏi theo dõi minh bạch danh sách khách hàng, số lượng đơn đặt và tiến độ gây quỹ.',
          solution:
            'Tổ chức tệp quản lý khách hàng `customers_list.xlsx`, xây dựng slide trình bày kế hoạch và phối hợp kênh truyền thông fanpage Light of Life để kết nối người ủng hộ.',
          snippet: `// Hồ sơ dự án Light of Life (lystruong/lightoflife-ssg104-su24)
├── customers_list.xlsx             # Quản lý danh sách khách hàng & đơn hàng
├── light_of_life slides            # Bộ slide báo cáo & thuyết trình
└── link fanpage Light of Life      # Kênh truyền thông cộng đồng`,
          liveUrl: null,
          repoUrl: 'https://github.com/lystruong/lightoflife-ssg104-su24',
        },
      ],
    },
    skillsSection: {
      kicker: 'MỤC III',
      title: 'Bảng Niêm Yết Kỹ Năng & Công Cụ',
      folio: 'TRANG 03 — NĂNG LỰC',
      colTech: 'Kỹ Năng / Công Cụ',
      colNotes: 'Ứng Dụng Thực Tế',
      colLevel: 'Mức Độ',
      groups: [
        {
          code: 'SEC-01 • FRONTEND & UI/UX',
          title: 'Frontend & Thiết Kế Giao Diện',
          skills: [
            { name: 'React / Vite', note: 'Sonotheca, CityFix, Historical VR, SWP HIV', level: 4 },
            { name: 'HTML5 / CSS3 / Tailwind', note: 'Responsive UI, WED201c, Theme Presets', level: 4 },
            { name: 'JavaScript / TypeScript', note: 'Redux Toolkit, Ant Design, Framer Motion', level: 4 },
            { name: 'Figma & UX Research', note: 'Chứng chỉ UX Coursera, Wireframe & Review', level: 4 },
          ],
        },
        {
          code: 'SEC-02 • BUSINESS ANALYSIS',
          title: 'Phân Tích Nghiệp Vụ (BA)',
          skills: [
            { name: 'UR · ER · Logical Design', note: 'Hồ sơ phân tích Web Pico (DBI202)', level: 4 },
            { name: 'User Stories & Flows', note: 'Draw.io, Luồng đa vai trò & Đặc tả', level: 4 },
            { name: 'Agile / Scrum & SDLC', note: 'Chứng chỉ SDLC & FPT Software Manila', level: 4 },
            { name: 'Microsoft Office', note: 'Word, Excel quản lý dữ liệu, PowerPoint', level: 4 },
          ],
        },
        {
          code: 'SEC-03 • TECH, QA & DEPLOY',
          title: 'Dữ Liệu, Kiểm Thử & Vận Hành',
          skills: [
            { name: 'SQL (SQL Server, MySQL)', note: 'Thiết kế ERD, Script CSDL & đối chiếu', level: 4 },
            { name: 'Postman & Manual QA', note: 'API Testing, Test Case, Regression QA', level: 4 },
            { name: 'Git / GitHub / Vercel', note: 'Branch, Pull Request, Deploy Live Apps', level: 4 },
            { name: 'Java & IndexedDB', note: 'Hệ thống OOP Java, Offline Web Storage', level: 3 },
          ],
        },
        {
          code: 'SEC-04 • LANGUAGES & SOFT',
          title: 'Ngoại Ngữ & Kỹ Năng Mềm',
          skills: [
            { name: 'Tiếng Anh', note: 'Đang luyện IELTS, thực tập môi trường quốc tế', level: 4 },
            { name: 'Tiếng Nhật', note: 'Hoàn thành 2 học kỳ ĐH, giao tiếp cơ bản', level: 2 },
            { name: 'Giao tiếp & Phối hợp', note: 'Làm việc nhóm đa văn hóa, rõ ràng', level: 4 },
            { name: 'Tư duy phản biện', note: 'Tỉ mỉ chi tiết, chủ động học hỏi nhanh', level: 4 },
          ],
        },
      ],
    },
    chronicleSection: {
      kicker: 'MỤC IV',
      title: 'Biên Niên Sử Học Tập, Quốc Tế & Chứng Chỉ',
      folio: 'TRANG 04 — HÀNH TRÌNH',
      entries: [
        {
          period: '09/2025 — 11/2025',
          role: 'Thực Tập Sinh Quốc Tế (International Internship Program)',
          org: 'FPT Software • Manila, Philippines',
          photo: '/images/photo-manila.jpg',
          photoCaption: 'Ảnh phóng sự: Thảo luận dự án cùng nhóm thực tập tại FPT Software Manila (2025).',
          points: [
            'Tham gia chương trình thực tập sinh quốc tế trong môi trường doanh nghiệp đa văn hóa tại FPT Software Philippines.',
            'Tiếp cận thực tế quy trình phát triển phần mềm chuyên nghiệp và mô hình làm việc Agile/Scrum.',
            'Hỗ trợ phối hợp nhóm trong các hoạt động dự án, trao đổi thông tin, theo dõi tiến độ và sử dụng tiếng Anh hằng ngày trong công việc.',
            'Được đào tạo bài bản về tác phong doanh nghiệp, kỹ năng giao tiếp và làm việc nhóm hiệu quả.',
          ],
        },
        {
          period: '09/2023 — 10/2023',
          role: 'Chương Trình Học Tập Trao Đổi Quốc Tế (Intensive English)',
          org: 'TAR UMT (Tunku Abdul Rahman University) • Penang, Malaysia',
          photo: '/images/photo-tar-cer.jpg',
          photoCaption: 'Chứng nhận hoàn thành Intensive English Programme tại TAR UMT Penang (09–10/2023).',
          points: [
            'Hoàn thành chương trình học tập tiếng Anh chuyên sâu và giao lưu văn hóa quốc tế kéo dài 1 tháng tại TAR UMT, Penang, Malaysia.',
            'Rèn luyện khả năng giao tiếp tiếng Anh tự tin, tinh thần chủ động thích nghi và hợp tác với bạn bè quốc tế.',
          ],
        },
        {
          period: '09/2022 — DỰ KIẾN 2026',
          role: 'Cử Nhân Kỹ Thuật Phần Mềm (Software Engineering)',
          org: 'Đại học FPT • TP. Hồ Chí Minh',
          points: [
            'Xây dựng nền tảng vững chắc về Java OOP, JavaScript/TypeScript, thiết kế CSDL (SQL Server/MySQL), SDLC/STLC và phát triển Web/Mobile.',
            'Hoàn thành chuỗi dự án đa dạng từ đồ án tốt nghiệp CityFix (SEP490), SWP391 HIV System, DBI202 Pico Database đến các sản phẩm cá nhân trên Vercel.',
            'Hoàn thành 2 học kỳ tiếng Nhật tại trường, 6 chứng chỉ Coursera chuyên ngành và liên tục rèn luyện tiếng Anh (IELTS).',
          ],
        },
      ],
      manifestoTitle: 'Điểm Mạnh & Phong Cách',
      manifestoCode: 'VALUES',
      manifesto: [
        'Tư duy liên ngành: kết nối mượt mà giữa Business Analysis (UR/ER/ERD), thiết kế UI/UX và lập trình Frontend thực chiến.',
        'Làm ra sản phẩm chạy thật: nhiều ứng dụng web đã triển khai trực tuyến trên Vercel kèm mã nguồn công khai.',
        'Cẩn trọng với từng chi tiết: nền tảng kiểm thử QA và SQL giúp bắt sớm lỗi logic cũng như sai lệch giao diện.',
        'Sẵn sàng cho môi trường quốc tế: đã trải nghiệm học tập tại Malaysia và thực tập tại FPT Software Philippines.',
      ],
      achievements: {
        title: 'Thành Tựu & Hồ Sơ Học Thuật',
        code: 'HONORS',
        awardTitle: 'Honorable Student of Trimester — Summer 2026',
        awardSub: 'Giấy khen Trường Đại học FPT • QĐ số 1394/QĐ-ĐHFPT (28/10/2026) • MSSV: SE181957',
        highlights: [
          { name: 'UI/UX Design (WDU203c)', score: '10.0 / 10' },
          { name: 'Mobile Programming (PRM393)', score: '9.3 / 10' },
          { name: 'Tiếng Nhật A1.1 & A1.2 (JPD)', score: '9.2 & 9.3' },
          { name: 'Web Design (WED201c)', score: '8.8 / 10' },
          { name: 'Entrepreneurship 1 & 2 (EXE)', score: '8.5 & 8.3' },
          { name: 'React Frontend (FER202) & Web Project', score: '8.0 & 8.1' },
        ],
        viewPdfLabel: 'Xem PDF',
        downloadPdfLabel: 'Tải PDF ↓',
        pdfs: [
          {
            id: 'honorable-student',
            title: 'Giấy Khen Honorable Student (Summer 2026)',
            meta: 'Certificate of Merit • FPT University • PDF',
            url: '/docs/honorable-student-summer-2026.pdf',
            filename: 'TruongThiKimLy_HonorableStudent_Summer2026.pdf',
          },
          {
            id: 'academic-transcript',
            title: 'Bảng Điểm Học Tập Chính Thức (SE181957)',
            meta: 'Academic Transcript • 3 Trang • PDF',
            url: '/docs/academic-transcript-se181957.pdf',
            filename: 'TruongThiKimLy_AcademicTranscript_SE181957.pdf',
          },
        ],
      },
      certificatesTitle: 'Chứng Chỉ Coursera Đã Đạt',
      certificatesCode: '6 CERTS',
      certificatesLinkLabel: 'Mở kho chứng chỉ PDF trên GitHub ↗',
      certificates: [
        'User Experience Research and Design',
        'Software Development Lifecycle (SDLC)',
        'Amazon Junior Software Developer',
        'Web Design for Everybody: Basics of Web Development & Coding',
        'Core Java for Complete Beginners',
        'Academic Skills for University Success',
      ],
      educationTitle: 'Góc Đời Thường',
      personalPhoto: '/images/personal-aodai.jpg',
      personalPhotoCaption: 'Nét xưa Sài Gòn — Áo dài lụa pastel bên khung cửa chớp cổ.',
      educationLines: [
        'Sinh ngày 06/02/2004 (Bảo Bình), quê quán Ba Chúc, An Giang.',
        'Sở thích: nghe nhạc, đọc báo và đi dạo — luôn giữ tâm thế quan sát tinh tế từ những điều giản dị xung quanh.',
      ],
    },
    contactSection: {
      kicker: 'MỤC V',
      title: 'Rao Vặt Tuyển Dụng & Phòng Điện Tín',
      folio: 'TRANG 05 — LIÊN HỆ',
      adTitle: 'TÌM KIẾM CƠ HỘI INTERN / FULL-TIME',
      adBody:
        'Mình đang tìm kiếm cơ hội Thực tập sinh (Intern) hoặc Fresher / Full-time tại TP. Hồ Chí Minh (hoặc Hybrid/Remote) để đồng hành và phát triển lâu dài ở các vị trí:',
      adServices: [
        'Business Analyst (Intern / Fresher)',
        'Frontend Developer (React, Vite, JS/TS, Tailwind)',
        'UI/UX Designer (Figma, UX Research & UI Polish)',
      ],
      directoryTitle: 'DANH BẠ LIÊN HỆ TRỰC TIẾP',
      officeHoursTitle: 'LỊCH PHẢN HỒI PHÒNG ĐIỆN TÍN',
      officeHoursText:
        'Phản hồi email & tin nhắn trong vòng 24 giờ (Thứ 2 – Thứ 7). Sẵn sàng phỏng vấn trực tiếp tại TP. Hồ Chí Minh hoặc trực tuyến.',
      floralPhoto: '/images/personal-roses.jpg',
      floralCaption: 'Cảm ơn bạn đã dành thời gian ghé thăm The Lys Chronicle.',
      copyEmail: 'Sao Chép Email',
      copiedEmail: 'Đã Sao Chép Email ✓',
      telegraphTitle: 'Gửi Điện Tín Cho Lys',
      telegraphCode: 'WIRE-2026',
      nameLabel: 'Tên Của Bạn / Quý Công Ty',
      namePlaceholder: 'VD: Anh/Chị HR — Công ty ABC',
      emailLabel: 'Địa Chỉ Email Hồi Âm',
      emailPlaceholder: 'hr@company.com',
      subjectLabel: 'Chủ Đề Trao Đổi',
      subjectPlaceholder: 'Mời phỏng vấn Intern BA / Frontend / UI-UX...',
      messageLabel: 'Nội Dung Bức Điện',
      messagePlaceholder: 'Hãy để lại thông tin vị trí, lịch hẹn hoặc lời nhắn cho Lý nhé...',
      submitBtn: 'Đóng Dấu & Gửi Điện Tín',
      sentStamp: 'ĐÃ ĐÓNG DẤU • GHI NHẬN',
      sentNote: 'Đã ghi nhận thông tin (chế độ xem trước). Bạn có thể liên hệ trực tiếp qua email',
    },
    modal: {
      archiveLabel: 'HỒ SƠ DỰ ÁN • THE LYS CHRONICLE',
      close: 'Đóng [ESC]',
      problemTitle: 'Bối Cảnh & Bài Toán',
      solutionTitle: 'Cách Tiếp Cận & Đóng Góp',
      snippetTitle: 'Minh Họa Kiến Trúc / Tài Liệu',
      visitLive: 'Mở Live Demo',
      viewRepo: 'Xem Mã Nguồn GitHub',
    },
    footer: {
      colophon:
        'Trương Thị Kim Lý (Lys / Roxanne) • Kỹ thuật Phần mềm, Đại học FPT TP.HCM • Business Analysis · Frontend · UI/UX.',
      backToTop: '↑ Lên Trang Nhất',
    },
  },

  en: {
    langLabel: 'English',
    utility: {
      status: 'Open for Intern / Full-time · BA · FE · UI/UX',
      pressMorning: 'Rose Light',
      pressEvening: 'Aged Rose',
      gridOn: 'Hide Grid',
      gridOff: '12-Col Grid',
      printBtn: 'Print CV',
      editionSwitch: 'Tiếng Việt',
    },
    masthead: {
      overline: 'PERSONAL BROADSHEET • BUSINESS ANALYSIS • FRONTEND • UI/UX DESIGN',
      wordmark: 'The Lys Chronicle',
      motto: '“Clarifying business needs, crafting thoughtful interfaces with an eye for detail.”',
      leftEarLabel: 'Open To Work',
      leftEarLines: ['Intern / Full-time', 'in Ho Chi Minh City'],
      rightEarLabel: 'Editor & Author',
      rightEarLines: ['Truong Thi Kim Ly', 'Lys · Roxanne'],
      datelineLeft: 'THU DUC, HO CHI MINH CITY — PORTFOLIO 2026',
      datelineCenter: 'FPT UNIVERSITY • SOFTWARE ENGINEERING',
      datelineRight: 'BA CHUC, AN GIANG → SAIGON • AQUARIUS',
    },
    nav: [
      { id: 'front-page', label: 'Front Page' },
      { id: 'selected-works', label: 'Projects' },
      { id: 'technical-ledger', label: 'Skills Ledger' },
      { id: 'career-chronicle', label: 'Journey & Certs' },
      { id: 'telegraph', label: 'Classifieds & Wire' },
    ],
    ticker: {
      label: 'EXTRA WIRE',
      items: [
        'AWARDED HONORABLE STUDENT OF TRIMESTER (SUMMER 2026) — FPT UNIVERSITY',
        'PERFECT 10.0/10 IN UI/UX DESIGN · 9.3/10 MOBILE · 8.8/10 WEB DESIGN',
        'SONOTHECA OFFLINE MUSIC PLAYER NOW LIVE ON VERCEL',
        'CITYFIX SEP490 CAPSTONE — REACT · TYPESCRIPT · ANT DESIGN',
        'HISTORICAL VR 360° & LEAFLET MAP DEPLOYED ONLINE',
        'INTERNATIONAL INTERNSHIP ALUMNA — FPT SOFTWARE MANILA',
        'OPEN FOR INTERN / FULL-TIME ROLES: BA · FRONTEND · UI/UX',
      ],
    },
    hero: {
      kicker: 'FRONT PAGE DOSSIER • SOFTWARE ENGINEERING',
      byline: 'By Truong Thi Kim Ly (Lys / Roxanne)',
      headline: 'Bridging Business Analysis, UI/UX Craft & Shipped Frontend Products',
      deck: 'Final-year Software Engineering student at FPT University HCMC — aspiring Business Analyst, Frontend Developer, and UI/UX Designer backed by ERD/SQL modeling, Coursera UX & SDLC credentials, and live Vercel React deployments.',
      plateImage: '/images/portrait-sea.jpg',
      plateCaptionLabel: 'Front-Page Portrait:',
      plateCaptionText:
        'Truong Thi Kim Ly (Lys / Roxanne) — final-year Software Engineering student at FPT University HCMC, passionate about UI/UX craft, music, and reading.',
      plateCredit: 'EDITORIAL PORTRAIT • SAIGON',
      datelineCity: 'HO CHI MINH CITY — ',
      paragraphs: [
        'Hello! I am Truong Thi Kim Ly — also known as Lys or Roxanne, born on February 6, 2004 (Aquarius) in Ba Chuc, An Giang Province, and currently based in Thu Duc, Ho Chi Minh City.',
        'As a final-year Software Engineering student at FPT University (2022–2026) with an international internship at FPT Software Manila (Philippines), an exchange program in Penang (Malaysia), and 6 Coursera certificates spanning UX Research & Design, SDLC, and Software Development, I approach products holistically across Business Analysis, UI/UX Design, Frontend Engineering, and QA.',
        'Outside of coursework, I love listening to music, reading newspapers, and taking walks — passions that directly inspired my offline music player Sonotheca and student used-book platform BookSoul. I am actively seeking Intern or Entry-level Full-time roles.',
      ],
      primaryCta: 'Explore 9 Projects & Demos',
      secondaryCta: 'Send a Telegraph',
      highlightsTitle: 'FRONT-PAGE HIGHLIGHTS • AT A GLANCE',
      highlightsCode: 'INDEX · 2026',
      highlights: [
        { value: '10.0 / 10', label: 'UI/UX Design', sub: 'WDU203c · FPT University' },
        { value: 'Summer 2026', label: 'Honorable Student', sub: 'Certificate of Merit' },
        { value: '9 Projects', label: '6 Live Demos', sub: 'CityFix · BookSoul · Vercel' },
        { value: '2 Countries', label: 'PH & Malaysia', sub: 'FPT Software · TAR UMT' },
      ],
    },
    sidebar: {
      telemetryTitle: 'Personal Dossier',
      telemetryCode: 'PROFILE',
      avatar: '/images/avatar-lys.jpg',
      avatarName: 'Truong Thi Kim Ly',
      avatarSub: 'Lys · Roxanne • SE181957',
      telemetry: [
        { key: 'Full Name', val: 'Truong Thi Kim Ly' },
        { key: 'Alias', val: 'Lys / Roxanne', rose: true },
        { key: 'Born', val: 'Feb 06, 2004 (Aquarius)' },
        { key: 'Hometown', val: 'Ba Chuc, An Giang' },
        { key: 'Based In', val: 'Thu Duc, HCMC' },
        { key: 'Focus', val: 'BA · Frontend · UI/UX', rose: true },
        { key: 'Seeking', val: 'Intern / Full-time', rose: true },
      ],
      dispatchesTitle: 'Latest GitHub & Milestones',
      dispatchesCode: 'WIRE',
      dispatches: [
        {
          date: 'OCT 2026',
          tag: 'HONOR',
          title: 'Honorable Student of Trimester (Summer 2026)',
          body: 'Awarded Certificate of Merit by FPT University (Decision 1394/QD-DHFPT) with 10.0/10 in UI/UX Design and 9.3/10 in Mobile Programming.',
        },
        {
          date: 'DEC 2026',
          tag: 'DEPLOYED',
          title: 'Shipped Sonotheca Music Player on Vercel',
          body: 'Personal web & mobile music player featuring IndexedDB offline storage, browser audio metadata parsing, and theme presets.',
        },
        {
          date: 'SEP–DEC 2026',
          tag: 'CAPSTONE',
          title: 'Contributed UI Polish to CityFix (SEP490)',
          body: 'Delivered UI fixes and pull requests on an urban infrastructure issue reporting monorepo built with React, TypeScript, Ant Design, and React Native.',
        },
      ],
      quote:
        '“Great digital products start with understanding real user needs, mapping clear workflows, and finishing every interface detail with care.”',
      quoteCite: '— Press Notes by Lys • Hobbies: Music, Reading Newspapers & Walking',
    },
    projectsSection: {
      kicker: 'SECTION II',
      title: 'GitHub Repositories & Featured Case Studies',
      folio: 'PAGE 02 — 9 PROJECTS',
      filters: [
        { key: 'all', label: 'All Works (9)' },
        { key: 'frontend', label: 'Frontend & Live Demos' },
        { key: 'ba-ux', label: 'BA, ERD & UI/UX' },
        { key: 'game', label: 'EdTech & Games' },
        { key: 'qa-sql', label: 'SQL, QA & Social' },
      ],
      readMore: 'Open Full Clipping →',
      liveDemoBadge: 'Live Demo ↗',
      featuredLabel: 'LEAD FEATURE',
      items: [
        {
          id: 'sonotheca',
          issue: 'GITHUB 01 • LATEST',
          categories: ['frontend', 'ba-ux'],
          categoryLabel: 'Web Music App • Frontend & UI/UX',
          year: 'Dec 2026',
          featured: true,
          image: '/images/project-sonotheca.jpg',
          mediaType: 'screenshot',
          browserSlug: 'sonotheca.vercel.app',
          title: 'Sonotheca — Offline-First Personal Music Player With Theme Presets',
          subtitle:
            'A richly styled React + Vite music player that parses local audio ID3 metadata right in the browser, persists playlists in IndexedDB, and supports switchable visual themes.',
          summary:
            'Inspired by my love for music, Sonotheca pairs expressive custom styling (`themePresets.js` + 150KB+ CSS craftsmanship) with resilient offline storage (`idb`) and a mobile companion layout — deployed live on Vercel.',
          metrics: [
            { value: 'Live', label: 'Vercel Deployed' },
            { value: 'IndexedDB', label: 'Offline Library' },
            { value: 'Themes', label: 'Custom Presets' },
          ],
          stack: ['React', 'Vite', 'JavaScript', 'CSS3', 'IndexedDB (idb)', 'music-metadata-browser', 'Vercel'],
          problem:
            'Listening to local audio collections in the browser often loses track metadata, cover artwork, and playlists on refresh while lacking curated visual aesthetics.',
          solution:
            'Integrated `music-metadata-browser` for client-side tag/cover extraction, persisted library state with `idb` (IndexedDB), and structured modular `themePresets.js` for seamless mood switching.',
          snippet: `// Client-side audio metadata parsing & IndexedDB persistence
import { parseBlob } from 'music-metadata-browser';
import { openDB } from 'idb';

const meta = await parseBlob(audioFile);
const track = { title: meta.common.title, artist: meta.common.artist };`,
          liveUrl: 'https://sonotheca.vercel.app',
          repoUrl: 'https://github.com/lystruongg/Sonotheca',
        },
        {
          id: 'cityfix-capstone',
          issue: 'CAPSTONE • SEP490',
          categories: ['frontend', 'ba-ux'],
          categoryLabel: 'Capstone Project • Smart City',
          year: 'Sep – Dec 2026',
          featured: false,
          image: '/images/project-cityfix.jpg',
          mediaType: 'screenshot',
          browserSlug: 'cityfix.cloud',
          title: 'CityFix — Urban Issue Reporting & Management Platform (SEP490)',
          subtitle:
            'A TypeScript monorepo combining a React Native citizen reporting app with a real-time React + Ant Design + Redux Toolkit administration dashboard.',
          summary:
            'Contributed UI/UX refinements and merged pull requests (`feature/fix-ui`) across the SEP490 graduation capstone, improving visual consistency and component usability for real-time urban issue workflows.',
          metrics: [
            { value: 'Monorepo', label: 'Web + Mobile' },
            { value: 'TypeScript', label: 'Ant Design + Redux' },
            { value: 'Realtime', label: 'STOMP / SockJS' },
          ],
          stack: ['TypeScript', 'React', 'Vite', 'Ant Design', 'Redux Toolkit', 'React Native', 'STOMP/SockJS'],
          problem:
            'Municipal issue tracking involves complex real-time statuses across mobile reporters and web administrators, where layout inconsistencies quickly slow down operations.',
          solution:
            'Worked within a team Git PR workflow (`feature/fix-ui` → `main`) to audit, refine, and standardize dashboard views, modals, and interface responsiveness.',
          snippet: `// CityFix SEP490 Monorepo Structure
cityFix-FrontEnd/
├── mobile/  # React Native app for citizen issue reports
├── web/     # React + Vite + TS + Ant Design + Redux Toolkit
└── shared/  # Shared TypeScript types & helpers`,
          liveUrl: 'https://cityfix.cloud',
          repoUrl: 'https://github.com/sep490-capstone-project/cityFix-FrontEnd',
        },
        {
          id: 'historical-vr',
          issue: 'GITHUB 02 • EDTECH',
          categories: ['frontend', 'ba-ux', 'game'],
          categoryLabel: 'EdTech • 360° VR & Maps',
          year: 'May – Jun 2026',
          featured: false,
          image: '/images/project-historical-vr.jpg',
          mediaType: 'screenshot',
          browserSlug: 'historical-vr.vercel.app',
          title: 'Historical VR — Interactive 360° & Map-Based Learning Platform',
          subtitle:
            'An educational web platform pairing interactive Leaflet historical maps with immersive 360° virtual exploration — deployed live on Vercel.',
          summary:
            'Combined requirement analysis, user journey mapping, React + Tailwind CSS + React-Leaflet implementation, and end-to-end UI/UX validation of 360° scenes.',
          metrics: [
            { value: 'Vercel', label: 'Live Demo' },
            { value: '360° VR', label: 'Leaflet Map' },
            { value: 'UX + QA', label: 'E2E Tested' },
          ],
          stack: ['React', 'Vite', 'Tailwind CSS', 'Leaflet / React-Leaflet', 'React Router', 'UI/UX & QA'],
          problem:
            'Dense historical theory lessons often struggle to keep students engaged, while spatial 360° interfaces require careful navigation design to avoid disorientation.',
          solution:
            'Anchored historical milestones onto an interactive Leaflet map linked directly to 360° scenes, verifying every route and visual breakpoint before launch.',
          snippet: `// Historical_VR Application Layout
src/
├── router/      # Routing across overview, interactive map & 360° scenes
├── data/        # Historical milestone coordinates & study notes
└── components/  # React-Leaflet map & virtual viewing modules`,
          liveUrl: 'https://historical-vr.vercel.app',
          repoUrl: 'https://github.com/lystruongg/Historical_VR',
        },
        {
          id: 'hiv-treatment-system',
          issue: 'SWP391 • HEALTHCARE',
          categories: ['frontend', 'ba-ux', 'qa-sql'],
          categoryLabel: 'Healthcare Web • BA, UI & QA',
          year: 'May – Jul 2025',
          featured: false,
          image: '/images/project-chronos.jpg',
          browserSlug: 'github.com/lystruong/swphivproject',
          title: 'SWP HIV Project — Appointment & Treatment Tracking System',
          subtitle:
            'A privacy-conscious healthcare web platform built with React, Ant Design, Tailwind CSS, Redux Toolkit, Framer Motion, and Chart.js/Recharts.',
          summary:
            'Contributed requirement analysis, functional specs, multi-role user flows, and manual/integration QA across a 340KB+ React healthcare application.',
          metrics: [
            { value: 'SWP391', label: 'Core SE Project' },
            { value: 'Charts + UI', label: 'AntD & Recharts' },
            { value: 'BA + QA', label: 'User Flow & Test' },
          ],
          stack: ['React', 'Ant Design', 'Tailwind CSS', 'Redux Toolkit', 'Framer Motion', 'Chart.js / Recharts', 'BA & QA'],
          problem:
            'Coordinating confidential medical appointments and ongoing treatment milestones across patients and clinicians requires unambiguous multi-role flows and zero UX friction.',
          solution:
            'Mapped clear end-to-end User Flows and functional documentation, supported data visualization views, and partnered with developers via issue tracking to close UX and functional defects.',
          snippet: `// Production dependencies from swphivproject (React + Vite)
"dependencies": [
  "react", "antd", "tailwindcss", "@reduxjs/toolkit",
  "framer-motion", "chart.js", "recharts", "@testing-library/react"
]`,
          liveUrl: null,
          repoUrl: 'https://github.com/lystruong/swphivproject',
        },
        {
          id: 'pico-sql-db',
          issue: 'DBI202 • BA & SQL',
          categories: ['ba-ux', 'qa-sql'],
          categoryLabel: 'Database & Business Analysis',
          year: 'Fall 2024 – 2025',
          featured: false,
          image: '/images/project-pico-erd.jpg',
          mediaType: 'diagram',
          browserSlug: 'github.com/lystruong/picosqldb_dbi',
          title: 'Web Pico — Requirements, ERD Modeling & SQL Database Design',
          subtitle:
            'End-to-end e-commerce systems analysis package: User Requirements (UR), Entity-Relationship (ER), Logical Design (LD), ERD diagram, and executable SQL schema.',
          summary:
            'Demonstrates structured Business Analysis and data modeling fundamentals — moving systematically from retail business rules to normalized entities and `QL_WEBPICO_ASM_GROUP04.sql`.',
          metrics: [
            { value: 'UR · ER · LD', label: 'Full BA Docs' },
            { value: 'ERD', label: 'Data Modeling' },
            { value: 'SQL Script', label: 'Schema & Queries' },
          ],
          stack: ['User Requirements', 'ER Modeling', 'Logical Design', 'ERD Diagram', 'SQL Server', 'Documentation'],
          problem:
            'Electronics retail systems juggle complex relationships across catalog inventory, orders, customers, and warranties that break down without rigorous normalization.',
          solution:
            'Authored structured 3-stage BA documentation (`UR` → `ER` → `LD`), mapped visual relationships in `ERD_ASM.jpg`, and implemented the full SQL database script.',
          snippet: `// Deliverables in lystruong/picosqldb_dbi
├── DB-SE1812-UR-...-LyTTK-...docx  # User Requirements Document
├── DB_SE1812_ER_...-LyTTK-...docx  # Entity-Relationship Analysis
├── DB_SE1812_LD_...-LyTTK-...docx  # Logical Database Design
├── ERD_ASM.jpg                     # Visual ERD Blueprint
└── QL_WEBPICO_ASM_GROUP04.sql      # Executable SQL Implementation`,
          liveUrl: null,
          repoUrl: 'https://github.com/lystruong/picosqldb_dbi',
        },
        {
          id: 'bomb-game',
          issue: 'GITHUB 03 • GAME',
          categories: ['frontend', 'game'],
          categoryLabel: 'Gamification • React Web Game',
          year: 'Aug – Sep 2026',
          featured: false,
          image: '/images/project-bomb-game.jpg',
          mediaType: 'screenshot',
          browserSlug: 'bomb-game-alpha.vercel.app',
          title: 'Ho Chi Minh Thought Quiz — Interactive Bomb Defusal Game',
          subtitle:
            'A timed browser quiz game built with React, Vite, and pure CSS that transforms classroom theory review into an energetic bomb-defusal challenge.',
          summary:
            'Designed and coded from scratch with zero external UI libraries, focusing on snappy interaction states, visual tension, and instant playability on Vercel.',
          metrics: [
            { value: 'Vercel', label: 'Live Game' },
            { value: 'Pure CSS', label: 'Zero UI Lib' },
            { value: 'Timer', label: 'Defusal Quiz' },
          ],
          stack: ['React', 'Vite', 'JavaScript', 'Custom CSS', 'Game UX', 'Vercel'],
          problem:
            'Static multiple-choice review sheets rarely hold student attention during group presentations or exam prep.',
          solution:
            'Gamified course questions into a countdown defusal loop with clear visual feedback for correct answers, penalties, and round completion.',
          snippet: `// Lightweight React Game Architecture
src/
├── App.jsx      # Round state machine, countdown timer & quiz engine
├── App.css      # Custom visual feedback & alert animations
└── assets/      # Game imagery and interactive cues`,
          liveUrl: 'https://bomb-game-alpha.vercel.app',
          repoUrl: 'https://github.com/lystruongg/bomb-game',
        },
        {
          id: 'word-game',
          issue: 'GITHUB 04 • PUZZLE',
          categories: ['frontend', 'game'],
          categoryLabel: 'Web Puzzle • Crossword Game',
          year: 'Aug 2026',
          featured: false,
          image: '/images/project-word-game.jpg',
          mediaType: 'screenshot',
          browserSlug: 'word-game-phi-beige.vercel.app',
          title: 'Crossword Game — Interactive Browser Word Puzzle',
          subtitle:
            'A crisp, responsive crossword web app built with React, Tailwind CSS, and celebratory `canvas-confetti` feedback upon completion.',
          summary:
            'Structured clean puzzle data separation (`data.js`) for easy clue updates, paired with intuitive grid interactions and live deployment on Vercel.',
          metrics: [
            { value: 'Vercel', label: 'Live Puzzle' },
            { value: 'Tailwind', label: 'Clean Grid' },
            { value: 'Confetti', label: 'Fun UX' },
          ],
          stack: ['React', 'Vite', 'Tailwind CSS', 'canvas-confetti', 'JavaScript', 'Vercel'],
          problem:
            'Browser crossword apps often suffer from cluttered clue panels and lack rewarding completion feedback.',
          solution:
            'Separated crossword grid definitions into `data.js`, styled a scannable responsive layout with Tailwind CSS, and added `canvas-confetti` celebration triggers.',
          snippet: `// Celebratory feedback on puzzle completion
import confetti from 'canvas-confetti';

if (isAllWordsSolved) {
  confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
}`,
          liveUrl: 'https://word-game-phi-beige.vercel.app',
          repoUrl: 'https://github.com/lystruongg/word_game',
        },
        {
          id: 'used-book-platform',
          issue: 'EXE101/201 • LIVE',
          categories: ['frontend', 'ba-ux', 'qa-sql'],
          categoryLabel: 'Entrepreneurship • BookSoul (EXE)',
          year: 'Feb 2026 – Present',
          featured: false,
          image: '/images/project-folio.jpg',
          mediaType: 'engraving',
          browserSlug: 'booksoul.io.vn',
          title: 'BookSoul — Used Book Trading Platform for Students (EXE)',
          subtitle:
            'An Experiential Entrepreneurship (EXE101/EXE201 — 8.5 & 8.3/10) web platform live at booksoul.io.vn, combining User Story planning with Postman API and SQL verification.',
          summary:
            'Co-developed BookSoul for university students to buy and trade used books online: gathered user requirements, authored User Stories, planned features, tested APIs with Postman, and verified SQL integrity.',
          metrics: [
            { value: 'Live Web', label: 'booksoul.io.vn' },
            { value: '8.5 & 8.3', label: 'EXE101/201 Score' },
            { value: 'BA + QA', label: 'Postman & SQL' },
          ],
          stack: ['EXE101 / EXE201', 'Business Analysis', 'User Stories', 'Postman API', 'SQL', 'Web Platform'],
          problem:
            'Students needed a trustworthy online channel to exchange textbooks while keeping listing statuses and orders accurately synchronized across UI and database.',
          solution:
            'Translated student needs into traceable User Stories and test suites for booksoul.io.vn, running Postman API checks and SQL integrity queries after every release.',
          snippet: `-- SQL integrity check for completed transactions on BookSoul
SELECT b.book_id, b.title, b.status, o.order_state
FROM books b
JOIN book_orders o ON b.book_id = o.book_id
WHERE o.order_state = 'COMPLETED' AND b.status <> 'SOLD';`,
          liveUrl: 'https://booksoul.io.vn/',
          repoUrl: 'https://github.com/lystruongg',
        },
        {
          id: 'light-of-life',
          issue: 'SSG104 • SOCIAL',
          categories: ['qa-sql'],
          categoryLabel: 'Social Venture • Light of Life',
          year: 'Summer 2024',
          featured: false,
          image: '/images/project-candle.jpg',
          mediaType: 'photo',
          browserSlug: 'github.com/lystruong/lightoflife-ssg104',
          videoUrl: '/media/light-of-life.mp4',
          videoTitle: 'Light of Life handmade candle campaign reel',
          title: 'Light of Life — Charity Handmade Candle Fundraising Project',
          subtitle:
            'A student-led SSG104 social initiative selling handmade candles for charity — complete with customer tracking (`customers_list.xlsx`), fanpage outreach, and pitch decks.',
          summary:
            'Built real-world operational habits in catalog management, Excel customer/order tracking, stakeholder presentation, and team fundraising coordination.',
          metrics: [
            { value: 'SSG104', label: 'Social Project' },
            { value: 'Excel Ops', label: 'Order Tracking' },
            { value: '100%', label: 'Charity Mission' },
          ],
          stack: ['Business Operations', 'Customer Tracking (Excel)', 'Presentation', 'Fanpage Comms', 'Teamwork'],
          problem:
            'Running a volunteer fundraising campaign requires clear tracking of customer orders, product variants, and transparent charity proceeds.',
          solution:
            'Maintained structured customer logs in `customers_list.xlsx`, produced presentation decks, and coordinated Light of Life fanpage communications.',
          snippet: `// Archived artifacts in lystruong/lightoflife-ssg104-su24
├── customers_list.xlsx             # Customer & order tracking ledger
├── light_of_life slides            # Project report & pitch slides
└── link fanpage Light of Life      # Community campaign channel`,
          liveUrl: null,
          repoUrl: 'https://github.com/lystruong/lightoflife-ssg104-su24',
        },
      ],
    },
    skillsSection: {
      kicker: 'SECTION III',
      title: 'Technical Specimen & Skills Ledger',
      folio: 'PAGE 03 — CAPABILITIES',
      colTech: 'Skill / Tool',
      colNotes: 'Real Project Application',
      colLevel: 'Level',
      groups: [
        {
          code: 'SEC-01 • FRONTEND & UI/UX',
          title: 'Frontend & Interface Design',
          skills: [
            { name: 'React / Vite', note: 'Sonotheca, CityFix, Historical VR, SWP HIV', level: 4 },
            { name: 'HTML5 / CSS3 / Tailwind', note: 'Responsive UI, WED201c, Theme Presets', level: 4 },
            { name: 'JavaScript / TypeScript', note: 'Redux Toolkit, Ant Design, Framer Motion', level: 4 },
            { name: 'Figma & UX Research', note: 'Coursera UX Cert, Wireframes & Polish', level: 4 },
          ],
        },
        {
          code: 'SEC-02 • BUSINESS ANALYSIS',
          title: 'Business Analysis & Process',
          skills: [
            { name: 'UR · ER · Logical Design', note: 'Web Pico Systems Analysis (DBI202)', level: 4 },
            { name: 'User Stories & Flows', note: 'Draw.io, Multi-role Workflows & Specs', level: 4 },
            { name: 'Agile / Scrum & SDLC', note: 'SDLC Cert & FPT Software Manila', level: 4 },
            { name: 'Microsoft Office', note: 'Word, Excel Ops Tracking, PowerPoint', level: 4 },
          ],
        },
        {
          code: 'SEC-03 • TECH, QA & DEPLOY',
          title: 'Data, Testing & Delivery',
          skills: [
            { name: 'SQL (SQL Server, MySQL)', note: 'ERD Modeling, Schema Scripts & QA', level: 4 },
            { name: 'Postman & Manual QA', note: 'API Testing, Test Cases, Regression QA', level: 4 },
            { name: 'Git / GitHub / Vercel', note: 'Branching, PR Workflows & Live Deploys', level: 4 },
            { name: 'Java & IndexedDB', note: 'Java OOP Apps & Offline Web Storage', level: 3 },
          ],
        },
        {
          code: 'SEC-04 • LANGUAGES & SOFT',
          title: 'Languages & Collaboration',
          skills: [
            { name: 'English', note: 'IELTS Prep & International Internship Use', level: 4 },
            { name: 'Japanese', note: '2 University Semesters (Basic)', level: 2 },
            { name: 'Communication', note: 'Cross-cultural Teamwork & Clarity', level: 4 },
            { name: 'Critical Thinking', note: 'Detail-oriented & Fast Self-learner', level: 4 },
          ],
        },
      ],
    },
    chronicleSection: {
      kicker: 'SECTION IV',
      title: 'Education, Global Experience & Certificates',
      folio: 'PAGE 04 — JOURNEY',
      entries: [
        {
          period: 'SEP 2025 — NOV 2025',
          role: 'International Internship Program',
          org: 'FPT Software • Manila, Philippines',
          photo: '/images/photo-manila.jpg',
          photoCaption: 'Press photo: Team project review at FPT Software Manila, Philippines (2025).',
          points: [
            'Participated in an international internship program in a multicultural corporate environment at FPT Software Philippines.',
            'Gained firsthand exposure to real-world software development lifecycles and Agile/Scrum workflows.',
            'Supported team coordination, progress tracking, and daily workplace communication in English.',
            'Completed guided training in professional work ethic, communication, and collaborative delivery.',
          ],
        },
        {
          period: 'SEP 2023 — OCT 2023',
          role: 'International Study Program (Intensive English)',
          org: 'TAR UMT (Tunku Abdul Rahman University) • Penang, Malaysia',
          photo: '/images/photo-tar-cer.jpg',
          photoCaption: 'Certificate of Completion — Intensive English Programme at TAR UMT Penang (2023).',
          points: [
            'Completed a one-month Intensive English and cultural exchange program at TAR UMT in Penang, Malaysia.',
            'Strengthened English communication skills, adaptability, and cross-cultural teamwork.',
          ],
        },
        {
          period: 'SEP 2022 — EXPECTED 2026',
          role: 'Bachelor of Software Engineering',
          org: 'FPT University • Ho Chi Minh City',
          points: [
            'Built a solid technical foundation in Java OOP, JavaScript/TypeScript, SQL Server/MySQL database design, SDLC/STLC, and Web/Mobile development.',
            'Delivered diverse real-world projects spanning SEP490 CityFix, SWP391 HIV System, DBI202 Pico Database, and live personal apps on Vercel.',
            'Completed 2 semesters of Japanese, earned 6 Coursera certificates, and actively prepare for IELTS.',
          ],
        },
      ],
      manifestoTitle: 'Core Strengths',
      manifestoCode: 'VALUES',
      manifesto: [
        'Cross-functional bridge: connecting Business Analysis (UR/ER/ERD), UI/UX Design, and hands-on Frontend engineering.',
        'Bias for shipping: multiple live Vercel web apps backed by clean, inspectable GitHub repositories.',
        'Detail-driven quality: QA and SQL testing habits help catch logic gaps and UI regressions early.',
        'Global adaptability: strengthened through international programs in Malaysia and the Philippines.',
      ],
      achievements: {
        title: 'Honors & Academic Record',
        code: 'HONORS',
        awardTitle: 'Honorable Student of Trimester — Summer 2026',
        awardSub: 'FPT University Certificate of Merit • Decision No. 1394/QD-DHFPT (Oct 28, 2026) • SE181957',
        highlights: [
          { name: 'UI/UX Design (WDU203c)', score: '10.0 / 10' },
          { name: 'Mobile Programming (PRM393)', score: '9.3 / 10' },
          { name: 'Elementary Japanese A1.1 & A1.2', score: '9.2 & 9.3' },
          { name: 'Web Design (WED201c)', score: '8.8 / 10' },
          { name: 'Entrepreneurship 1 & 2 (EXE)', score: '8.5 & 8.3' },
          { name: 'React Frontend (FER202) & Web Project', score: '8.0 & 8.1' },
        ],
        viewPdfLabel: 'View PDF',
        downloadPdfLabel: 'Download ↓',
        pdfs: [
          {
            id: 'honorable-student',
            title: 'Certificate of Merit — Honorable Student (Summer 2026)',
            meta: 'Official Award • FPT University • PDF',
            url: '/docs/honorable-student-summer-2026.pdf',
            filename: 'TruongThiKimLy_HonorableStudent_Summer2026.pdf',
          },
          {
            id: 'academic-transcript',
            title: 'Official Academic Transcript (SE181957)',
            meta: 'FPT University Transcript • 3 Pages • PDF',
            url: '/docs/academic-transcript-se181957.pdf',
            filename: 'TruongThiKimLy_AcademicTranscript_SE181957.pdf',
          },
        ],
      },
      certificatesTitle: 'Coursera Certificates',
      certificatesCode: '6 CERTS',
      certificatesLinkLabel: 'Open Coursera PDF Archive on GitHub ↗',
      certificates: [
        'User Experience Research and Design',
        'Software Development Lifecycle (SDLC)',
        'Amazon Junior Software Developer',
        'Web Design for Everybody: Basics of Web Development & Coding',
        'Core Java for Complete Beginners',
        'Academic Skills for University Success',
      ],
      educationTitle: 'Personal Note',
      personalPhoto: '/images/personal-aodai.jpg',
      personalPhotoCaption: 'Heritage Saigon mood — pastel silk Ao Dai by vintage louvered shutters.',
      educationLines: [
        'Born Feb 6, 2004 (Aquarius) in Ba Chuc, An Giang.',
        'Hobbies: listening to music, reading newspapers, and walking — bringing calm observation to digital craft.',
      ],
    },
    contactSection: {
      kicker: 'SECTION V',
      title: 'Classifieds & Telegraph Office',
      folio: 'PAGE 05 — CONTACT',
      adTitle: 'SEEKING INTERN / FULL-TIME ROLES',
      adBody:
        'Actively looking for Intern or Entry-level Full-time opportunities in Ho Chi Minh City (or Hybrid/Remote) to contribute and grow in:',
      adServices: [
        'Business Analyst (Intern / Fresher)',
        'Frontend Developer (React, Vite, JS/TS, Tailwind)',
        'UI/UX Designer (Figma, UX Research & UI Polish)',
      ],
      directoryTitle: 'DIRECT DIRECTORY',
      officeHoursTitle: 'TELEGRAPH OFFICE HOURS',
      officeHoursText:
        'Replies within 24 hours (Mon – Sat, GMT+7). Available for onsite interviews in Ho Chi Minh City or online calls.',
      floralPhoto: '/images/personal-roses.jpg',
      floralCaption: 'Thank you for taking the time to read The Lys Chronicle.',
      copyEmail: 'Copy Email Address',
      copiedEmail: 'Email Copied ✓',
      telegraphTitle: 'Send a Telegraph to Lys',
      telegraphCode: 'WIRE-2026',
      nameLabel: 'Your Name / Company',
      namePlaceholder: 'e.g. Hiring Manager — Studio ABC',
      emailLabel: 'Return Email Address',
      emailPlaceholder: 'hr@company.com',
      subjectLabel: 'Subject Line',
      subjectPlaceholder: 'Internship / Full-time Opportunity (BA · FE · UI/UX)',
      messageLabel: 'Telegraph Message',
      messagePlaceholder: 'Share role details, interview schedule, or a quick hello...',
      submitBtn: 'Stamp & Dispatch Wire',
      sentStamp: 'STAMPED • LOGGED',
      sentNote: 'Message logged (preview mode). You can also reach out directly at',
    },
    modal: {
      archiveLabel: 'PROJECT DOSSIER • THE LYS CHRONICLE',
      close: 'Close [ESC]',
      problemTitle: 'Context & Challenge',
      solutionTitle: 'Approach & Contribution',
      snippetTitle: 'Architecture / Deliverable Excerpt',
      visitLive: 'Open Live Demo',
      viewRepo: 'View GitHub Repo',
    },
    footer: {
      colophon:
        'Truong Thi Kim Ly (Lys / Roxanne) • Software Engineering, FPT University HCMC • Business Analysis · Frontend · UI/UX.',
      backToTop: '↑ Return to Masthead',
    },
  },
};

export const EDITIONS = protectTypographyTree(RAW_EDITIONS);
