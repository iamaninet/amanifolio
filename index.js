const DATA = {
  journeyPhases: [
    { icon: "١", label: "الاكتشاف", sub: "التعرّف على البرنامج", feeling: 62, detail: "يبدأ المتعلم بالتعرّف على موضوع النفايات الإلكترونية وأثر الأجهزة غير المستخدمة." },
    { icon: "٢", label: "الاستكشاف", sub: "فهم المشكلة", feeling: 70, detail: "يستكشف المتعلم مصادر النفايات الإلكترونية وطرق التعامل المسؤول معها." },
    { icon: "٣", label: "التفاعل", sub: "أنشطة قصيرة", feeling: 78, detail: "ينتقل إلى أنشطة تفاعلية وتمارين قصيرة تثبّت المفاهيم الأساسية." },
    { icon: "٤", label: "التحدي", sub: "رحلة الجهاز الأخير", feeling: 86, detail: "يدخل المتعلم تحدياً تعليمياً يطبّق فيه ما تعلّمه عبر مواقف قريبة من الواقع." },
    { icon: "٥", label: "التطبيق", sub: "سلوك يومي", feeling: 80, detail: "يحوّل المعرفة إلى قرارات عملية مثل إعادة الاستخدام أو التدوير المسؤول." },
    { icon: "٦", label: "الأثر", sub: "مشاركة الوعي", feeling: 90, detail: "يشارك ما تعلّمه مع الآخرين ويسهم في نشر الوعي الرقمي المستدام." }
  ],
  presentations: [
    { icon: "٠١", name: "مقدمة في التصميم التعليمي", desc: "ورشة تعريفية بمبادئ التصميم التعليمي لمدربين جدد في المجال.", tags: ["ورشة", "تصميم تعليمي"] },
    { icon: "٠٢", name: "الذكاء الاصطناعي في التعلم", desc: "ورشة حول توظيف أدوات الذكاء الاصطناعي AI في تصميم تجارب التعلم.", tags: ["AI", "EdTech"] },
    { icon: "٠٣", name: "التلعيب في التعليم", desc: "استراتيجيات التلعيب وآليات تطبيقها في سياقات تعليمية متنوعة.", tags: ["تلعيب", "دافعية"] },
    { icon: "٠٤", name: "قياس أثر التعلم", desc: "نموذج كيركباتريك وكيفية تطبيقه لقياس فاعلية برامج التدريب.", tags: ["تقييم", "KPIs"] },
    { icon: "٠٥", name: "تصميم رحلة المتعلم", desc: "إطار عملي لتصميم تجارب تعلم متكاملة تركّز على المتعلم.", tags: ["LXD", "UX"] },
    { icon: "٠٦", name: "التعلم المدمج الفعّال", desc: "استراتيجيات دمج التعلم الوجاهي والرقمي لأعلى مشاركة.", tags: ["تعلم مدمج", "استراتيجية"] }
  ],
  prototypes: [
    { icon: "نقاء", name: "برنامج نقاء التوعوي | رحلة الجهاز الأخير", desc: "نموذج تفاعلي يشمل فيديوهات تعليم مصغر وتمارين ونشاط تلعيب.", tags: ["تفاعلي", "Articulate", "تلعيب"] }
  ],
  training: [
    { icon: "د", name: "دليل المدرب — برنامج أساسيات الحاسب", desc: "دليل شامل يتضمن خطة الجلسة، والأنشطة، وأدوات التقييم.", tags: ["مدرب", "دليل"] },
    { icon: "م", name: "كتيب المشارك — مهارات القرن الحادي والعشرين", desc: "مواد المشارك لبرنامج تطوير مهارات التفكير النقدي والتعاون.", tags: ["مشارك", "مهارات"] },
    { icon: "هـ", name: "ورقة عمل — تصميم أهداف تعليمية", desc: "ورقة عملية تفاعلية لتطبيق نموذج SMART في صياغة الأهداف.", tags: ["نشاط", "SMART"] },
    { icon: "ت", name: "أداة تقييم أداء المتعلم", desc: "استمارة تقييم موحّدة لرصد تقدم المتعلمين وفق معايير محددة.", tags: ["تقييم", "أدوات"] },
    { icon: "ج", name: "دليل التعلم المدمج", desc: "إرشادات وأفضل الممارسات لتصميم وتنفيذ بيئات التعلم المدمج.", tags: ["تعلم مدمج", "دليل"] }
  ]
};

