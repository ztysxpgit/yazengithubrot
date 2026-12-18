const translations = {
  ar: {
    brandSubtitle: "دليل التوافق الآمن",
    eyebrow: "قاعدة معرفة مسؤولة للأجهزة والأنظمة",
    heroTitle1: "اعرف إمكانات جهازك",
    heroTitle2: "قبل اتخاذ أي خطوة.",
    heroDescription: "تحقق من النظام والمعالج والموديل، وتعرّف على مستوى الدعم الرسمي واستعادة النظام الأصلي بأمان.",
    searchLabel: "ابحث عن موديل الهاتف",
    searchPlaceholder: "اسم الموديل، مثل: Galaxy S24 أو iPhone 15",
    checkCompatibility: "فحص التوافق",
    allSystems: "كل الأنظمة",
    androidSystems: "أنظمة Android",
    deviceReady: "جاهز للفحص",
    modelFirst: "أدخل الموديل أولاً",
    verified: "معلومات موثقة",
    sourceCheck: "فحص المصدر الرسمي",
    safeRecovery: "استرداد آمن",
    backupFirst: "النسخ الاحتياطي أولاً",
    supportedSystems: "الأنظمة المدعومة",
    systemsTitle: "اختر نظام الجهاز",
    compatibilityLibrary: "مكتبة التوافق",
    compatibilityTitle: "مستوى الدعم حسب العائلة",
    system: "النظام",
    processor: "المعالج",
    unlockPolicy: "سياسة فتح القفل",
    recovery: "الاسترداد",
    beforeYouStart: "قبل البدء",
    safetyTitle: "لا توجد طريقة واحدة تعمل لكل هاتف",
    safetyText: "تعتمد النتيجة على الموديل والمنطقة وإصدار النظام وحالة Bootloader وضمان مكافحة الرجوع. النسخ الاحتياطي مطلوب، ولا نقدم أدوات لتجاوز حماية المُصنّع أو الكسر عن بُعد.",
    viewChecklist: "عرض قائمة السلامة",
    safePath: "مسار آمن",
    guideTitle: "خطوات موصى بها",
    step1Title: "تحقق بدقة",
    step1Text: "سجّل الموديل ورمز المنطقة وإصدار النظام ورقم البناء والمعالج.",
    step2Title: "انسخ البيانات",
    step2Text: "اعمل نسخة احتياطية كاملة وتحقق من حسابات الجهاز ومفاتيح الاستعادة.",
    step3Title: "اتبع المصدر الرسمي",
    step3Text: "استخدم أدوات المُصنّع الرسمية فقط وتجنب الملفات غير الموثقة أو الأدوات عن بُعد.",
    step4Title: "جهّز الاسترداد",
    step4Text: "تأكد من توفر الروم الأصلي وأداة التحديث وخيار إلغاء القفل إن كان مدعومًا.",
    footerText: "معلومات عامة وليست تعليمات للتجاوز أو الاختراق.",
    understood: "فهمت",
    installSite: "تثبيت الموقع",
    installTitle: "تثبيت ZTYS",
    installInstructions: "على Android: اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية» من قائمة المتصفح. على iPhone أو iPad: اضغط «مشاركة» ثم «إضافة إلى الشاشة الرئيسية».",
    systemsCount: (n) => `${n} أنظمة`,
    dialogSearchTitle: "نحتاج إلى المزيد من التفاصيل",
    dialogSearchText: "أدخل اسم الموديل، ورمز المنطقة، وإصدار النظام قبل البحث. لا توجد قائمة شاملة أو ضمان نجاح لموديل غير موثق.",
    dialogSystemTitle: "دعم النظام",
    dialogSafetyTitle: "قائمة السلامة",
    dialogSafetyText: "اعمل نسخة احتياطية، وثّق الإصدار الحالي، تحقق من آلية الاسترداد الرسمية، وتأكد من أن الجهاز ملكك أو لديك إذن رسمي باستخدامه.",
    dialogResultText: (name) => `أضفنا صفحة فحص أساسية لـ ${name}. حدّد الموديل والإصدار والمنطقة؛ فالتوافق يعتمد على البيانات الدقيقة وليس اسم المعالج فقط.`,
  },
  en: {
    brandSubtitle: "Safe compatibility guide",
    eyebrow: "Responsible hardware and software knowledge",
    heroTitle1: "Know your device",
    heroTitle2: "before taking action.",
    heroDescription: "Check the system, processor, and model to understand official support and safe recovery options.",
    searchLabel: "Search for a phone model",
    searchPlaceholder: "Model name, for example Galaxy S24 or iPhone 15",
    checkCompatibility: "Check compatibility",
    allSystems: "All systems",
    androidSystems: "Android systems",
    deviceReady: "Ready to check",
    modelFirst: "Enter a model first",
    verified: "Verified information",
    sourceCheck: "Official source check",
    safeRecovery: "Safe recovery",
    backupFirst: "Backup first",
    supportedSystems: "Supported systems",
    systemsTitle: "Choose a device system",
    compatibilityLibrary: "Compatibility library",
    compatibilityTitle: "Support level by family",
    system: "System",
    processor: "Processor",
    unlockPolicy: "Unlock policy",
    recovery: "Recovery",
    beforeYouStart: "Before you start",
    safetyTitle: "One method does not work for every phone",
    safetyText: "Results depend on model, region, OS build, bootloader status, and rollback protection. Backups are required; we do not provide remote access, protection bypass, or unauthorized rooting tools.",
    viewChecklist: "View safety checklist",
    safePath: "Safe path",
    guideTitle: "Recommended steps",
    step1Title: "Verify exactly",
    step1Text: "Record model, region, OS version, build number, and processor.",
    step2Title: "Back up data",
    step2Text: "Make a complete backup and confirm account recovery and recovery keys.",
    step3Title: "Use official sources",
    step3Text: "Use manufacturer tools only and avoid unverified files or remote tools.",
    step4Title: "Prepare recovery",
    step4Text: "Confirm stock firmware, update software, and unlock availability.",
    footerText: "General information, not instructions for bypass or exploitation.",
    understood: "Got it",
    installSite: "Install site",
    installTitle: "Install ZTYS",
    installInstructions: "On Android, choose “Install app” or “Add to Home screen” from your browser menu. On iPhone or iPad, tap Share, then “Add to Home Screen”.",
    systemsCount: (n) => `${n} systems`,
    dialogSearchTitle: "More details needed",
    dialogSearchText: "Enter the exact model, region, and software version. There is no universal guarantee for an undocumented model.",
    dialogSystemTitle: "System support",
    dialogSafetyTitle: "Safety checklist",
    dialogSafetyText: "Back up data, record the current build, verify official recovery, and confirm you own the device or have authorization to use it.",
    dialogResultText: (name) => `A basic compatibility check is available for ${name}. Exact model, build, and region still matter; processor name alone is not enough.`,
  }
};

