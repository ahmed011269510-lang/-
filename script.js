// 1) ضع هنا رابط Web App الخاص بـ Google Apps Script بعد النشر
const GOOGLE_SHEET_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbzmbK_-twX4j8sYJ9pCMQ5vQg4AVnN_FmkgrDyu8UDbku7NJ24o8YI1-eXYkUIzO0nz/exec";

// 2) عدّل تاريخ وساعة الخطوبة للعد التنازلي
const EVENT_DATE = new Date("2027-05-15T20:00:00").getTime();

// تفعيل الأيقونات و AOS
lucide.createIcons();
AOS.init({
  duration: 750,
  once: true,
  offset: 40
});

// تفعيل Swiper لمعرض الصور
new Swiper(".mySwiper", {
  loop: true,
  spaceBetween: 12,
  pagination: {
    el: ".swiper-pagination",
    clickable: true
  }
});

// شاشة فتح الدعوة + صوت + Confetti
const heroGate = document.getElementById("hero-gate");
const invitationContent = document.getElementById("invitation-content");
const openBtn = document.getElementById("open-invitation-btn");
const audio = document.getElementById("bg-music");
const audioBtn = document.getElementById("audio-toggle-btn");
let isPlaying = false;

function launchConfetti() {
  if (typeof confetti === "function") {
    confetti({
      particleCount: 70,
      spread: 75,
      origin: { y: 0.65 }
    });
  }
}

openBtn.addEventListener("click", async () => {
  heroGate.classList.add("hidden");
  invitationContent.classList.remove("hidden");
  AOS.refresh();
  launchConfetti();

  try {
    await audio.play();
    isPlaying = true;
    audioBtn.innerHTML = '<i data-lucide="volume-2"></i>';
    lucide.createIcons();
  } catch (_) {
    // المتصفح قد يمنع التشغيل التلقائي أحيانًا حتى يضغط المستخدم على زر الصوت
  }
});

audioBtn.addEventListener("click", async () => {
  if (!isPlaying) {
    await audio.play().catch(() => {});
    isPlaying = true;
    audioBtn.innerHTML = '<i data-lucide="volume-2"></i>';
  } else {
    audio.pause();
    isPlaying = false;
    audioBtn.innerHTML = '<i data-lucide="volume-x"></i>';
  }
  lucide.createIcons();
});

// تحديث العداد التنازلي كل ثانية
function updateCountdown() {
  const diff = EVENT_DATE - Date.now();
  if (diff <= 0) return;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// مشاركة الرابط
document.getElementById("share-btn").addEventListener("click", async () => {
  const shareData = {
    title: "دعوة خطوبة | كريم & رنيم",
    text: "يسعدنا حضوركم ومشاركتنا فرحتنا",
    url: window.location.href
  };

  if (navigator.share) {
    await navigator.share(shareData).catch(() => {});
  } else if (navigator.clipboard) {
    await navigator.clipboard.writeText(window.location.href);
    alert("تم نسخ رابط الدعوة");
  }
});

// إرسال نموذج RSVP إلى Google Sheets
const rsvpForm = document.getElementById("rsvp-form");
const submitBtn = document.getElementById("submit-rsvp-btn");
const feedbackEl = document.getElementById("rsvp-feedback");

rsvpForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!GOOGLE_SHEET_WEB_APP_URL || GOOGLE_SHEET_WEB_APP_URL.includes("YOUR_DEPLOYMENT_ID")) {
    feedbackEl.textContent = "أضف رابط Google Apps Script أولاً في ملف script.js";
    return;
  }

  const formData = new FormData(rsvpForm);
  const payload = {
    name: formData.get("name"),
    status: formData.get("status"),
    guests: formData.get("guests"),
    note: formData.get("note"),
    submittedAt: new Date().toISOString()
  };

  submitBtn.disabled = true;
  feedbackEl.textContent = "جاري إرسال الرد...";

  try {
    // استخدام text/plain يقلل مشاكل CORS مع Apps Script Web App
    await fetch(GOOGLE_SHEET_WEB_APP_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });

    feedbackEl.textContent = "تم تسجيل ردك بنجاح، شكرًا لمشاركتنا فرحتنا";
    rsvpForm.reset();
    launchConfetti();
  } catch (err) {
    feedbackEl.textContent = "حدث خطأ أثناء الإرسال، حاول مرة أخرى.";
  } finally {
    submitBtn.disabled = false;
  }
});