let isDark = false;
let currentView = "main";
let currentGallery = null;

function toggleExp(el) {
  const wasOpen = el.classList.contains("open");
  document.querySelectorAll(".exp-item.open").forEach((item) => item.classList.remove("open"));
  if (!wasOpen) el.classList.add("open");
}

function showView(id) {
  document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
  const next = document.getElementById("view-" + id);
  if (next) next.classList.add("active");
  currentView = id;
  closeMobileNav();
  window.scrollTo(0, 0);
}

function goSection(id) {
  showView("main");
  setTimeout(() => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, 50);
}

const galMap = { docs: "docs", sb: "sb", journey: "journey", pres: "pres", proto: "proto", train: "train" };

function openGallery(key) {
  currentGallery = key;
  showView(galMap[key]);
  if (key === "journey") renderJourney();
  if (key === "pres") renderPres();
  if (key === "proto") renderProto();
  if (key === "train") renderTrain();
}

function closeGallery() {
  currentGallery = null;
  showView("main");
  setTimeout(() => {
    const gallery = document.getElementById("work");
    if (gallery) gallery.scrollIntoView({ behavior: "smooth" });
  }, 50);
}

function tags(arr) {
  return arr.map((tag) => `<span class="stag">${tag}</span>`).join("");
}

function renderJourney() {
  const phases = DATA.journeyPhases;
  const grid = document.getElementById("j-phases");
  const track = document.getElementById("emo-track");
  const labels = document.getElementById("emo-blbls");
  if (!grid || !track || !labels) return;

  grid.innerHTML = "";
  track.innerHTML = "";
  labels.innerHTML = "";

  phases.forEach((phase, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "j-ph";
    card.onclick = () => showJDetail(index);
    card.innerHTML = `<div class="jl">${phase.label}</div><div class="js">${phase.sub}</div>`;
    grid.appendChild(card);

    const bar = document.createElement("button");
    bar.type = "button";
    bar.className = "emo-bar";
    bar.style.height = Math.round((phase.feeling / 100) * 52) + "px";
    bar.onclick = () => showJDetail(index);
    bar.setAttribute("aria-label", phase.label);
    track.appendChild(bar);

    const label = document.createElement("span");
    label.textContent = phase.icon;
    labels.appendChild(label);
  });
}

function showJDetail(index) {
  const phase = DATA.journeyPhases[index];
  document.querySelectorAll(".j-ph").forEach((el, i) => el.classList.toggle("sel", i === index));
  document.getElementById("jd-phase").textContent = phase.label;
  document.getElementById("jd-title").textContent = phase.feeling + "٪ مستوى الانخراط";
  document.getElementById("jd-desc").textContent = phase.detail;
  document.getElementById("jrn-detail").style.display = "block";
}

function renderPres() {
  const grid = document.getElementById("pres-grid");
  if (!grid) return;
  grid.innerHTML = "";
  DATA.presentations.forEach((item, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "slide-card";
    card.onclick = () => {
      document.getElementById("presd-t").textContent = DATA.presentations[index].name;
      document.getElementById("presd-d").textContent = DATA.presentations[index].desc;
      document.getElementById("presd-tags").innerHTML = tags(DATA.presentations[index].tags);
      document.getElementById("pres-ov").classList.add("open");
    };
    card.innerHTML = `<div class="slide-prev"><div class="sp-bar"></div><div class="sp-line"></div></div><div class="slide-meta"><div class="sn">عرض ${item.icon}</div><div class="st">${item.name}</div></div>`;
    grid.appendChild(card);
  });
}

