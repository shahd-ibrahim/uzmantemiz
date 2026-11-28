/**
 * ============================================================================
 * GAZİANTEP UZMAN TEMİZLİK - MERKEZİ YAPILANDIRMA DOSYASI (config.js)
 * ملف الإعدادات المركزي - الهوية الجديدة (الأخضر الحيوي والأصفر المشرق)
 * يمكنك تعديل اسم الشركة، رقم الهاتف، المسار المحلي للصورة، والمدن من هنا فقط.
 * ============================================================================
 */

const SITE_CONFIG = {
  // 1. الهوية التجارية والسيو (Brand & SEO Identity)
  brandName: "Uzman Temizlik",
  fullSeoName: "Gaziantep Uzman Temizlik",
  legalCompanyName: "Gaziantep Uzman Temizlik Şirketi",
  slogan: "Şahinbey & Şehitkamil Profesyonel Temizlik Hizmetleri",

  // 2. الصورة الداعمة الرئيسية للموقع (Hero Supporting Image + Fallback Candidate)
  heroImage: {
    src: "assets/hero-cleaning.png",
    alternateSrc: "assets/hero-cleaning-2.png",
    alt: "Gaziantep Uzman Temizlik profesyonel ev ve ofis temizliği"
  },

  // 3. أرقام الهاتف والواتساب (Phone & WhatsApp)
  phoneDisplay: "+90 552 373 93 93",
  whatsappDisplay: "+90 552 373 93 93",

  // الرسالة التلقائية الافتراضية عند النقر على زر واتساب
  whatsappDefaultMessage:
    "Merhaba Uzman Temizlik, Gaziantep temizlik hizmetleri hakkında bilgi ve fiyat teklifi almak istiyorum.",

  // 4. الموقع الجغرافي والمناطق والأحياء المستهدفة في غازي عنتاب (Local SEO Areas)
  city: "Gaziantep",
  districts: ["Şahinbey", "Şehitkamil"],

  // مصفوفة منظمة لأبرز أحياء منطقتي Şahinbey و Şehitkamil للسيو المحلي والربط الداخلي
  serviceAreas: {
    Şahinbey: [
      {
        name: "Karataş",
        tag: "Ev & İnşaat Sonrası",
        desc: "Karataş 1. ve 2. bölge genelinde daire, ofis ve inşaat sonrası detaylı temizlik."
      },
      {
        name: "Akkent",
        tag: "Site & Daire Temizliği",
        desc: "Akkent konut ve sitelerinde uzman ekipmanlarla kapsamlı ev ve cam temizliği."
      },
      {
        name: "Güneykent",
        tag: "Ev & İş Yeri",
        desc: "Güneykent mahallesinde ev, mağaza, poliklinik ve apartman dairesi temizliği."
      },
      {
        name: "Mavikent",
        tag: "Yeni Konut & Ev",
        desc: "Mavikent bölgesindeki yeni ve eşyalı daireler için hızlı ve hijyenik temizlik."
      },
      {
        name: "23 Nisan",
        tag: "Daire & Ofis Hijyeni",
        desc: "23 Nisan mahallesinde ekonomik, şeffaf fiyatlı ev ve iş yeri temizliği."
      },
      {
        name: "Vatan",
        tag: "Hızlı Ev Servisi",
        desc: "Vatan mahallesi ve çevresine aynı gün ulaşım ile profesyonel temizlik desteği."
      },
      {
        name: "Binevler",
        tag: "Detaylı Ev & Büro",
        desc: "Binevler bölgesinde mutfak, banyo, cam ve koltuk dahil komple ev temizliği."
      },
      {
        name: "Beşyüzevler",
        tag: "Villa & Konut",
        desc: "Beşyüzevler ve çevresinde geniş daire ile müstakil konutlara özel ekip."
      },
      {
        name: "Yeditepe",
        tag: "Ev & Tadilat Sonrası",
        desc: "Yeditepe mahallesinde boya ve tadilat sonrası lekesiz ince temizlik."
      },
      {
        name: "Bülbülzade",
        tag: "Site & Ofis Temizliği",
        desc: "Bülbülzade bölgesinde düzenli ev ve kurumsal iş yeri temizlik hizmeti."
      }
    ],
    Şehitkamil: [
      {
        name: "İbrahimli",
        tag: "Ev & Villa Temizliği",
        desc: "İbrahimli bölgesindeki daire, rezidans ve villalar için günlük ve detaylı temizlik."
      },
      {
        name: "Batıkent",
        tag: "Daire & Ofis Temizliği",
        desc: "Batıkent mahallesinde ev, kurumsal ofis ve klinik temizliğinde aynı gün servis."
      },
      {
        name: "Beykent",
        tag: "İnşaat Sonrası & Ev",
        desc: "Beykent yeni konut projeleri için inşaat sonrası ve taşınıma hazır daire temizliği."
      },
      {
        name: "Osmangazi",
        tag: "Ev & Cam Temizliği",
        desc: "Osmangazi mahallesinde profesyonel ev, dış cephe cam ve balkon temizliği."
      },
      {
        name: "Güvenevler",
        tag: "Detaylı Ev Hijyeni",
        desc: "Güvenevler sakinlerine özel mutfak, banyo ve buharlı ev dezenfeksiyonu."
      },
      {
        name: "Ünaldı",
        tag: "İş Yeri & Mağaza",
        desc: "Ünaldı ticaret ve konut alanlarında ofis, mağaza ve daire temizliği."
      },
      {
        name: "Emek",
        tag: "Konut & Büro",
        desc: "Emek mahallesinde garantili, referanslı personelle ev ve büro temizliği."
      },
      {
        name: "Pancarlı",
        tag: "Ofis & Rezidans",
        desc: "Pancarlı bölgesindeki iş merkezleri, klinikler ve konutlar için esnek saatli hizmet."
      },
      {
        name: "Merveşehir",
        tag: "Daire & Tadilat Sonrası",
        desc: "Merveşehir genelinde tadilat sonrası ve periyodik ev temizliği çözümleri."
      },
      {
        name: "Kuzeyşehir",
        tag: "Yeni Daire Temizliği",
        desc: "Kuzeyşehir yeni teslim dairelerde kaba ve ince inşaat sonrası temizlik."
      }
    ]
  },

  // 5. إعدادات الحاسبة التقديرية للأسعار بالليرة التركية (Tahmini Fiyat Aralığı)
  priceEstimator: {
    basePrices: {
      "Ev Temizliği": { min: 1500, max: 2000 },
      "Ofis & İş Yeri Temizliği": { min: 1400, max: 1950 },
      "İnşaat Sonrası Temizlik": { min: 2400, max: 3300 },
      "Dış Cephe & Cam Temizliği": { min: 1600, max: 2400 }
    },
    sizeMultipliers: {
      "1+1 / Küçük Alan (~70 m²)": 1.0,
      "2+1 / Orta Alan (~110 m²)": 1.25,
      "3+1 / Geniş Alan (~155 m²)": 1.5,
      "4+1 & Villa / Büyük Alan (200+ m²)": 1.9
    },
    detailMultipliers: {
      "Standart Detaylı Temizlik": 1.0,
      "Yoğun / Tadilat & Boş Daire Detayı": 1.25,
      "Periyodik / Düzenli Abonelik": 0.9
    }
  },

  // 6. معلومات التواصل الإضافية وساعات العمل (Contact & Working Hours)
  email: "info@gaziantepuzmantemizlik.com",
  addressText: "Şahinbey & Şehitkamil, Gaziantep, Türkiye",
  workingHours: "Pazartesi - Pazar: 08:00 - 22:00",
  siteUrl: "https://www.gaziantepuzmantemizlik.com"
};

