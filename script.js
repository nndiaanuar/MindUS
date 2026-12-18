/* ============================================================
   MINDUS STUDIO — INTERACTIONS
   1. EN / BM Language Switch (real content change)
   2. Mobile Menu
   3. Portfolio Filter
   4. Scroll Reveal
   ============================================================ */

const translations = {
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_services: "Services",
    nav_work: "Our Work",
    nav_contact: "Contact",

    hero_eyebrow: "CREATIVE STUDIO · MALAYSIA",
    hero_title_1: "IDEAS INTO",
    hero_title_2: "IMPACT.",
    hero_sub: "We turn creative ideas into meaningful solutions that help brands move forward.",
    hero_cta_1: "Explore Our Services",
    hero_cta_2: "Let's Work Together",

    pill_1: "Strategy First",
    pill_2: "Design with meaning",
    pill_3: "Built to Progress",

    marquee_1: "IDEAS INTO IMPACT",
    marquee_2: "YOUR DIGITAL SOLUTION",

    about_label: "ABOUT MINDUS",
    about_title: "WE THINK BEYOND THE ORDINARY.",
    about_p1: "MindUS Studio is a creative studio driven by ideas, strategy and meaningful execution.",
    about_p2: "We bring creativity and functionality together to help businesses, brands and individuals communicate, connect and grow.",
    about_p3: "From digital experiences to physical productions, we believe every idea deserves thoughtful execution.",

    stat_1: "Hybrid Design",
    stat_2: "Bilingual",
    stat_3: "Ideas & Execution",

    services_label: "OUR SERVICES",
    services_title: "WOULD YOU MINDUS TO SERVE YOU?",
    services_sub: "Four core pillars — built to take your brand from concept to execution.",

    svc1_title: "Creative & Branding",
    svc1_desc: "Building visual identities and creative materials that reflect your brand's character.",
    svc2_title: "Digital & Marketing",
    svc2_desc: "Helping brands build digital presence and connect with their audience.",
    svc3_title: "Content & Production",
    svc3_desc: "Producing engaging visual content that tells your brand's story.",
    svc4_title: "Printing & Merchandise",
    svc4_desc: "Turning ideas into physical products through our trusted printing partner network.",

    work_label: "OUR WORK",
    work_title: "WORK THAT SPEAKS.",
    work_sub: "A collection of ideas, collaborations and creative work brought to life.",

    filter_all: "All",
    filter_branding: "Branding & Identity",
    filter_graphic: "Graphic Design",
    filter_digital: "Digital & Social",
    filter_content: "Content Production",
    filter_print: "Printing & Merch",

    proj1_title: "Brand Relaunch — MindUS",
    proj1_desc: "Poster series & visual identity system",
    proj2_title: "Social Campaign Kit",
    proj2_desc: "Content strategy & template system",
    proj3_title: "Editorial & Print Collateral",
    proj3_desc: "Typography-led graphic system",
    proj4_title: "Apparel & Merchandise",
    proj4_desc: "Production coordination & mockups",
    proj5_title: "Studio Photography & Reels",
    proj5_desc: "Product & lifestyle visuals",
    proj6_title: "Concept Identity Study",
    proj6_desc: "Selected concept work",

    why_label: "WHY MINDUS",
    why_title: "MORE THAN JUST DELIVERABLES.",
    why_p1: "We believe working with a creative studio should be about more than receiving a finished product. It's about progress, purpose and continuous improvement.",

    prin1_title: "Strategy First",
    prin1_desc: "Every idea starts with direction.",
    prin2_title: "Design With Meaning",
    prin2_desc: "Every detail has a purpose.",
    prin3_title: "Built to Progress",
    prin3_desc: "Every project is an opportunity to grow.",

    process_label: "OUR PROCESS",
    process_title: "How we take ideas to impact",
    step1_title: "DISCOVER",
    step1_desc: "Understand your brand, goals and requirements.",
    step2_title: "PLAN",
    step2_desc: "Develop the direction and creative strategy.",
    step3_title: "CREATE",
    step3_desc: "Transform ideas into creative solutions.",
    step4_title: "EXECUTE",
    step4_desc: "Bring the approved project to life.",
    step5_title: "DELIVER",
    step5_desc: "Complete the project and move forward.",

    contact_label: "LET'S WORK TOGETHER",
    contact_title: "LET'S MAKE SOMETHING HAPPEN.",
    contact_sub: "Have an idea, a project or simply want to explore possibilities? We'd love to hear from you.",
    btn_whatsapp: "WhatsApp Us",
    btn_email: "Email Us",
    btn_ig: "@mindus.my",

    footer_tagline: "Made with intention. Built with creativity.",
    footer_socials: "Socials",
    footer_contact: "Contact",
    footer_explore: "Explore",
    footer_rights: "All rights reserved."
  },

  bm: {
    nav_home: "Laman Utama",
    nav_about: "Mengenai Kami",
    nav_services: "Perkhidmatan",
    nav_work: "Portfolio",
    nav_contact: "Hubungi Kami",

    hero_eyebrow: "STUDIO KREATIF · MALAYSIA",
    hero_title_1: "DARI IDEA KE",
    hero_title_2: "IMPAK.",
    hero_sub: "Kami menghidupkan idea kreatif menjadi sesuatu yang bermakna untuk membantu jenama berkembang lebih jauh.",
    hero_cta_1: "Kenali Perkhidmatan Kami",
    hero_cta_2: "Jom Bekerjasama",

    pill_1: "Strategi Berarah",
    pill_2: "Reka Bentuk Bermakna",
    pill_3: "Sentiasa Berkembang",

    marquee_1: "DARI IDEA KE IMPAK",
    marquee_2: "SOLUSI DIGITAL ANDA",

    about_label: "MENGENAI MINDUS",
    about_title: "KREATIVITI TANPA BATASAN.",
    about_p1: "MindUS Studio ialah sebuah studio kreatif yang menggabungkan idea, strategi dan kreativiti untuk menghasilkan sesuatu yang bermakna.",
    about_p2: "Kami menggabungkan kreativiti dengan fungsi untuk membantu perniagaan, jenama dan individu menyampaikan idea, membina hubungan serta berkembang.",
    about_p3: "Daripada pengalaman digital hinggalah kepada hasil produksi fizikal, kami percaya setiap idea mempunyai potensi untuk direalisasikan dengan baik.",

    stat_1: "Reka Bentuk Pelbagai",
    stat_2: "Dwibahasa",
    stat_3: "Idea & Kreativiti",

    services_label: "APA YANG KAMI TAWARKAN",
    services_title: "PERLUKAN SENTUHAN KREATIF? MINDUS SEDIA MEMBANTU.",
    services_sub: "Empat bidang utama yang membantu membawa jenama anda daripada perancangan kepada realiti.",

    svc1_title: "Kreatif & Penjenamaan",
    svc1_desc: "Membentuk identiti visual dan bahan kreatif yang mencerminkan keunikan serta karakter jenama anda.",
    svc2_title: "Digital & Pemasaran",
    svc2_desc: "Membantu jenama membina kehadiran digital dan mendekati pelanggan melalui strategi pemasaran yang bersesuaian.",
    svc3_title: "Kandungan & Produksi",
    svc3_desc: "Menghasilkan kandungan visual yang menarik untuk menyampaikan cerita dan identiti jenama anda.",
    svc4_title: "Percetakan & Merchandise",
    svc4_desc: "Merealisasikan idea kepada produk fizikal melalui rangkaian rakan percetakan yang dipercayai.",

    work_label: "PORTFOLIO KAMI",
    work_title: "HASIL KREATIVITI, BUKTI KARYA.",
    work_sub: "Lihat himpunan idea, kolaborasi dan projek kreatif yang telah kami jayakan.",

    filter_all: "Semua",
    filter_branding: "Penjenamaan & Identiti",
    filter_graphic: "Reka Bentuk Grafik",
    filter_digital: "Digital & Media Sosial",
    filter_content: "Produksi Kandungan",
    filter_print: "Percetakan & Merchandise",

    proj1_title: "Penjenamaan Semula — MindUS",
    proj1_desc: "Siri poster dan identiti visual jenama",
    proj2_title: "Kit Kempen Media Sosial",
    proj2_desc: "Strategi kandungan dan templat kreatif",
    proj3_title: "Reka Bentuk Editorial & Cetakan",
    proj3_desc: "Reka bentuk grafik berasaskan tipografi",
    proj4_title: "Pakaian & Merchandise",
    proj4_desc: "Penyelarasan produksi dan reka bentuk mockup",
    proj5_title: "Fotografi Studio & Reels",
    proj5_desc: "Fotografi produk dan gaya hidup",
    proj6_title: "Eksplorasi Identiti Visual",
    proj6_desc: "Pilihan konsep dan idea kreatif",

    why_label: "KENALI MINDUS",
    why_title: "BUKAN SEKADAR MENYIAPKAN KERJA.",
    why_p1: "Bagi kami, kerjasama dengan studio kreatif bukan sekadar tentang hasil yang diterima. Ia tentang proses, matlamat dan usaha untuk terus menghasilkan sesuatu yang lebih baik.",

    prin1_title: "Strategi Sebagai Asas",
    prin1_desc: "Setiap idea bermula dengan hala tuju yang jelas.",
    prin2_title: "Reka Bentuk Berjiwa",
    prin2_desc: "Setiap perincian membawa makna tersendiri.",
    prin3_title: "Terus Melangkah Ke Hadapan",
    prin3_desc: "Setiap projek membuka ruang untuk berkembang.",

    process_label: "CARA KAMI BEKERJA",
    process_title: "Dari idea, hingga menjadi realiti",
    step1_title: "KENALI",
    step1_desc: "Memahami jenama, matlamat dan keperluan anda.",
    step2_title: "RANCANG",
    step2_desc: "Menentukan hala tuju dan merangka strategi kreatif.",
    step3_title: "HASILKAN",
    step3_desc: "Mengembangkan idea menjadi solusi kreatif.",
    step4_title: "LAKSANAKAN",
    step4_desc: "Merealisasikan projek berdasarkan persetujuan bersama.",
    step5_title: "SERAHKAN",
    step5_desc: "Menyerahkan hasil kerja yang telah disiapkan untuk langkah seterusnya.",

    contact_label: "JOM CIPTA BERSAMA",
    contact_title: "ADA IDEA? JOM REALISASIKANNYA.",
    contact_sub: "Ada idea, merancang projek atau ingin berbincang tentang peluang kerjasama? Kami sedia mendengar daripada anda.",
    btn_whatsapp: "Hubungi Melalui WhatsApp",
    btn_email: "Hantar E-mel",
    btn_ig: "@mindus.my",

    footer_tagline: "Setiap idea bermula dengan tujuan. Setiap hasil lahir daripada kreativiti.",
    footer_socials: "Media Sosial",
    footer_contact: "Hubungi Kami",
    footer_explore: "Terokai",
    footer_rights: "Hak cipta terpelihara."
  }
};

/* --- 1. Language Switch --- */
const langButtons = document.querySelectorAll(".lang-btn");
const i18nNodes = document.querySelectorAll("[data-i18n]");

function setLanguage(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.documentElement.lang = lang === "bm" ? "ms" : "en";

  i18nNodes.forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  langButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  try {
    localStorage.setItem("mindus_lang", lang);
  } catch (e) { /* ignore private mode */ }
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

// Restore saved language
let savedLang = "en";
try { savedLang = localStorage.getItem("mindus_lang") || "en"; } catch (e) { }
setLanguage(savedLang);

/* --- 2. Mobile Menu --- */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* --- 3. Portfolio Filter --- */
const filterButtons = document.querySelectorAll(".filter-btn");
const workCards = document.querySelectorAll(".work-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    filterButtons.forEach((b) => b.classList.toggle("active", b === btn));

    workCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

/* --- 4. Scroll Reveal --- */
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

/* --- Footer Year --- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