function renderProto() {
  const grid = document.getElementById("proto-grid");
  if (!grid) return;
  grid.innerHTML = "";
  DATA.prototypes.forEach((item, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "proto-card";
    card.onclick = () => {
      document.getElementById("protod-t").textContent = DATA.prototypes[index].name;
      document.getElementById("protod-d").textContent = DATA.prototypes[index].desc;
      document.getElementById("protod-tags").innerHTML = tags(DATA.prototypes[index].tags);
      document.getElementById("proto-ov").classList.add("open");
    };
    card.innerHTML = `<div class="proto-screen"><div class="proto-nav"><div class="proto-dot"></div><div class="proto-dot"></div><div class="proto-dot"></div></div><div class="proto-line"></div></div><div class="proto-info"><h4>${item.name}</h4><p>${item.desc}</p></div>`;
    grid.appendChild(card);
  });
}

function renderTrain() {
  const list = document.getElementById("train-list");
  if (!list) return;
  list.innerHTML = "";
  DATA.training.forEach((item, index) => {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "train-item";
    row.onclick = () => {
      document.getElementById("traind-t").textContent = DATA.training[index].name;
      document.getElementById("traind-d").textContent = DATA.training[index].desc;
      document.getElementById("traind-tags").innerHTML = tags(DATA.training[index].tags);
      document.getElementById("train-ov").classList.add("open");
    };
    row.innerHTML = `<div class="t-ic">${item.icon}</div><div class="t-info"><h4>${item.name}</h4><p>${item.desc}</p><div class="t-tags">${tags(item.tags)}</div></div>`;
    list.appendChild(row);
  });
}

function closeDet(id, event) {
  const el = document.getElementById(id);
  if (!el) return;
  if (!event || event.target === el) el.classList.remove("open");
}

function dTab(id, btn) {
  document.querySelectorAll(".d-sec").forEach((section) => section.classList.remove("on"));
  document.querySelectorAll(".d-tab").forEach((tab) => tab.classList.remove("on"));
  document.getElementById(id).classList.add("on");
  btn.classList.add("on");
}