const systems = [
  { name: "ColorOS", abbr: "CO", family: "android", category: "Oppo", color: "#168B63", description: "Oppo devices", processor: "Qualcomm / Dimensity", unlock: "Manufacturer approval", recovery: "Official local/OTA recovery" },
  { name: "HyperOS", abbr: "HX", family: "android", category: "Xiaomi", color: "#F06A50", description: "Xiaomi, Redmi, Poco", processor: "Snapdragon / Dimensity", unlock: "Region and account dependent", recovery: "Official fastboot/OTA recovery" },
  { name: "PixelOS", abbr: "PX", family: "android", category: "Pixel-based", color: "#6487F5", description: "Custom AOSP experience", processor: "Qualcomm / Google Tensor", unlock: "Bootloader policy dependent", recovery: "Stock or official factory images" },
  { name: "One UI", abbr: "OU", family: "android", category: "Samsung", color: "#4A86E8", description: "Samsung Galaxy", processor: "Exynos / Snapdragon", unlock: "Carrier and regional variants", recovery: "Official service/OTA tools" },
  { name: "MagicOS", abbr: "MO", family: "android", category: "HONOR", color: "#3BB5A6", description: "HONOR smartphones", processor: "Snapdragon / Kirin / Dimensity", unlock: "Model and policy dependent", recovery: "Official local/OTA recovery" },
  { name: "HarmonyOS", abbr: "HOS", family: "harmony", category: "Huawei / HONOR", color: "#335EEA", description: "HarmonyOS devices", processor: "Kirin / compatible SoCs", unlock: "Restricted or unavailable", recovery: "Official HiSuite/service recovery" },
  { name: "iOS", abbr: "iOS", family: "ios", category: "Apple", color: "#9AA4B2", description: "iPhone and iPadOS", processor: "Apple Silicon", unlock: "No traditional bootloader unlock", recovery: "DFU and signed iOS restores" },
  { name: "HiOS", abbr: "HI", family: "android", category: "TECNO", color: "#8856E8", description: "TECNO devices", processor: "MediaTek / Unisoc", unlock: "Model specific", recovery: "Official OTA/local recovery" },
  { name: "XOS", abbr: "XO", family: "android", category: "Infinix", color: "#E94C87", description: "Infinix devices", processor: "MediaTek / Unisoc", unlock: "Model specific", recovery: "Official OTA/local recovery" },
  { name: "Android One", abbr: "A1", family: "android", category: "Stock Android", color: "#63C74D", description: "AOSP-style devices", processor: "Qualcomm / MediaTek / others", unlock: "OEM policy dependent", recovery: "Factory images or official OTA" }
];

