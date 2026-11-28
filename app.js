/**
 * ============================================================================
 * GAZİANTEP UZMAN TEMİZLİK - ANA UYGULAMA MANTIĞI (app.js)
 * Yeni Yeşil & Sarı Görsel Kimlik | Dark/Light Mode | Hero Görsel Fallback
 * Mobile Menu Scroll Lock & Touch UX | Tahmini Fiyat Hesaplayıcı | Kontrol Listesi
 * ============================================================================
 */

(function () {
  "use strict";

  const THEME_STORAGE_KEY = "uzman_theme";

  /**
   * 1. إدارة الوضع الليلي والنهاري (Green & Yellow Dark / Light Mode)
   */
  function initThemeSystem() {
    const htmlEl = document.documentElement;
    const themeToggleBtn = document.getElementById("theme-toggle");
    const metaThemeColor = document.getElementById("meta-theme-color");

    function applyTheme(theme, persist) {
      const validTheme = theme === "dark" ? "dark" : "light";
      htmlEl.setAttribute("data-theme", validTheme);

      if (metaThemeColor) {
        metaThemeColor.setAttribute(
          "content",
          validTheme === "dark" ? "#0b1510" : "#15803d"
        );
      }

      if (themeToggleBtn) {
        const label =
          validTheme === "dark"
            ? "Gündüz (Açık) Moduna Geç"
            : "Gece (Koyu) Moduna Geç";
        themeToggleBtn.setAttribute("aria-label", label);
        themeToggleBtn.setAttribute("title", label);
      }

      if (persist) {
        try {
          localStorage.setItem(THEME_STORAGE_KEY, validTheme);
        } catch (e) {}
      }
    }

    let initialTheme = "light";
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "dark" || saved === "light") {
        initialTheme = saved;
      } else if (
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
      ) {
        initialTheme = "dark";
      }
    } catch (e) {}

    applyTheme(initialTheme, false);

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener("click", function () {
        const currentTheme = htmlEl.getAttribute("data-theme") || "light";
        const nextTheme = currentTheme === "dark" ? "light" : "dark";
        applyTheme(nextTheme, true);
      });
    }

    if (window.matchMedia) {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const handleSystemChange = function (e) {
        try {
          if (!localStorage.getItem(THEME_STORAGE_KEY)) {
            applyTheme(e.matches ? "dark" : "light", false);
          }
        } catch (err) {}
      };

      if (typeof mediaQuery.addEventListener === "function") {
        mediaQuery.addEventListener("change", handleSystemChange);
      }
    }
  }

  /**
   * 2. معالجة ذكية للصورة الداعمة (assets/hero-cleaning.png أو assets/hero-cleaning-2.png)
   */
  function initHeroImageFallback() {
    const heroImg = document.getElementById("hero-supporting-img");
    const mediaFrame = document.getElementById("hero-media-frame");
    if (!heroImg || !mediaFrame) return;

    let triedAlternate = false;
    const altSrc =
      (window.SITE_CONFIG &&
        window.SITE_CONFIG.heroImage &&
        window.SITE_CONFIG.heroImage.alternateSrc) ||
      "assets/hero-cleaning-2.png";

    function activateFallback() {
      if (!triedAlternate && altSrc && heroImg.getAttribute("src") !== altSrc) {
        triedAlternate = true;
        mediaFrame.classList.remove("is-fallback");
        heroImg.setAttribute("src", altSrc);
        return;
      }
      mediaFrame.classList.add("is-fallback");
    }

    function deactivateFallback() {
      mediaFrame.classList.remove("is-fallback");
    }

    heroImg.addEventListener("error", activateFallback);
    heroImg.addEventListener("load", function () {
      if (heroImg.naturalWidth > 0) {
        deactivateFallback();
      } else {
        activateFallback();
      }
    });

    if (heroImg.complete && heroImg.naturalWidth === 0) {
      activateFallback();
    }
  }

  /**
   * 3. إدارة القائمة المتجاوبة للهواتف (Hamburger Menu) ومنع التمرير في الخلفية
   */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");
    const navBackdrop = document.getElementById("nav-backdrop");
    const navLinks = document.querySelectorAll(
      ".main-nav__link, .main-nav__mobile-cta a"
    );

    function setMenuState(isOpen) {
      if (!menuToggle || !mainNav) return;
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      mainNav.classList.toggle("is-open", isOpen);
      document.body.classList.toggle("is-menu-open", isOpen);
      if (navBackdrop) {
        navBackdrop.classList.toggle("is-active", isOpen);
      }
    }

    function closeMobileMenu() {
      setMenuState(false);
    }

    function toggleMobileMenu() {
      if (!menuToggle) return;
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuState(!isExpanded);
    }

    if (menuToggle) {
      menuToggle.addEventListener("click", toggleMobileMenu);
    }

    if (navBackdrop) {
      navBackdrop.addEventListener("click", closeMobileMenu);
    }

    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeMobileMenu();
      }
    });

    document.addEventListener("click", function (e) {
      if (
        mainNav &&
        mainNav.classList.contains("is-open") &&
        header &&
        !header.contains(e.target)
      ) {
        closeMobileMenu();
      }
    });

    // إغلاق قائمة الموبايل تلقائياً عند تكبير الشاشة لوضع الكمبيوتر
    window.addEventListener(
      "resize",
      function () {
        if (window.innerWidth > 920 && mainNav && mainNav.classList.contains("is-open")) {
          closeMobileMenu();
        }
      },
      { passive: true }
    );

    const sectionElements = document.querySelectorAll("main section[id]");
    const menuLinks = document.querySelectorAll(".main-nav__link");

    function onScroll() {
      const scrollY = window.scrollY || window.pageYOffset;

      if (header) {
        header.classList.toggle("is-scrolled", scrollY > 10);
      }

      let currentSectionId = "anasayfa";
      sectionElements.forEach(function (sec) {
        const top = sec.offsetTop - 130;
        if (scrollY >= top) {
          currentSectionId = sec.getAttribute("id") || "anasayfa";
        }
      });

      menuLinks.forEach(function (link) {
        const href = link.getAttribute("href");
        link.classList.toggle("is-active", href === `#${currentSectionId}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /**
   * 4. قائمة الفحص التفاعلية قبل وبعد التنظيف (Temizlik Kontrol Listesi)
   */
  function initChecklistSystem() {
    const checklistData = {
      ev: {
        before: [
          "Hassas yüzey, parke ve doğal taş kontrolü",
          "Odalara özel renk kodlu mikrofiber bez seçimi",
          "Buhar makinesi ve vakum ekipman kurulumu",
          "Müşteri özel taleplerinin ekip şefiyle teyidi"
        ],
        after: [
          "Mutfak dolapları, davlumbaz ve ankastre parlaklık testi",
          "Banyo, derz ve duşakabin buharlı hijyen onayı",
          "Camlar, PVC doğramalar, kapılar ve süpürgelik kontrolü",
          "Müşteri onayı ile eksiksiz anahtar teslim"
        ]
      },
      insaat: {
        before: [
          "Kaba inşaat kalıntıları, harç ve alçı yoğunluk tespiti",
          "Cam ve çerçeveler için çizmez kazıyıcı ve solüsyon hazırlığı",
          "Endüstriyel ıslak/kuru vakum makinelerinin kurulumu",
          "Islak hacim ve derz koruma önlemlerinin alınması"
        ],
        after: [
          "Cam, PVC ve doğramalarda sıfır bant/boya/silikon kalıntısı",
          "Mutfak ve banyo dolaplarının iç-dış ince tozdan arındırılması",
          "Seramik, derz ve parkelerin lekesiz, çiziksiz parlatılması",
          "Taşınıma %100 hazır son müşteri kontrolü"
        ]
      },
      ofis: {
        before: [
          "Mesai akışını aksatmayacak çalışma planının oluşturulması",
          "Bilgisayar, yazıcı ve elektronik cihaz koruma önlemleri",
          "Ortak alan, mutfak ve WC dezenfektanlarının hazırlanması",
          "Gizlilik ve iş güvenliği kurallarının ekipçe kontrolü"
        ],
        after: [
          "Çalışma masaları, koltuklar ve toplantı odası hijyen onayı",
          "Cam bölmeler, vitrin ve giriş bankosunun lekesiz silimi",
          "Ofis mutfağı ve lavabolarda tam sterilizasyon kontrolü",
          "Çöp poşetlerinin değişimi ve ferah ortam kokulandırılması"
        ]
      }
    };

    const tabs = document.querySelectorAll("[data-checklist-tab]");
    const beforeListEl = document.getElementById("checklist-before");
    const afterListEl = document.getElementById("checklist-after");
    const statusTextEl = document.getElementById("checklist-status-text");
    const containerEl = document.getElementById("checklist-container");

    function updateStatusCounter() {
      if (!containerEl || !statusTextEl) return;
      const checkboxes = containerEl.querySelectorAll('input[type="checkbox"]');
      let checkedCount = 0;
      checkboxes.forEach(function (cb) {
        if (cb.checked) checkedCount++;
      });
      statusTextEl.textContent = `✓ ${checkedCount} / ${checkboxes.length} Kontrol Adımı Standart Güvencede`;
    }

    function renderChecklist(categoryKey) {
      const data = checklistData[categoryKey] || checklistData.ev;
      if (!beforeListEl || !afterListEl) return;

      beforeListEl.innerHTML = data.before
        .map(function (item) {
          return `<li><label class="checklist-item"><input type="checkbox" checked /><span>${item}</span></label></li>`;
        })
        .join("");

      afterListEl.innerHTML = data.after
        .map(function (item) {
          return `<li><label class="checklist-item"><input type="checkbox" checked /><span>${item}</span></label></li>`;
        })
        .join("");

      updateStatusCounter();
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const key = tab.getAttribute("data-checklist-tab") || "ev";
        tabs.forEach(function (t) {
          const isCurrent = t === tab;
          t.classList.toggle("is-active", isCurrent);
          t.setAttribute("aria-selected", String(isCurrent));
        });
        renderChecklist(key);
      });
    });

    if (containerEl) {
      containerEl.addEventListener("change", updateStatusCounter);
    }
  }

  /**
   * 5. الحاسبة التقديرية السريعة لنطاق السعر (Tahmini Fiyat Aralığı Hesaplayıcı)
   */
  function initPriceEstimator() {
    const serviceSelect = document.getElementById("calc-service");
    const sizeSelect = document.getElementById("calc-size");
    const detailSelect = document.getElementById("calc-detail");
    const priceDisplay = document.getElementById("calc-price-display");
    const transferBtn = document.getElementById("calc-transfer-btn");

    if (!serviceSelect || !sizeSelect || !detailSelect || !priceDisplay) return;

    function formatTL(num) {
      const rounded = Math.round(num / 50) * 50;
      return "₺" + rounded.toLocaleString("tr-TR");
    }

    function calculateRange() {
      const cfg =
        (window.SITE_CONFIG && window.SITE_CONFIG.priceEstimator) || {};
      const baseMap = cfg.basePrices || {};
      const sizeMap = cfg.sizeMultipliers || {};
      const detailMap = cfg.detailMultipliers || {};

      const srv = serviceSelect.value;
      const sz = sizeSelect.value;
      const dtl = detailSelect.value;

      const base = baseMap[srv] || { min: 1500, max: 2000 };
      const sizeMult = sizeMap[sz] || 1.0;
      const detailMult = detailMap[dtl] || 1.0;

      const minPrice = base.min * sizeMult * detailMult;
      const maxPrice = base.max * sizeMult * detailMult;

      const formattedRange = `${formatTL(minPrice)} – ${formatTL(maxPrice)}`;
      priceDisplay.textContent = formattedRange;
      return {
        service: srv,
        size: sz,
        detail: dtl,
        rangeText: formattedRange
      };
    }

    serviceSelect.addEventListener("change", calculateRange);
    sizeSelect.addEventListener("change", calculateRange);
    detailSelect.addEventListener("change", calculateRange);

    calculateRange();

    if (transferBtn) {
      transferBtn.addEventListener("click", function () {
        const result = calculateRange();
        const quoteService = document.getElementById("quote-service");
        const quoteNotes = document.getElementById("quote-notes");
        const quoteSection = document.getElementById("teklif-al");

        if (quoteService) {
          quoteService.value = result.service;
        }
        if (quoteNotes) {
          quoteNotes.value = `Alan Bilgisi: ${result.size} | Kapsam: ${result.detail} | Hesaplanan Tahmini Aralık: ${result.rangeText}`;
        }
        if (quoteSection) {
          quoteSection.scrollIntoView({ behavior: "smooth" });
        }
        const quoteName = document.getElementById("quote-name");
        if (quoteName) {
          setTimeout(function () {
            quoteName.focus({ preventScroll: true });
          }, 500);
        }
      });
    }
  }

  /**
   * 6. توليد بطاقات أحياء غازي عنتاب (Şahinbey & Şehitkamil) والربط مع نموذج السعر
   */
  function initRegionsAndServiceLinks() {
    const regionsGrid = document.getElementById("regions-grid");
    const filterButtons = document.querySelectorAll("[data-region-filter]");
    const datalistEl = document.getElementById("gaziantep-mahalle-listesi");

    function selectServiceAndScroll(serviceName) {
      const quoteService = document.getElementById("quote-service");
      const calcService = document.getElementById("calc-service");
      const quoteSection = document.getElementById("teklif-al");

      if (quoteService && serviceName) {
        quoteService.value = serviceName;
      }
      if (calcService && serviceName) {
        calcService.value = serviceName;
        calcService.dispatchEvent(new Event("change"));
      }
      if (quoteSection) {
        quoteSection.scrollIntoView({ behavior: "smooth" });
      }
      const quoteName = document.getElementById("quote-name");
      if (quoteName) {
        setTimeout(function () {
          quoteName.focus({ preventScroll: true });
        }, 500);
      }
    }

    function selectRegionAndScroll(regionFullLabel) {
      const quoteRegion = document.getElementById("quote-region");
      const quoteSection = document.getElementById("teklif-al");

      if (quoteRegion && regionFullLabel) {
        quoteRegion.value = regionFullLabel;
      }
      if (quoteSection) {
        quoteSection.scrollIntoView({ behavior: "smooth" });
      }
      const quoteName = document.getElementById("quote-name");
      if (quoteName) {
        setTimeout(function () {
          quoteName.focus({ preventScroll: true });
        }, 500);
      }
    }

    document.querySelectorAll("[data-select-service]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const srv = btn.getAttribute("data-select-service");
        selectServiceAndScroll(srv);
      });
    });

    if (regionsGrid && typeof window.getAllNeighborhoods === "function") {
      const allNeighborhoods = window.getAllNeighborhoods();

      if (allNeighborhoods.length > 0) {
        if (datalistEl) {
          datalistEl.innerHTML = allNeighborhoods
            .map(function (item) {
              return `<option value="${item.fullLabel}"></option>`;
            })
            .join("");
        }

        function renderRegions(filterDistrict) {
          const filtered =
            !filterDistrict || filterDistrict === "all"
              ? allNeighborhoods
              : allNeighborhoods.filter(function (item) {
                  return item.district === filterDistrict;
                });

          regionsGrid.innerHTML = filtered
            .map(function (item) {
              return `
                <article class="region-card" data-district="${item.district}">
                  <div class="region-card__info">
                    <div class="region-card__top">
                      <h3 class="region-card__name">${item.name}</h3>
                      <span class="region-card__badge">${item.district}</span>
                    </div>
                    <p class="region-card__desc">${item.tag} — ${item.desc}</p>
                  </div>
                  <a href="#teklif-al" class="region-card__btn" data-select-region="${item.fullLabel}">
                    Teklif Al →
                  </a>
                </article>
              `;
            })
            .join("");
        }

        renderRegions("all");

        filterButtons.forEach(function (btn) {
          btn.addEventListener("click", function () {
            const filterVal = btn.getAttribute("data-region-filter") || "all";
            filterButtons.forEach(function (b) {
              b.classList.toggle("is-active", b === btn);
            });
            renderRegions(filterVal);
          });
        });
      }
    }

    document.addEventListener("click", function (e) {
      const regionLink = e.target.closest("[data-select-region]");
      if (regionLink) {
        e.preventDefault();
        const regionLabel = regionLink.getAttribute("data-select-region");
        selectRegionAndScroll(regionLabel);
      }
    });
  }

  /**
   * 7. معالجة نموذج طلب عرض السعر السريع (#quote-form) وإرسال واتساب إلى +90 552 373 93 93
   */
  function initQuoteForm() {
    const form = document.getElementById("quote-form");
    const confirmationBox = document.getElementById("quote-confirmation");
    const summaryBox = document.getElementById("quote-summary-box");
    const whatsappSendBtn = document.getElementById("quote-whatsapp-send");

    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const nameEl = document.getElementById("quote-name");
      const phoneEl = document.getElementById("quote-phone");
      const serviceEl = document.getElementById("quote-service");
      const regionEl = document.getElementById("quote-region");
      const notesEl = document.getElementById("quote-notes");

      const fullName = nameEl ? nameEl.value.trim() : "";
      const phone = phoneEl ? phoneEl.value.trim() : "";
      const service = serviceEl ? serviceEl.value.trim() : "Ev Temizliği";
      const region = regionEl ? regionEl.value.trim() : "Gaziantep";
      const notes = notesEl ? notesEl.value.trim() : "";

      if (!fullName) {
        if (nameEl) nameEl.focus();
        return;
      }
      if (!phone) {
        if (phoneEl) phoneEl.focus();
        return;
      }
      if (!region) {
        if (regionEl) regionEl.focus();
        return;
      }

      const brandTitle =
        (window.SITE_CONFIG && window.SITE_CONFIG.fullSeoName) ||
        "Gaziantep Uzman Temizlik";

      const formattedMessage = [
        `Merhaba ${brandTitle}, web siteniz üzerinden fiyat teklifi almak istiyorum:`,
        `• Ad Soyad: ${fullName}`,
        `• Telefon: ${phone}`,
        `• Hizmet Türü: ${service}`,
        `• İlçe / Mahalle: ${region}`,
        notes ? `• Ek Notlar: ${notes}` : "• Ek Notlar: Belirtilmedi"
      ].join("\n");

      if (summaryBox) {
        summaryBox.textContent = formattedMessage;
      }

      if (whatsappSendBtn && typeof window.getWhatsAppHref === "function") {
        whatsappSendBtn.setAttribute(
          "href",
          window.getWhatsAppHref(formattedMessage)
        );
      }

      if (confirmationBox) {
        confirmationBox.classList.add("is-visible");
        confirmationBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }

  /**
   * 8. تشغيل جميع الأنظمة عند جاهزية DOM
   */
  document.addEventListener("DOMContentLoaded", function () {
    if (typeof window.applySiteConfig === "function") {
      window.applySiteConfig();
    }

    initThemeSystem();
    initHeroImageFallback();
    initNavigation();
    initChecklistSystem();
    initPriceEstimator();
    initRegionsAndServiceLinks();
    initQuoteForm();
  });
})();