function showTab(tab, btn) {
  document.querySelectorAll(".s-panel").forEach((panel) => panel.classList.remove("on"));
  document.querySelectorAll(".s-tab").forEach((item) => item.classList.remove("on"));
  document.getElementById("panel-" + tab).classList.add("on");
  btn.classList.add("on");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function openModal(slug = "naqa") {
  const modalOverlay = document.getElementById("proj-modal");
  const modalTitle = document.getElementById("m-title");
  const modalBody = document.getElementById("m-body");

  if (modalOverlay) modalOverlay.classList.add("open");
  if (modalTitle) modalTitle.textContent = "جاري التحميل...";
  if (modalBody) modalBody.innerHTML = "<p>جاري تحميل محتوى المشروع...</p>";

  try {
    const query = encodeURIComponent(`*[_type=="post" && slug.current=="${slug}"][0]{
      title,
      body[]{
        ...,
        _type == "image" => {
          ...,
          "imageUrl": asset->url
        }
      }
    }`);
    const url = `https://sv25a4lt.api.sanity.io/v2021-10-21/data/query/production?query=${query}`;
    const response = await fetch(url);
    const data = await response.json();
    const post = data.result;

    if (!post) {
      showCaseFallback(modalTitle, modalBody);
      return;
    }

    if (modalTitle) modalTitle.textContent = post.title || "برنامج نقاء التوعوي";

    if (post.body && modalBody) {
      const htmlContent = post.body.map((block) => {
        if (block._type === "image" && block.imageUrl) {
          return `<img src="${escapeHtml(block.imageUrl)}" alt="صورة من دراسة الحالة">`;
        }

        if (block._type === "block") {
          const markDefs = block.markDefs || [];
          const formattedText = (block.children || []).map((child) => {
            let text = escapeHtml(child.text || "");
            (child.marks || []).forEach((markKey) => {
              const linkDef = markDefs.find((def) => def._key === markKey);
              if (linkDef && linkDef._type === "link" && linkDef.href) {
                text = `<a href="${escapeHtml(linkDef.href)}" target="_blank" rel="noopener noreferrer">${text}</a>`;
              }
              if (markKey === "strong") text = `<strong>${text}</strong>`;
              if (markKey === "em") text = `<em>${text}</em>`;
            });
            return text;
          }).join("");

          if (!formattedText.trim()) return "";
          if (block.style === "h1") return `<h1>${formattedText}</h1>`;
          if (block.style === "h2") return `<h2>${formattedText}</h2>`;
          if (block.style === "h3") return `<h3>${formattedText}</h3>`;
          if (block.style === "blockquote") return `<blockquote>${formattedText}</blockquote>`;
          if (block.listItem === "bullet") return `<li>${formattedText}</li>`;
          return `<p>${formattedText}</p>`;
        }

        return "";
      }).join("");

      modalBody.innerHTML = htmlContent || "<p>لا يوجد محتوى لعرضه.</p>";
    }
  } catch (error) {
    showCaseFallback(modalTitle, modalBody);
  }
}

function showCaseFallback(modalTitle, modalBody) {
  if (modalTitle) modalTitle.textContent = "برنامج نقاء التوعوي | تحدي رحلة الجهاز الأخير";
  if (modalBody) {
    modalBody.innerHTML = `
      <p>برنامج توعوي رقمي تفاعلي حول النفايات الإلكترونية والاستدامة الرقمية.</p>
      <h3>فكرة التجربة</h3>
      <p>يتنقل المتعلم في رحلة قصيرة يتعرّف فيها على أثر الأجهزة غير المستخدمة، ثم يطبّق ما تعلّمه عبر تحدٍ بعنوان رحلة الجهاز الأخير.</p>
      <h3>ما الذي يتضمنه؟</h3>
      <ul>
        <li>فيديوهات تعليم مصغر</li>
        <li>تمارين تفاعلية قصيرة</li>
        <li>نشاط تلعيب لقياس الفهم</li>
      </ul>
      <p><a href="https://naqaedu.pages.dev/" target="_blank" rel="noopener noreferrer">فتح النموذج التفاعلي</a></p>
    `;
  }
}

function closeModal() {
  document.getElementById("proj-modal").classList.remove("open");
}

function toggleTheme() {
  isDark = !isDark;
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "");
  document.getElementById("theme-btn").textContent = isDark ? "☀" : "◐";
}

function closeMobileNav() {
  const links = document.getElementById("nav-links");
  const toggle = document.getElementById("nav-toggle");
  if (links) links.classList.remove("open");
  if (toggle) {
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "القائمة";
  }
}

function toggleMobileNav() {
  const links = document.getElementById("nav-links");
  const toggle = document.getElementById("nav-toggle");
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open ? "true" : "false");
  toggle.textContent = open ? "إغلاق" : "القائمة";
}

document.getElementById("theme-btn").addEventListener("click", toggleTheme);
document.getElementById("nav-toggle").addEventListener("click", toggleMobileNav);
document.getElementById("proj-modal").addEventListener("click", (event) => {
  if (event.target.id === "proj-modal") closeModal();
});

document.querySelectorAll(".nav-links a, .nav-logo, .cta-row a[href^='#']").forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || !href.startsWith("#")) return;
    event.preventDefault();
    goSection(href.slice(1));
  });
});

document.querySelector(".feature-project").addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openModal("naqa");
  }
});

const sections = ["work", "about", "services", "contact"];
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.classList.toggle("active", link.getAttribute("data-nav") === entry.target.id);
    });
  });
}, { threshold: 0.35 });

sections.forEach((id) => {
  const section = document.getElementById(id);
  if (section) navObserver.observe(section);
});