/**
 * تنظيف رقم الهاتف من المسافات والرموز لاستخدامه في روابط tel: و wa.me
 */
function cleanPhoneDigits(rawPhone) {
  if (!rawPhone) return "";
  return String(rawPhone).replace(/[^\d]/g, "");
}

/**
 * توليد رابط الاتصال المباشر (tel:)
 */
function getPhoneHref() {
  const digits = cleanPhoneDigits(SITE_CONFIG.phoneDisplay);
  return `tel:+${digits}`;
}

/**
 * توليد رابط محادثة واتساب مع الرسالة الجاهزة
 */
function getWhatsAppHref(customMessage) {
  const digits = cleanPhoneDigits(SITE_CONFIG.whatsappDisplay || SITE_CONFIG.phoneDisplay);
  const message = encodeURIComponent(customMessage || SITE_CONFIG.whatsappDefaultMessage);
  return `https://wa.me/${digits}?text=${message}`;
}

/**
 * إرجاع قائمة مسطحة بجميع الأحياء مع اسم المنطقة
 */
function getAllNeighborhoods() {
  const list = [];
  const areas = SITE_CONFIG.serviceAreas || {};
  Object.keys(areas).forEach(function (district) {
    (areas[district] || []).forEach(function (item) {
      list.push({
        district: district,
        name: item.name,
        tag: item.tag,
        desc: item.desc,
        fullLabel: `${district} - ${item.name}`
      });
    });
  });
  return list;
}

