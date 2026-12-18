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
    nav_home: "Utama",
    nav_about: "Tentang",
    nav_services: "Perkhidmatan",
    nav_work: "Hasil Kerja",
    nav_contact: "Hubungi",

    hero_eyebrow: "STUDIO KREATIF · MALAYSIA",
    hero_title_1: "IDEA MENJADI",
    hero_title_2: "IMPAK.",
    hero_sub: "Kami mengubah idea kreatif menjadi penyelesaian bermakna untuk membantu jenama terus berkembang.",
    hero_cta_1: "Terokai Perkhidmatan",
    hero_cta_2: "Mari Bekerjasama",

    pill_1: "Strategi Dahulu",
    pill_2: "Reka dengan Makna",
    pill_3: "Dibina untuk Maju",

    marquee_1: "IDEA MENJADI IMPAK",
    marquee_2: "PENYELESAIAN DIGITAL ANDA",

    about_label: "TENTANG MINDUS",
    about_title: "KAMI BERFIKIR DI LUAR KEBIASAAN.",
    about_p1: "MindUS Studio merupakan sebuah studio kreatif yang berteraskan idea, strategi dan pelaksanaan yang bermakna.",
    about_p2: "Kami menggabungkan kreativiti dan fungsi untuk membantu perniagaan, jenama dan individu berkomunikasi, berhubung serta berkembang.",
    about_p3: "Daripada penyelesaian digital kepada penghasilan produk fizikal, kami percaya setiap idea wajar direalisasikan dengan teliti.",

    stat_1: "Reka Bentuk Hibrid",
    stat_2: "Dwi Bahasa",
    stat_3: "Idea & Pelaksanaan",

    services_label: "PERKHIDMATAN KAMI",
    services_title: "MAHU MINDUS BERKHIDMAT UNTUK ANDA?",
    services_sub: "Empat tunjang utama — dibina untuk membawa jenama anda dari konsep ke pelaksanaan.",

    svc1_title: "Kreatif & Penjenamaan",
    svc1_desc: "Membina identiti visual dan bahan kreatif yang mencerminkan karakter jenama anda.",
    svc2_title: "Digital & Pemasaran",
    svc2_desc: "Membantu jenama membina kehadiran digital dan berhubung dengan audiens.",
    svc3_title: "Kandungan & Produksi",
    svc3_desc: "Menghasilkan kandungan visual yang menarik dan menyampaikan cerita jenama.",
    svc4_title: "Percetakan & Merchandise",
    svc4_desc: "Merealisasikan idea kepada produk fizikal melalui rangkaian rakan pembekal printing kami.",

    work_label: "HASIL KERJA",
    work_title: "KARYA YANG BERCERITA.",
    work_sub: "Himpunan idea, kolaborasi dan hasil kreatif yang direalisasikan dengan penuh tujuan.",

    filter_all: "Semua",
    filter_branding: "Penjenamaan & Identiti",
    filter_graphic: "Reka Bentuk Grafik",
    filter_digital: "Digital & Media Sosial",
    filter_content: "Produksi Kandungan",
    filter_print: "Percetakan & Merch",

    proj1_title: "Pelancaran Semula Jenama — MindUS",
    proj1_desc: "Siri poster & sistem identiti visual",
    proj2_title: "Kit Kempen Media Sosial",
    proj2_desc: "Strategi kandungan & sistem templat",
    proj3_title: "Editorial & Bahan Cetakan",
    proj3_desc: "Sistem grafik berteraskan tipografi",
    proj4_title: "Pakaian & Merchandise",
    proj4_desc: "Penyelarasan produksi & mockup",
    proj5_title: "Fotografi & Reels Studio",
    proj5_desc: "Visual produk & gaya hidup",
    proj6_title: "Kajian Identiti Konsep",
    proj6_desc: "Hasil kerja konsep terpilih",

    why_label: "KENAPA MINDUS",
    why_title: "LEBIH DARIPADA HASIL AKHIR.",
    why_p1: "Kami percaya kerjasama dengan studio kreatif bukan sekadar mendapatkan hasil akhir. Ia tentang perkembangan, tujuan dan penambahbaikan berterusan.",

    prin1_title: "Strategi Dahulu",
    prin1_desc: "Setiap idea bermula dengan hala tuju.",
    prin2_title: "Reka dengan Makna",
    prin2_desc: "Setiap perincian mempunyai tujuan.",
    prin3_title: "Dibina untuk Maju",
    prin3_desc: "Setiap projek adalah peluang untuk berkembang.",

    process_label: "PROSES KAMI",
    process_title: "Bagaimana kami bawa idea kepada impak",
    step1_title: "KENAL PASTI",
    step1_desc: "Kenali jenama, matlamat dan keperluan anda.",
    step2_title: "RANCANG",
    step2_desc: "Merancang hala tuju dan strategi kreatif.",
    step3_title: "CIPTA",
    step3_desc: "Merealisasikan idea kepada penyelesaian kreatif.",
    step4_title: "LAKSANA",
    step4_desc: "Melaksanakan projek berdasarkan persetujuan.",
    step5_title: "SERAH",
    step5_desc: "Menyerahkan hasil kerja dan terus berkembang.",

    contact_label: "MARI BEKERJASAMA",
    contact_title: "MARI HASILKAN SESUATU.",
    contact_sub: "Ada idea, projek atau ingin meneroka peluang kerjasama? Kami sedia mendengar daripada anda.",
    btn_whatsapp: "WhatsApp Kami",
    btn_email: "E-mel Kami",
    btn_ig: "@mindus.my",

    footer_tagline: "Dibina dengan niat. Dihasilkan dengan kreativiti.",
    footer_socials: "Media Sosial",
    footer_contact: "Hubungi",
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
try { savedLang = localStorage.getItem("mindus_lang") || "en"; } catch (e) {}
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
