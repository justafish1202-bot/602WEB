// 602 實驗室網站共用程式
document.addEventListener("DOMContentLoaded", () => {
  // 頁尾年份自動更新
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // 手機版選單開關
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
      toggle.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
    });
  }

  // 論文頁：依類型篩選
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const type = btn.dataset.filter;
      document.querySelectorAll(".pub-list li").forEach((li) => {
        li.hidden = type !== "all" && li.dataset.type !== type;
      });
      // 某年份全部被篩掉時，連年份標題一起隱藏
      document.querySelectorAll(".pub-year").forEach((block) => {
        const visible = block.querySelectorAll(".pub-list li:not([hidden])").length;
        block.classList.toggle("is-empty", visible === 0);
      });
    });
  });

  // 活動頁：點照片放大
  const lightbox = document.getElementById("lightbox");
  if (lightbox) {
    const big = lightbox.querySelector("img");
    const close = () => {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
    };
    document.querySelectorAll(".activity-card img").forEach((img) => {
      img.addEventListener("click", () => {
        big.src = img.src;
        big.alt = img.alt;
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
      });
    });
    lightbox.addEventListener("click", (e) => {
      if (e.target !== big) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }
  // 捲動到畫面時淡入
  const revealTargets = document.querySelectorAll(
    ".section-title, .stat, .card, .research-item, .pub-year, .activity-year, .news-list li"
  );
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
  }
});
