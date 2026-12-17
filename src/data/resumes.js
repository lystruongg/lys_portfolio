/**
 * 1-Page A4 Curriculum Vitae Data
 * 3 Role Tracks (general, ba, frontend) × 2 Languages (vi, en) = 6 CVs
 * Clean professional CV copy (no newspaper jargon), real clickable links,
 * Skills + Core Strengths & Workflow + Education + Languages.
 */

import { protectTypographyTree } from '../utils/typography';

export const RESUME_ROLES = [
  { id: 'general', labelVi: 'CV Chung (IT)', labelEn: 'General IT', fileSlug: 'General-IT' },
  { id: 'ba', labelVi: 'Business Analyst', labelEn: 'Business Analyst', fileSlug: 'Business-Analyst' },
  { id: 'frontend', labelVi: 'Frontend & UI/UX', labelEn: 'Frontend & UI-UX', fileSlug: 'Frontend-UIUX' },
];

export const RESUME_STUDIO_UI = {
  vi: {
    studioKicker: 'HỒ SƠ ỨNG TUYỂN • CHUẨN 1 TRANG A4',
    studioTitle: 'Trình Xem & Tải CV (PDF / PNG)',
    roleLabel: 'Vị trí ứng tuyển',
    langLabel: 'Ngôn ngữ',
    paperLabel: 'Màu nền giấy',
    paperRose: 'Giấy Hồng Nhạt',
    paperWhite: 'Trắng Tiết Kiệm Mực',
    downloadPdf: 'Tải PDF (1 Trang A4)',
    downloadPng: 'Tải Ảnh PNG',
    printNative: 'In / Lưu PDF',
    exportingPdf: 'Đang tạo PDF...',
    exportingPng: 'Đang tạo PNG...',
    close: 'Đóng [ESC]',
    fitNote: 'Chuẩn A4 (210 × 297mm) • Gọn 1 trang duy nhất • Toàn bộ link trong PDF đều bấm được.',
  },
  en: {
    studioKicker: 'CURRICULUM VITAE • STRICT 1-PAGE A4',
    studioTitle: 'CV Preview & Export (PDF / PNG)',
    roleLabel: 'Role Track',
    langLabel: 'Language',
    paperLabel: 'Paper Background',
    paperRose: 'Blush Rose',
    paperWhite: 'Crisp White',
    downloadPdf: 'Download PDF (1-Page A4)',
    downloadPng: 'Download PNG',
    printNative: 'Print',
    exportingPdf: 'Generating PDF...',
    exportingPng: 'Generating PNG...',
    close: 'Close [ESC]',
    fitNote: 'Exact A4 (210 × 297mm) • Strictly 1 page • All links inside exported PDF are clickable.',
  },
};

const CONTACTS = {
  vi: {
    info: [
      { label: 'truongly439@gmail.com', href: 'mailto:truongly439@gmail.com' },
      { label: '0378 052 785', href: 'tel:+84378052785' },
      { label: 'Thủ Đức, TP.HCM', href: null },
    ],
    links: [
      { label: 'Portfolio: lys-portfolio-phi.vercel.app', href: 'https://lys-portfolio-phi.vercel.app/' },
      { label: 'github.com/lystruongg', href: 'https://github.com/lystruongg' },
      { label: 'linkedin.com/in/lys-trương-374780276', href: 'https://www.linkedin.com/in/lys-trương-374780276' },
    ],
  },
  en: {
    info: [
      { label: 'truongly439@gmail.com', href: 'mailto:truongly439@gmail.com' },
      { label: '+84 378 052 785', href: 'tel:+84378052785' },
      { label: 'Thu Duc, HCMC', href: null },
    ],
    links: [
      { label: 'Portfolio: lys-portfolio-phi.vercel.app', href: 'https://lys-portfolio-phi.vercel.app/' },
      { label: 'github.com/lystruongg', href: 'https://github.com/lystruongg' },
      { label: 'linkedin.com/in/lys-trương-374780276', href: 'https://www.linkedin.com/in/lys-trương-374780276' },
    ],
  },
};