let language = localStorage.getItem("ztys-language") || "ar";
let theme = localStorage.getItem("ztys-theme") || "dark";
let activeFilter = "all";
let installPrompt;

const systemGrid = document.getElementById("systemGrid");
const compatibilityRows = document.getElementById("compatibilityRows");
const dialog = document.getElementById("resultDialog");

function statusClass(status) {
  if (status.includes("Restricted") || status.includes("غير متاح") || status.includes("مقيد")) return "restricted";
  if (status.includes("dependent") || status.includes("تعتمد") || status.includes("اعتماد")) return "variable";
  return "";
}

function localizeUnlock(system) {
  if (language === "ar") {
    const map = {
      "Manufacturer approval": "موافقة المُصنّع",
      "Region and account dependent": "تعتمد على المنطقة والحساب",
      "Bootloader policy dependent": "تعتمد على سياسة Bootloader",
      "Carrier and regional variants": "تعتمد على الشركة والمنطقة",
      "Model and policy dependent": "تعتمد على الموديل والسياسة",
      "Restricted or unavailable": "مقيّد أو غير متاح",
      "No traditional bootloader unlock": "لا يوجد فتح تقليدي لـ Bootloader",
      "Model specific": "حسب الموديل",
      "OEM policy dependent": "تعتمد على سياسة المُصنّع"
    };
    return map[system.unlock] || system.unlock;
  }
  return system.unlock;
}

function localizeRecovery(system) {
  if (language === "ar") {
    const map = {
      "Official local/OTA recovery": "استرداد رسمي محلي/OTA",
      "Official fastboot/OTA recovery": "استرداد Fastboot أو OTA رسمي",
      "Stock or official factory images": "نظام أصلي أو صور مصنع رسمية",
      "Official service/OTA tools": "أدوات خدمة أو OTA رسمية",
      "Official HiSuite/service recovery": "استرداد HiSuite أو خدمة رسمية",
      "DFU and signed iOS restores": "DFU واستعادة iOS الموقّعة",
      "Factory images or official OTA": "صور مصنع أو OTA رسمي"
    };
    return map[system.recovery] || system.recovery;
  }
  return system.recovery;
}