/**
 * تحديث كافة عناصر الصفحة وبيانات Schema.org تلقائياً من ملف الإعدادات
 */
function applySiteConfig() {
  const telHref = getPhoneHref();
  const districtsFormatted = SITE_CONFIG.districts.join(" & ");

  // 1. تحديث النصوص الديناميكية عبر الخاصية [data-config]
  const textBindings = {
    "brand-name": SITE_CONFIG.brandName,
    "full-name": SITE_CONFIG.fullSeoName,
    "legal-name": SITE_CONFIG.legalCompanyName,
    "phone-text": SITE_CONFIG.phoneDisplay,
    "whatsapp-text": SITE_CONFIG.whatsappDisplay,
    "city": SITE_CONFIG.city,
    "districts": districtsFormatted,
    "email-text": SITE_CONFIG.email,
    "address-text": SITE_CONFIG.addressText,
    "working-hours": SITE_CONFIG.workingHours
  };

  document.querySelectorAll("[data-config]").forEach(function (el) {
    const key = el.getAttribute("data-config");
    if (key && Object.prototype.hasOwnProperty.call(textBindings, key)) {
      el.textContent = textBindings[key];
    }
  });

  // 2. تحديث الصورة الداعمة في حال وجودها
  const heroImg = document.getElementById("hero-supporting-img");
  if (heroImg && SITE_CONFIG.heroImage) {
    heroImg.setAttribute("src", SITE_CONFIG.heroImage.src);
    heroImg.setAttribute("alt", SITE_CONFIG.heroImage.alt);
  }

  // 3. تحديث روابط الاتصال المباشر [data-config-link="phone"]
  document.querySelectorAll('[data-config-link="phone"]').forEach(function (el) {
    el.setAttribute("href", telHref);
    if (!el.getAttribute("aria-label")) {
      el.setAttribute("aria-label", `${SITE_CONFIG.fullSeoName} Hemen Ara: ${SITE_CONFIG.phoneDisplay}`);
    }
  });

  // 4. تحديث روابط واتساب [data-config-link="whatsapp"]
  document.querySelectorAll('[data-config-link="whatsapp"]').forEach(function (el) {
    const customMsg = el.getAttribute("data-wa-message");
    el.setAttribute("href", getWhatsAppHref(customMsg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  // 5. تحديث روابط البريد الإلكتروني [data-config-link="email"]
  document.querySelectorAll('[data-config-link="email"]').forEach(function (el) {
    el.setAttribute("href", `mailto:${SITE_CONFIG.email}`);
  });

  // 6. تحديث كود Schema.org (JSON-LD) تلقائياً
  const schemaScript = document.getElementById("schema-local-business");
  if (schemaScript) {
    try {
      const schemaData = JSON.parse(schemaScript.textContent);
      schemaData.name = SITE_CONFIG.fullSeoName;
      schemaData.alternateName = SITE_CONFIG.brandName;
      schemaData.telephone = SITE_CONFIG.phoneDisplay;
      schemaData.email = SITE_CONFIG.email;
      if (schemaData.address) {
        schemaData.address.addressLocality = SITE_CONFIG.city;
      }
      schemaScript.textContent = JSON.stringify(schemaData, null, 2);
    } catch (e) {}
  }
}

window.SITE_CONFIG = SITE_CONFIG;
window.cleanPhoneDigits = cleanPhoneDigits;
window.getPhoneHref = getPhoneHref;
window.getWhatsAppHref = getWhatsAppHref;
window.getAllNeighborhoods = getAllNeighborhoods;
window.applySiteConfig = applySiteConfig;