const SHARED_EXPERIENCE = {
  vi: [
    {
      role: 'Thực Tập Sinh Quốc Tế — FPT Software',
      place: 'Manila, Philippines',
      period: '09/2025 – 11/2025',
      bullets: [
        'Tiếp cận quy trình phát triển phần mềm thực tế theo Agile/Scrum trong môi trường doanh nghiệp đa văn hóa.',
        'Phối hợp theo dõi tiến độ nhóm và giao tiếp công việc hằng ngày bằng tiếng Anh.',
      ],
    },
    {
      role: 'Chương Trình Học Tập Trao Đổi Quốc Tế',
      place: 'Penang, Malaysia',
      period: '09/2023 – 10/2023',
      bullets: [
        'Hoàn thành 1 tháng học tập & giao lưu văn hóa quốc tế, rèn luyện tiếng Anh và kỹ năng làm việc nhóm.',
      ],
    },
  ],
  en: [
    {
      role: 'International Internship Program — FPT Software',
      place: 'Manila, Philippines',
      period: 'Sep – Nov 2025',
      bullets: [
        'Gained practical exposure to enterprise Agile/Scrum delivery workflows in a multicultural setting.',
        'Supported team coordination, progress tracking, and daily workplace communication in English.',
      ],
    },
    {
      role: 'International Study Exchange Program',
      place: 'Penang, Malaysia',
      period: 'Sep – Oct 2023',
      bullets: [
        'Completed a 1-month academic and cultural immersion program, strengthening English and teamwork.',
      ],
    },
  ],
};

const SHARED_EDUCATION = {
  vi: {
    school: 'Đại học FPT TP. Hồ Chí Minh',
    degree: 'Cử nhân Kỹ thuật Phần mềm',
    period: '09/2022 – Dự kiến 2026',
    detail: 'Đề tài tốt nghiệp: CityFix — Nền tảng phản ánh sự cố hạ tầng đô thị và theo dõi xử lý.',
  },
  en: {
    school: 'FPT University, Ho Chi Minh City',
    degree: 'B.Sc. in Software Engineering',
    period: 'Sep 2022 – Expected 2026',
    detail: 'Capstone Thesis: CityFix — Citizen Reporting & Resolution-Tracking Platform for Urban Issues.',
  },
};

const SHARED_LANGUAGES = {
  vi: [
    { name: 'Tiếng Anh', note: 'Đang luyện IELTS • Đọc tài liệu chuyên ngành & giao tiếp quốc tế' },
    { name: 'Tiếng Nhật', note: 'Sơ cấp A1.2 • Hoàn thành 2 học kỳ tại Đại học FPT' },
  ],
  en: [
    { name: 'English', note: 'IELTS Prep • Technical documentation & international workplace use' },
    { name: 'Japanese', note: 'Elementary A1.2 • Completed 2 university semesters' },
  ],
};