function renderSystems() {
  systemGrid.innerHTML = systems.map((system) => `
    <article class="system-card" data-family="${system.family}" style="--card-color:${system.color}">
      <div class="system-logo">${system.abbr}</div>
      <h3>${system.name}</h3>
      <p>${language === "ar" ? system.category : system.category}</p>
    </article>
  `).join("");
  document.querySelectorAll(".system-card").forEach((card) => {
    card.addEventListener("click", () => {
      const system = systems.find((item) => item.name === card.querySelector("h3").textContent);
      showDialog(
        `${translations[language].dialogSystemTitle}: ${system.name}`,
        `${language === "ar" ? "المعالجات الشائعة:" : "Common processors:"} ${system.processor}. ${language === "ar" ? "سياسة القفل:" : "Unlock policy:"} ${localizeUnlock(system)}.`
      );
    });
  });
  applyFilter();
}

function renderTable() {
  compatibilityRows.innerHTML = systems.map((system) => {
    const unlock = localizeUnlock(system);
    return `
      <tr>
        <td><strong>${system.name}</strong></td>
        <td>${system.processor}</td>
        <td><span class="status-label ${statusClass(unlock)}">${unlock}</span></td>
        <td>${localizeRecovery(system)}</td>
      </tr>
    `;
  }).join("");
}

function applyFilter() {
  let count = 0;
  document.querySelectorAll(".system-card").forEach((card) => {
    const visible = activeFilter === "all" || card.dataset.family === activeFilter;
    card.classList.toggle("hidden", !visible);
    if (visible) count++;
  });
  document.getElementById("catalogCount").textContent = translations[language].systemsCount(count);
}

function applyLanguage() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.getElementById("languageLabel").textContent = language === "ar" ? "EN" : "ع";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.textContent = translations[language][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    element.placeholder = translations[language][key];
  });
  renderSystems();
  renderTable();
  localStorage.setItem("ztys-language", language);
}

function applyTheme() {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#0b1020" : "#f4f6fb";
  localStorage.setItem("ztys-theme", theme);
}

function showDialog(title, text) {
  document.getElementById("dialogTitle").textContent = title;
  document.getElementById("dialogText").textContent = text;
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

document.getElementById("languageButton").addEventListener("click", () => {
  language = language === "ar" ? "en" : "ar";
  applyLanguage();
});

document.getElementById("themeButton").addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  applyTheme();
});

document.querySelectorAll(".filter-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".filter-chip").forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    activeFilter = chip.dataset.filter;
    applyFilter();
  });
});

document.getElementById("compatibilityForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const query = document.getElementById("deviceSearch").value.trim();
  if (!query) {
    showDialog(translations[language].dialogSearchTitle, translations[language].dialogSearchText);
    return;
  }
  showDialog(
    `${language === "ar" ? "فحص" : "Check"}: ${query}`,
    translations[language].dialogResultText(query)
  );
  const ring = document.querySelector(".ring-value");
  ring.style.strokeDashoffset = "95";
  document.querySelector(".phone-screen strong").textContent = language === "ar" ? "تم الفحص المبدئي" : "Basic check complete";
  document.querySelector(".phone-screen small").textContent = query;
});

document.getElementById("safetyButton").addEventListener("click", () => {
  showDialog(translations[language].dialogSafetyTitle, translations[language].dialogSafetyText);
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
});

document.getElementById("installButton").addEventListener("click", async () => {
  if (!installPrompt) {
    showDialog(translations[language].installTitle, translations[language].installInstructions);
    return;
  }

  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = undefined;
});

window.addEventListener("appinstalled", () => {
  document.getElementById("installButton").hidden = true;
});

document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
document.getElementById("dialogAction").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("Service worker registration failed:", error);
    });
  });
}

applyTheme();
applyLanguage();