const RAW_RESUME_DATA = {
  general: {
    vi: {
      roleBadge: 'SOFTWARE ENGINEER',
      name: 'TRƯƠNG THỊ KIM LÝ',
      headline: 'Intern / Fresher Software Engineer — Frontend · Business Analysis · UI/UX',
      contacts: CONTACTS.vi,
      labels: {
        summary: 'Mục Tiêu Nghề Nghiệp',
        projects: 'Dự Án Tiêu Biểu',
        experience: 'Kinh Nghiệm & Chương Trình Quốc Tế',
        skills: 'Kỹ Năng Chuyên Môn',
        strengths: 'Điểm Mạnh & Phong Cách Làm Việc',
        education: 'Học Vấn',
        languages: 'Ngoại Ngữ',
        footerLeft: 'Trương Thị Kim Lý — Curriculum Vitae',
        footerRight: 'Trang 1 / 1',
      },
      summary:
        'Sinh viên năm cuối Kỹ thuật Phần mềm tại Đại học FPT TP.HCM (tốt nghiệp 2026) có nền tảng toàn diện từ phân tích yêu cầu (BA), phát triển Frontend (React, TypeScript, Tailwind CSS), thiết kế UI/UX (Figma) đến kiểm thử (SQL, Postman). Đã thực tập quốc tế theo Agile/Scrum tại FPT Software Manila và sẵn sàng đóng góp ở vị trí Intern / Fresher.',
      projects: [
        {
          title: 'CityFix — Nền Tảng Phản Ánh Sự Cố Hạ Tầng Đô Thị (SEP490)',
          period: '09/2026 – 12/2026',
          meta: 'React · TypeScript · Vite · Ant Design · Redux Toolkit · React Native · STOMP',
          links: [
            { label: 'cityfix.cloud ↗', href: 'https://cityfix.cloud' },
            { label: 'GitHub ↗', href: 'https://github.com/sep490-capstone-project/cityFix-FrontEnd' },
          ],
          bullets: [
            'Tham gia hệ sinh thái Monorepo gồm Mobile App phản ánh sự cố đô thị và Web Admin cập nhật thời gian thực.',
            'Rà soát, chỉnh sửa lỗi giao diện và nâng cao tính nhất quán UI/UX qua Pull Requests (nhánh feature/fix-ui).',
          ],
        },
        {
          title: 'Sonotheca — Ứng Dụng Nghe Nhạc Cá Nhân Hỗ Trợ Offline',
          period: '12/2026',
          meta: 'React · Vite · JavaScript · CSS3 · IndexedDB (idb) · music-metadata-browser',
          links: [
            { label: 'sonotheca.vercel.app ↗', href: 'https://sonotheca.vercel.app' },
            { label: 'GitHub ↗', href: 'https://github.com/lystruongg/Sonotheca' },
          ],
          bullets: [
            'Tự thiết kế giao diện tùy biến đa chủ đề (themePresets.js) và triển khai trực tuyến ứng dụng trên Vercel.',
            'Tích hợp đọc metadata/ảnh bìa tệp âm thanh trên trình duyệt và lưu thư viện cục bộ bằng IndexedDB.',
          ],
        },
        {
          title: 'BookSoul — Nền Tảng Mua Bán & Trao Đổi Sách Cũ (Môn EXE101/201)',
          period: '02/2026 – Hiện tại',
          meta: 'Entrepreneurship (EXE) · Requirement Analysis · User Stories · Postman API · SQL',
          links: [
            { label: 'booksoul.io.vn ↗', href: 'https://booksoul.io.vn/' },
          ],
          bullets: [
            'Đồng phát triển dự án khởi nghiệp môn EXE kết nối sinh viên mua bán và trao đổi sách cũ trực tuyến.',
            'Thu thập yêu cầu người dùng, lập kế hoạch tính năng, kiểm thử API bằng Postman và đối chiếu dữ liệu SQL.',
          ],
        },
        {
          title: 'SWP391 — Hệ Thống Đặt Lịch Khám & Theo Dõi Điều Trị HIV',
          period: '05/2025 – 07/2025',
          meta: 'React · Ant Design · Tailwind · Redux Toolkit · Recharts · Draw.io · Figma',
          links: [
            { label: 'GitHub Repo ↗', href: 'https://github.com/lystruong/swphivproject' },
          ],
          bullets: [
            'Phân tích yêu cầu đa vai trò, vẽ User Flow/đặc tả chức năng và thực hiện kiểm thử UI/UX, tích hợp cùng đội dev.',
          ],
        },
      ],
      experience: SHARED_EXPERIENCE.vi,
      education: SHARED_EDUCATION.vi,
      strengths: [
        'Tư duy liên ngành: kết nối mượt mà giữa phân tích nghiệp vụ (BA), thiết kế UI/UX và lập trình Frontend.',
        'Cẩn trọng chi tiết: nền tảng kiểm thử QA và SQL giúp phát hiện sớm lỗi logic và sai lệch giao diện.',
        'Chủ động học hỏi nhanh: tự triển khai nhiều sản phẩm web thực tế và tiếp thu góp ý tích cực.',
        'Sẵn sàng làm việc nhóm theo Agile/Scrum và giao tiếp trong môi trường đa văn hóa.',
      ],
      skills: [
        { group: 'Frontend & UI/UX', items: 'React, Vite, JS (ES6+), TypeScript, HTML5/CSS3, Tailwind CSS, Ant Design, Figma' },
        { group: 'BA & Kiểm thử', items: 'Requirement Analysis, User Stories, User Flow (Draw.io), ERD, Manual QA, Postman' },
        { group: 'Backend & CSDL', items: 'NodeJS, Express, MongoDB, SQL Server, MySQL, Java, Git/GitHub PR, Vercel' },
      ],
      languages: SHARED_LANGUAGES.vi,
    },
    en: {
      roleBadge: 'SOFTWARE ENGINEER',
      name: 'TRUONG THI KIM LY',
      headline: 'Intern / Fresher Software Engineer — Frontend · Business Analysis · UI/UX',
      contacts: CONTACTS.en,
      labels: {
        summary: 'Professional Summary',
        projects: 'Selected Projects',
        experience: 'International Experience',
        skills: 'Technical Skills',
        strengths: 'Core Strengths & Work Style',
        education: 'Education',
        languages: 'Languages',
        footerLeft: 'Truong Thi Kim Ly — Curriculum Vitae',
        footerRight: 'Page 1 / 1',
      },
      summary:
        'Final-year Software Engineering student at FPT University HCMC (graduating 2026) with a cross-functional foundation in Frontend Development (React, TypeScript, Tailwind CSS), Business Analysis (Requirements, ERD, SQL), UI/UX Design (Figma), and QA (Postman). Equipped with multicultural Agile/Scrum exposure from FPT Software Manila.',
      projects: [
        {
          title: 'CityFix — Urban Infrastructure Issue Reporting Platform (SEP490)',
          period: 'Sep – Dec 2026',
          meta: 'React · TypeScript · Vite · Ant Design · Redux Toolkit · React Native · STOMP',
          links: [
            { label: 'cityfix.cloud ↗', href: 'https://cityfix.cloud' },
            { label: 'GitHub ↗', href: 'https://github.com/sep490-capstone-project/cityFix-FrontEnd' },
          ],
          bullets: [
            'Contributed to a TypeScript monorepo pairing a React Native citizen app with a real-time React admin dashboard.',
            'Audited and resolved UI/UX defects via Git pull requests (feature/fix-ui) to improve layout consistency.',
          ],
        },
        {
          title: 'Sonotheca — Offline-First Personal Music Player',
          period: 'Dec 2026',
          meta: 'React · Vite · JavaScript · CSS3 · IndexedDB (idb) · music-metadata-browser',
          links: [
            { label: 'sonotheca.vercel.app ↗', href: 'https://sonotheca.vercel.app' },
            { label: 'GitHub ↗', href: 'https://github.com/lystruongg/Sonotheca' },
          ],
          bullets: [
            'Designed and shipped a customizable browser music player with switchable theme presets live on Vercel.',
            'Implemented browser-side ID3 metadata/artwork extraction and persistent offline storage via IndexedDB.',
          ],
        },
        {
          title: 'BookSoul — Used Book Trading Platform (EXE101/201 Course)',
          period: 'Feb 2026 – Present',
          meta: 'Entrepreneurship (EXE) · Requirement Analysis · User Stories · Postman API · SQL',
          links: [
            { label: 'booksoul.io.vn ↗', href: 'https://booksoul.io.vn/' },
          ],
          bullets: [
            'Co-developed an Experiential Entrepreneurship web platform enabling students to trade used books online.',
            'Gathered user requirements, planned features, tested APIs via Postman, and verified SQL database records.',
          ],
        },
        {
          title: 'SWP391 — HIV Appointment & Treatment Tracking System',
          period: 'May – Jul 2025',
          meta: 'React · Ant Design · Tailwind · Redux Toolkit · Recharts · Draw.io · Figma',
          links: [
            { label: 'GitHub Repo ↗', href: 'https://github.com/lystruong/swphivproject' },
          ],
          bullets: [
            'Analyzed multi-role requirements, mapped User Flows/specs, and ran functional, UI/UX, and integration QA with devs.',
          ],
        },
      ],
      experience: SHARED_EXPERIENCE.en,
      education: SHARED_EDUCATION.en,
      strengths: [
        'Cross-functional mindset: bridges Business Analysis, UI/UX clarity, and hands-on Frontend execution.',
        'Quality-driven detail: QA and SQL testing habits catch logic gaps and UI regressions early.',
        'Proactive self-learner: ships live web apps independently and adapts rapidly to feedback.',
        'Team-ready collaborator experienced with Agile/Scrum and multicultural English communication.',
      ],
      skills: [
        { group: 'Frontend & UI/UX', items: 'React, Vite, JS (ES6+), TypeScript, HTML5/CSS3, Tailwind CSS, Ant Design, Figma' },
        { group: 'BA & QA', items: 'Requirement Analysis, User Stories, User Flows (Draw.io), ERD, Manual QA, Postman' },
        { group: 'Backend & Data', items: 'NodeJS, Express, MongoDB, SQL Server, MySQL, Java, Git/GitHub PR, Vercel' },
      ],
      languages: SHARED_LANGUAGES.en,
    },
  },

  ba: {
    vi: {
      roleBadge: 'BUSINESS ANALYST',
      name: 'TRƯƠNG THỊ KIM LÝ',
      headline: 'Intern / Fresher Business Analyst — Requirements · Data Modeling · Agile',
      contacts: CONTACTS.vi,
      labels: {
        summary: 'Mục Tiêu Nghề Nghiệp',
        projects: 'Dự Án Phân Tích Nghiệp Vụ & Hệ Thống',
        experience: 'Kinh Nghiệm Quốc Tế',
        skills: 'Năng Lực Chuyên Môn BA',
        strengths: 'Điểm Mạnh & Kỹ Năng Mềm',
        education: 'Học Vấn',
        languages: 'Ngoại Ngữ',
        footerLeft: 'Trương Thị Kim Lý — Business Analyst CV',
        footerRight: 'Trang 1 / 1',
      },
      summary:
        'Sinh viên năm cuối Kỹ thuật Phần mềm ĐH FPT TP.HCM định hướng Business Analyst, kết nối hiệu quả giữa yêu cầu nghiệp vụ và đội ngũ kỹ thuật. Có kinh nghiệm viết tài liệu UR/ER/Functional Specs, mô hình hóa ERD & truy vấn SQL, vẽ User Flow (Draw.io, Figma) và thực tập Agile/Scrum tại FPT Software Manila.',
      projects: [
        {
          title: 'Web Pico — Phân Tích Yêu Cầu & Thiết Kế CSDL Bán Lẻ (DBI202)',
          period: 'Thu 2024',
          meta: 'User Requirements (UR) · ER · Logical Design (LD) · ERD · SQL Server',
          links: [
            { label: 'GitHub Docs & SQL ↗', href: 'https://github.com/lystruong/picosqldb_dbi' },
          ],
          bullets: [
            'Soạn thảo trọn bộ 3 lớp tài liệu phân tích hệ thống (UR, ER, LD) cho nghiệp vụ bán lẻ điện máy.',
            'Thiết kế sơ đồ ERD chuẩn hóa (sản phẩm, kho, đơn hàng, khách hàng) và triển khai script SQL Server.',
          ],
        },
        {
          title: 'SWP391 — Hệ Thống Đặt Lịch Khám & Theo Dõi Điều Trị HIV',
          period: '05/2025 – 07/2025',
          meta: 'Requirement Analysis · Functional Specs · User Flow · Figma · QA',
          links: [
            { label: 'GitHub Repo ↗', href: 'https://github.com/lystruong/swphivproject' },
          ],
          bullets: [
            'Phân tích nghiệp vụ đa vai trò (bệnh nhân, bác sĩ, quản trị), thiết kế User Flow và đặc tả chức năng.',
            'Xây dựng kịch bản kiểm thử bám sát yêu cầu nghiệp vụ; phối hợp đội dev xử lý lỗi qua issue tracker.',
          ],
        },
        {
          title: 'BookSoul — Nền Tảng Mua Bán & Trao Đổi Sách Cũ (Môn EXE101/201)',
          period: '02/2026 – Hiện tại',
          meta: 'Entrepreneurship (EXE) · Requirement Gathering · User Stories · Postman · SQL',
          links: [
            { label: 'booksoul.io.vn ↗', href: 'https://booksoul.io.vn/' },
          ],
          bullets: [
            'Thu thập nhu cầu sinh viên cho dự án khởi nghiệp EXE, viết User Stories và hỗ trợ lập kế hoạch tính năng.',
            'Viết Test Case từ User Stories, kiểm thử API bằng Postman và truy vấn SQL xác minh toàn vẹn dữ liệu.',
          ],
        },
        {
          title: 'Light of Life — Dự Án Kinh Doanh Nến Gây Quỹ Từ Thiện (SSG104)',
          period: 'Hè 2024',
          meta: 'Business Operations · Excel Tracking · PowerPoint · Coordination',
          links: [
            { label: 'GitHub Hồ Sơ ↗', href: 'https://github.com/lystruong/lightoflife-ssg104-su24' },
          ],
          bullets: [
            'Tổ chức bảng Excel quản lý khách hàng/đơn hàng, báo cáo minh bạch quỹ thiện nguyện và điều phối nhóm.',
          ],
        },
      ],
      experience: SHARED_EXPERIENCE.vi,
      education: SHARED_EDUCATION.vi,
      strengths: [
        'Cầu nối Business – Tech: hiểu cấu trúc API, CSDL và Frontend nên trao đổi yêu cầu chính xác với Dev/QA.',
        'Tư duy hệ thống & trực quan hóa: chuyển hóa yêu cầu phức tạp thành User Flow, Wireframe và tài liệu rõ ràng.',
        'Tư duy phản biện & kiểm chứng: đặt câu hỏi làm rõ edge cases, rà soát kỹ luồng nghiệp vụ trước khi bàn giao.',
        'Quản lý thời gian, trình bày mạch lạc và phối hợp hiệu quả trong nhóm đa văn hóa.',
      ],
      skills: [
        { group: 'Business Analysis', items: 'Requirement Analysis, UR/ER/LD, User Stories, Functional Specs, Use Case, Agile/Scrum, SDLC/STLC' },
        { group: 'Mô hình & Công cụ', items: 'Draw.io (Flowchart, ERD), Figma (Wireframe & UI Review), Jira / Trello, MS Office (Excel, Word, PPT)' },
        { group: 'Dữ liệu & Kỹ thuật', items: 'SQL (SQL Server, MySQL), Postman (API Testing), Manual QA, Đọc hiểu React / JS / NodeJS' },
      ],
      languages: SHARED_LANGUAGES.vi,
    },
    en: {
      roleBadge: 'BUSINESS ANALYST',
      name: 'TRUONG THI KIM LY',
      headline: 'Intern / Fresher Business Analyst — Requirements · Data Modeling · Agile',
      contacts: CONTACTS.en,
      labels: {
        summary: 'Professional Summary',
        projects: 'Business Analysis & Systems Projects',
        experience: 'International Experience',
        skills: 'BA & Technical Competencies',
        strengths: 'Core Strengths & Soft Skills',
        education: 'Education',
        languages: 'Languages',
        footerLeft: 'Truong Thi Kim Ly — Business Analyst CV',
        footerRight: 'Page 1 / 1',
      },
      summary:
        'Detail-oriented final-year Software Engineering student at FPT University HCMC aspiring to grow as a Business Analyst. Bridges stakeholder objectives and technical delivery through UR/ER/Functional Specs, User Stories, ERD & SQL modeling, User Flows (Draw.io, Figma), and Agile/Scrum collaboration at FPT Software Manila.',
      projects: [
        {
          title: 'Web Pico — E-Commerce Requirements & SQL Database Design (DBI202)',
          period: 'Fall 2024',
          meta: 'User Requirements (UR) · ER · Logical Design (LD) · ERD · SQL Server',
          links: [
            { label: 'GitHub Docs & SQL ↗', href: 'https://github.com/lystruong/picosqldb_dbi' },
          ],
          bullets: [
            'Authored a 3-stage systems analysis package (UR, ER, Logical Design) for retail e-commerce operations.',
            'Modeled a normalized ERD (products, inventory, orders, customers) and implemented SQL Server scripts.',
          ],
        },
        {
          title: 'SWP391 — HIV Appointment & Treatment Tracking System',
          period: 'May – Jul 2025',
          meta: 'Requirement Analysis · Functional Specs · User Flows · Figma · QA',
          links: [
            { label: 'GitHub Repo ↗', href: 'https://github.com/lystruong/swphivproject' },
          ],
          bullets: [
            'Analyzed multi-role workflows (patients, clinicians, admins), producing Functional Specs and User Flows.',
            'Built requirement-traceable test scenarios and partnered with developers to resolve logic and UI defects.',
          ],
        },
        {
          title: 'BookSoul — Used Book Trading Platform (EXE101/201 Course)',
          period: 'Feb 2026 – Present',
          meta: 'Entrepreneurship (EXE) · Requirement Gathering · User Stories · Postman · SQL',
          links: [
            { label: 'booksoul.io.vn ↗', href: 'https://booksoul.io.vn/' },
          ],
          bullets: [
            'Elicited student needs for an EXE entrepreneurship venture, authored User Stories, and planned features.',
            'Validated endpoints via Postman, verified database accuracy with SQL queries, and ran regression QA.',
          ],
        },
        {
          title: 'Light of Life — Charity Handmade Candle Project (SSG104)',
          period: 'Summer 2024',
          meta: 'Business Operations · Excel Ledger · Presentation · Coordination',
          links: [
            { label: 'GitHub Archive ↗', href: 'https://github.com/lystruong/lightoflife-ssg104-su24' },
          ],
          bullets: [
            'Maintained Excel customer/order trackers and coordinated team fulfillment for transparent fundraising.',
          ],
        },
      ],
      experience: SHARED_EXPERIENCE.en,
      education: SHARED_EDUCATION.en,
      strengths: [
        'Business-to-Tech bridge: understands APIs, SQL schemas, and Frontend constraints to write unambiguous specs.',
        'Visual problem solver: translates complex business rules into clear User Flows, ERDs, and wireframes.',
        'Critical thinking & QA rigor: proactively spots workflow edge cases before handoff to engineering.',
        'Structured communicator experienced in multicultural teamwork and Agile/Scrum cadence.',
      ],
      skills: [
        { group: 'Business Analysis', items: 'Requirement Analysis, UR/ER/LD, User Stories, Functional Specs, Use Cases, Agile/Scrum, SDLC/STLC' },
        { group: 'Modeling & Tools', items: 'Draw.io (Flowcharts, ERD), Figma (Wireframe & UI Review), Jira / Trello, MS Office (Excel, Word, PPT)' },
        { group: 'Data & Tech Edge', items: 'SQL (SQL Server, MySQL), Postman (API Testing), Manual QA, Reading React / JS / NodeJS' },
      ],
      languages: SHARED_LANGUAGES.en,
    },
  },

  frontend: {
    vi: {
      roleBadge: 'FRONTEND & UI/UX',
      name: 'TRƯƠNG THỊ KIM LÝ',
      headline: 'Intern / Fresher Frontend Developer & UI/UX Designer — React · TypeScript · Figma',
      contacts: CONTACTS.vi,
      labels: {
        summary: 'Mục Tiêu Nghề Nghiệp',
        projects: 'Dự Án Frontend & UI/UX (Kèm Live Demo)',
        experience: 'Kinh Nghiệm Quốc Tế',
        skills: 'Kỹ Năng Frontend & Thiết Kế',
        strengths: 'Tư Duy Thiết Kế & Quy Trình',
        education: 'Học Vấn',
        languages: 'Ngoại Ngữ',
        footerLeft: 'Trương Thị Kim Lý — Frontend & UI/UX CV',
        footerRight: 'Trang 1 / 1',
      },
      summary:
        'Sinh viên năm cuối Kỹ thuật Phần mềm ĐH FPT TP.HCM theo đuổi Frontend Development & UI/UX Design, sở hữu nhiều sản phẩm web xây dựng bằng React, Vite, TypeScript, Tailwind CSS đã deploy trực tuyến trên Vercel. Kết hợp tư duy trải nghiệm người dùng rõ ràng, mắt thẩm mỹ chỉn chu và nền tảng kiểm thử UI/UX kỹ lưỡng.',
      projects: [
        {
          title: 'Sonotheca — Ứng Dụng Nghe Nhạc Cá Nhân Offline & Theme Presets',
          period: '12/2026',
          meta: 'React · Vite · JavaScript · CSS3 · IndexedDB (idb) · music-metadata-browser',
          links: [
            { label: 'sonotheca.vercel.app ↗', href: 'https://sonotheca.vercel.app' },
            { label: 'GitHub ↗', href: 'https://github.com/lystruongg/Sonotheca' },
          ],
          bullets: [
            'Thiết kế hệ thống đổi chủ đề giao diện (themePresets.js) với CSS thủ công tinh gọn, triển khai trên Vercel.',
            'Đọc tự động metadata/ảnh bìa tệp nhạc tại trình duyệt và lưu thư viện offline bền vững qua IndexedDB.',
          ],
        },
        {
          title: 'CityFix — Nền Tảng Quản Lý Sự Cố Đô Thị (SEP490 Capstone)',
          period: '09/2026 – 12/2026',
          meta: 'React · TypeScript · Vite · Ant Design · Redux Toolkit · React Native',
          links: [
            { label: 'cityfix.cloud ↗', href: 'https://cityfix.cloud' },
            { label: 'GitHub ↗', href: 'https://github.com/sep490-capstone-project/cityFix-FrontEnd' },
          ],
          bullets: [
            'Đóng góp rà soát và tinh chỉnh UI/UX trên Monorepo gồm Web Admin Dashboard và ứng dụng di động.',
            'Thực hiện Pull Requests nhánh feature/fix-ui nhằm đồng bộ bảng dữ liệu, modal và bố cục đáp ứng.',
          ],
        },
        {
          title: 'Historical VR — Bản Đồ Tương Tác & Không Gian Học Tập 360°',
          period: '05/2026 – 06/2026',
          meta: 'React · Vite · Tailwind CSS · React Router · Leaflet / React-Leaflet',
          links: [
            { label: 'historical-vr.vercel.app ↗', href: 'https://historical-vr.vercel.app' },
            { label: 'GitHub ↗', href: 'https://github.com/lystruongg/Historical_VR' },
          ],
          bullets: [
            'Xây dựng hành trình học tập kết nối bản đồ tương tác Leaflet tới không gian ảo 360° với Tailwind CSS.',
            'Kiểm thử UI/UX end-to-end trên từng điểm chạm tương tác để đảm bảo chuyển cảnh mượt mà.',
          ],
        },
        {
          title: 'BookSoul — Nền Tảng Mua Bán & Trao Đổi Sách Cũ (Môn EXE101/201)',
          period: '02/2026 – Hiện tại',
          meta: 'Entrepreneurship (EXE) · Web Platform · User Flow · UI/UX Review · QA',
          links: [
            { label: 'booksoul.io.vn ↗', href: 'https://booksoul.io.vn/' },
          ],
          bullets: [
            'Đồng xây dựng nền tảng sách cũ trực tuyến môn EXE, tham gia phân tích hành trình người dùng và rà soát UI/UX.',
          ],
        },
      ],
      experience: SHARED_EXPERIENCE.vi,
      education: SHARED_EDUCATION.vi,
      strengths: [
        'Tư duy Design-to-Code: chuyển hóa mượt mà từ User Flow & bản vẽ Figma thành component React sạch, tái sử dụng.',
        'Chú trọng trải nghiệm đọc & tương tác: cân chỉnh khoảng cách, tương phản màu, responsive và chống vỡ layout.',
        'Quen thuộc quy trình Git Branch & Pull Request khi phối hợp sửa lỗi UI trong nhóm dự án lớn.',
        'Kết hợp kỹ năng QA để tự rà soát trạng thái rỗng, lỗi hiển thị và tương tác trước khi phát hành.',
      ],
      skills: [
        { group: 'Frontend Stack', items: 'React, Vite, JavaScript (ES6+), TypeScript, HTML5, CSS3, Tailwind CSS, Ant Design, Redux Toolkit, React Router' },
        { group: 'UI/UX Design', items: 'Figma, UX Research, Wireframing, User Flows (Draw.io), Design Tokens, Responsive UI, UI Review' },
        { group: 'Web APIs & Tools', items: 'IndexedDB, Leaflet, Git/GitHub (Branch & PR), Vercel Deploy, NodeJS/Express, Postman' },
      ],
      languages: SHARED_LANGUAGES.vi,
    },
    en: {
      roleBadge: 'FRONTEND & UI/UX',
      name: 'TRUONG THI KIM LY',
      headline: 'Intern / Fresher Frontend Developer & UI/UX Designer — React · TypeScript · Figma',
      contacts: CONTACTS.en,
      labels: {
        summary: 'Professional Summary',
        projects: 'Frontend & UI/UX Projects (With Live Demos)',
        experience: 'International Experience',
        skills: 'Frontend & Design Skills',
        strengths: 'Design Craft & Workflow',
        education: 'Education',
        languages: 'Languages',
        footerLeft: 'Truong Thi Kim Ly — Frontend & UI/UX CV',
        footerRight: 'Page 1 / 1',
      },
      summary:
        'Final-year Software Engineering student at FPT University HCMC focused on Frontend Development & UI/UX Design, shipping responsive React, Vite, TypeScript, and Tailwind CSS applications live on Vercel. Blends user-flow clarity, visual craft, and thorough UI/UX quality assurance to create clean interfaces.',
      projects: [
        {
          title: 'Sonotheca — Offline-First Personal Music Player & Themes',
          period: 'Dec 2026',
          meta: 'React · Vite · JavaScript · CSS3 · IndexedDB (idb) · music-metadata-browser',
          links: [
            { label: 'sonotheca.vercel.app ↗', href: 'https://sonotheca.vercel.app' },
            { label: 'GitHub ↗', href: 'https://github.com/lystruongg/Sonotheca' },
          ],
          bullets: [
            'Crafted an expressive browser music player with switchable themePresets.js and custom CSS, live on Vercel.',
            'Implemented browser-side ID3 metadata/artwork parsing and persistent offline playlists with IndexedDB.',
          ],
        },
        {
          title: 'CityFix — Urban Infrastructure Issue Platform (SEP490)',
          period: 'Sep – Dec 2026',
          meta: 'React · TypeScript · Vite · Ant Design · Redux Toolkit · React Native',
          links: [
            { label: 'cityfix.cloud ↗', href: 'https://cityfix.cloud' },
            { label: 'GitHub ↗', href: 'https://github.com/sep490-capstone-project/cityFix-FrontEnd' },
          ],
          bullets: [
            'Audited and polished UI/UX components across a TypeScript monorepo (React web dashboard & mobile app).',
            'Merged feature/fix-ui pull requests to improve table alignment, modals, and layout consistency.',
          ],
        },
        {
          title: 'Historical VR — Interactive Map & 360° Learning Platform',
          period: 'May – Jun 2026',
          meta: 'React · Vite · Tailwind CSS · React Router · Leaflet / React-Leaflet',
          links: [
            { label: 'historical-vr.vercel.app ↗', href: 'https://historical-vr.vercel.app' },
            { label: 'GitHub ↗', href: 'https://github.com/lystruongg/Historical_VR' },
          ],
          bullets: [
            'Built an interactive study flow linking Leaflet historical maps to 360° virtual scenes using Tailwind CSS.',
            'Executed end-to-end UI/UX quality checks across breakpoints prior to Vercel deployment.',
          ],
        },
        {
          title: 'BookSoul — Used Book Trading Platform (EXE101/201 Course)',
          period: 'Feb 2026 – Present',
          meta: 'Entrepreneurship (EXE) · Web Platform · User Flows · UI/UX Review · QA',
          links: [
            { label: 'booksoul.io.vn ↗', href: 'https://booksoul.io.vn/' },
          ],
          bullets: [
            'Co-built an online student book-trading venture for EXE, refining user flows and web interface quality.',
          ],
        },
      ],
      experience: SHARED_EXPERIENCE.en,
      education: SHARED_EDUCATION.en,
      strengths: [
        'Design-to-Code execution: translates User Flows and Figma mockups into clean, reusable React components.',
        'Visual & UX discipline: attentive to typography, contrast, responsive spacing, and crisp interaction states.',
        'Collaborative Git workflow: comfortable resolving UI issues via clean branches and Pull Requests.',
        'QA-informed polish: validates edge cases, responsiveness, and layout stability before shipping.',
      ],
      skills: [
        { group: 'Frontend Stack', items: 'React, Vite, JavaScript (ES6+), TypeScript, HTML5, CSS3, Tailwind CSS, Ant Design, Redux Toolkit, React Router' },
        { group: 'UI/UX Design', items: 'Figma, UX Research, Wireframing, User Flows (Draw.io), Design Tokens, Responsive UI, UI Review' },
        { group: 'Web APIs & Tools', items: 'IndexedDB, Leaflet, Git/GitHub (Branch & PR), Vercel Deploy, NodeJS/Express, Postman' },
      ],
      languages: SHARED_LANGUAGES.en,
    },
  },
};

export const RESUME_DATA = protectTypographyTree(RAW_RESUME_DATA);
