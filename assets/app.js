/* ==========================================================================
   Aryo Cafe — application script (vanilla JS, no dependencies)
   Modules: i18n (EN / FA-Dari) · header + footer · scroll reveal · cart ·
            WhatsApp checkout · menu rendering · gallery lightbox
   ========================================================================== */

const BRAND = {
  phoneDisplay: "+93 79 123 4567",
  phoneLink: "+93791234567",
  whatsapp: "93791234567", // international format, no "+"
  email: "hello@aryocafe.af",
  instagram: "https://instagram.com/aryocafe",
  mapsQuery: "Jebrail, 14th Street, Herat, Afghanistan",
};

/* ------------------------------------------------------------------ i18n */
const I18N = {
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.menu": "Menu",
    "nav.gallery": "Gallery",
    "nav.contact": "Contact",
    "nav.order": "Order Now",
    "nav.cart": "Cart",
    "nav.menuToggle": "Open menu",

    "hero.eyebrow": "Specialty Coffee · Herat",
    "hero.title1": "Slow mornings,",
    "hero.title2": "serious coffee.",
    "hero.text":
      "Aryo Cafe is a quiet corner of Jebrail where single origin beans, careful hands and warm hospitality meet. Roasted with intention, served with calm.",
    "hero.cta1": "Explore the Menu",
    "hero.cta2": "Visit Us",
    "hero.stat1": "Years serving Herat",
    "hero.stat2": "Signature drinks",
    "hero.stat3": "Guest rating",
    "hero.scroll": "Scroll",

    "about.eyebrow": "Our Story",
    "about.title": "A neighbourhood cafe with a specialty soul",
    "about.p1":
      "We opened on 14th Street with one idea: coffee in Herat deserves the same care it gets in Milan or Melbourne. Every batch is dialled in each morning, every cup is tasted before it reaches your table.",
    "about.p2":
      "The room is bright, the music is low, and the wifi is fast — built equally for students with deadlines, friends catching up, and families on a slow Friday.",
    "about.f1": "Freshly roasted beans, weekly",
    "about.f2": "Trained baristas, hand-brewed",
    "about.f3": "Calm space, fast wifi",
    "about.cta": "More about us",

    "featured.eyebrow": "Featured",
    "featured.title": "The Aryo Saffron Latte",
    "featured.text":
      "Our signature: Herati saffron bloomed in warm milk, a touch of cardamom, and a double shot of our house blend. Floral, sweet and unmistakably local.",
    "featured.cta": "Add to cart",
    "featured.badge": "Most loved",

    "popular.eyebrow": "Popular",
    "popular.title": "What Herat orders most",
    "popular.text": "A short list of the drinks and plates our guests come back for.",
    "popular.cta": "See full menu",

    "gallery.eyebrow": "Gallery",
    "gallery.title": "Inside Aryo",
    "gallery.text": "Warm light, clean lines, and the smell of fresh espresso.",
    "gallery.cta": "View gallery",

    "reviews.eyebrow": "Reviews",
    "reviews.title": "Loved by our guests",
    "r1.text":
      "The best flat white I have had in Herat. The space is calm and the staff genuinely care about the coffee.",
    "r1.name": "Sahar N.",
    "r1.role": "Student, Herat University",
    "r2.text":
      "We come every Friday with the kids. Great breakfast, kind service, and the saffron latte is unforgettable.",
    "r2.name": "Ahmad & Family",
    "r2.role": "Regular guests",
    "r3.text":
      "I work from Aryo two days a week. Fast wifi, quiet corners, and the cold brew keeps me going.",
    "r3.name": "Farid R.",
    "r3.role": "Software engineer",

    "location.eyebrow": "Find Us",
    "location.title": "Jebrail, 14th Street — Herat",
    "location.text":
      "Two minutes from the main square, with parking in front and outdoor seating in the warm months.",
    "location.hours": "Opening hours",
    "location.hours1": "Saturday – Thursday",
    "location.hours1v": "7:00 AM – 10:00 PM",
    "location.hours2": "Friday",
    "location.hours2v": "9:00 AM – 11:00 PM",
    "location.cta": "Get directions",
    "location.mapLabel": "Map placeholder — Aryo Cafe, Jebrail, Herat",

    "insta.eyebrow": "Instagram",
    "insta.title": "@aryocafe",
    "insta.text": "Daily cups, new bakes and quiet corners.",
    "insta.cta": "Follow us",

    "footer.tagline":
      "Specialty coffee, breakfast and desserts in the heart of Jebrail, Herat.",
    "footer.explore": "Explore",
    "footer.visit": "Visit",
    "footer.follow": "Follow",
    "footer.rights": "© 2026 Aryo Cafe. All rights reserved.",
    "footer.credit": "Designed & built for Aryo Cafe.",

    "about.hero.title": "Coffee made with patience",
    "about.hero.text":
      "How a small room on 14th Street became Herat's specialty coffee corner.",
    "about.story.title": "From one machine to a full roastery bar",
    "about.story.p1":
      "Aryo Cafe started in 2019 with a single two-group machine and a stubborn belief that great coffee should not require leaving the country. We spent our first year learning: water chemistry, grind consistency, milk texture.",
    "about.story.p2":
      "Today we cup every delivery, publish our recipes to the team each morning, and train each barista for six weeks before they serve their first guest.",
    "about.values.title": "What we care about",
    "about.v1.t": "Quality first",
    "about.v1.d": "Beans rested to peak, water filtered, scales on every station.",
    "about.v2.t": "Real hospitality",
    "about.v2.d": "Your name, your order, your usual table. Warmth is the product.",
    "about.v3.t": "A calm room",
    "about.v3.d": "Soft light, low music, space to breathe, think and talk.",
    "about.v4.t": "Local roots",
    "about.v4.d": "Herati saffron, walnuts and honey on the menu, all year.",
    "about.team.title": "The people behind the bar",
    "about.t1.r": "Founder & Head Barista",
    "about.t2.r": "Roaster",
    "about.t3.r": "Pastry Chef",

    "menu.hero.title": "Our Menu",
    "menu.hero.text":
      "Coffee, cold drinks, desserts and breakfast — prepared fresh, all day.",
    "menu.add": "Add",
    "menu.added": "Added",
    "menu.more": "Show more",
    "menu.less": "Show less",
    "menu.empty": "Nothing in this category yet.",
    "menu.note": "All prices in Afghani (AFN). Taxes included.",

    "gallery.hero.title": "Gallery",
    "gallery.hero.text": "A look at the room, the bar and the cups.",

    "contact.hero.title": "Contact",
    "contact.hero.text": "Reservations, catering or just a question — we answer fast.",
    "contact.phone": "Phone",
    "contact.email": "Email",
    "contact.address": "Address",
    "contact.addressValue": "Jebrail, 14th Street, Herat, Afghanistan",
    "contact.social": "Social media",
    "contact.form.title": "Send a message",
    "contact.form.name": "Full name",
    "contact.form.phone": "Phone number",
    "contact.form.msg": "Message",
    "contact.form.send": "Send via WhatsApp",
    "contact.form.note": "Your message opens in WhatsApp — no account needed on our side.",

    "cart.title": "Your order",
    "cart.empty": "Your cart is empty.",
    "cart.emptyCta": "Browse the menu",
    "cart.total": "Total",
    "cart.checkout": "Order on WhatsApp",
    "cart.clear": "Clear cart",
    "cart.close": "Close cart",
    "cart.note": "We confirm your order on WhatsApp. Payment on pickup or delivery.",
    "cart.remove": "Remove item",
    "wa.header": "New order — Aryo Cafe",
    "wa.items": "Items",
    "wa.total": "Total",
    "wa.thanks": "Please confirm availability and pickup time. Thank you!",
    "toast.added": "Added to your order",
  },

  fa: {
    "nav.home": "خانه",
    "nav.about": "درباره ما",
    "nav.menu": "منو",
    "nav.gallery": "گالری",
    "nav.contact": "تماس",
    "nav.order": "سفارش دهید",
    "nav.cart": "سبد خرید",
    "nav.menuToggle": "باز کردن منو",

    "hero.eyebrow": "قهوه تخصصی · هرات",
    "hero.title1": "صبح‌های آرام،",
    "hero.title2": "قهوه‌ای بی‌نظیر.",
    "hero.text":
      "کافه آریو گوشه‌ای آرام در جبرئیل است؛ جایی که دانه‌های تک‌خاستگاه، دستان ماهر و مهمان‌نوازی گرم به هم می‌رسند.",
    "hero.cta1": "مشاهده منو",
    "hero.cta2": "به ما سر بزنید",
    "hero.stat1": "سال خدمت به هرات",
    "hero.stat2": "نوشیدنی ویژه",
    "hero.stat3": "امتیاز مهمانان",
    "hero.scroll": "اسکرول",

    "about.eyebrow": "داستان ما",
    "about.title": "کافه‌ای محلی با روحی تخصصی",
    "about.p1":
      "ما در کوچه چهاردهم با یک باور شروع کردیم: قهوه در هرات شایسته همان دقتی است که در میلان یا ملبورن دارد. هر روز دستگاه را تنظیم می‌کنیم و هر فنجان پیش از سرو چشیده می‌شود.",
    "about.p2":
      "فضایی روشن، موسیقی ملایم و اینترنت سریع؛ مناسب برای دانشجویان، دیدار دوستان و خانواده‌ها.",
    "about.f1": "دانه‌های تازه برشته، هر هفته",
    "about.f2": "باریستاهای آموزش‌دیده",
    "about.f3": "فضای آرام و اینترنت سریع",
    "about.cta": "بیشتر بدانید",

    "featured.eyebrow": "پیشنهاد ویژه",
    "featured.title": "لاته زعفرانی آریو",
    "featured.text":
      "امضای ما: زعفران هرات در شیر گرم، کمی هل و دو شات از ترکیب اختصاصی ما. گلی، شیرین و کاملاً هراتی.",
    "featured.cta": "افزودن به سبد",
    "featured.badge": "محبوب‌ترین",

    "popular.eyebrow": "محبوب‌ها",
    "popular.title": "پرسفارش‌ترین‌های هرات",
    "popular.text": "فهرست کوتاهی از آنچه مهمانان ما همیشه دوباره سفارش می‌دهند.",
    "popular.cta": "مشاهده کامل منو",

    "gallery.eyebrow": "گالری",
    "gallery.title": "داخل آریو",
    "gallery.text": "نور گرم، خطوط ساده و عطر اسپرسوی تازه.",
    "gallery.cta": "دیدن گالری",

    "reviews.eyebrow": "نظرات",
    "reviews.title": "انتخاب مهمانان ما",
    "r1.text":
      "بهترین فلت وایتی که در هرات نوشیده‌ام. فضا آرام است و کارکنان واقعاً به کیفیت قهوه اهمیت می‌دهند.",
    "r1.name": "سحر ن.",
    "r1.role": "دانشجوی دانشگاه هرات",
    "r2.text":
      "هر جمعه با بچه‌ها می‌آییم. صبحانه عالی، برخورد مهربان و لاته زعفرانی فراموش‌نشدنی.",
    "r2.name": "احمد و خانواده",
    "r2.role": "مهمانان همیشگی",
    "r3.text":
      "دو روز در هفته از آریو کار می‌کنم. اینترنت سریع، گوشه‌های دنج و کلد برو عالی.",
    "r3.name": "فرید ر.",
    "r3.role": "مهندس نرم‌افزار",

    "location.eyebrow": "آدرس",
    "location.title": "جبرئیل، کوچه چهاردهم — هرات",
    "location.text":
      "دو دقیقه تا میدان اصلی، با پارکینگ روبه‌رو و نشیمن فضای باز در فصل گرم.",
    "location.hours": "ساعات کاری",
    "location.hours1": "شنبه تا پنجشنبه",
    "location.hours1v": "۷:۰۰ صبح – ۱۰:۰۰ شب",
    "location.hours2": "جمعه",
    "location.hours2v": "۹:۰۰ صبح – ۱۱:۰۰ شب",
    "location.cta": "مسیریابی",
    "location.mapLabel": "نقشه — کافه آریو، جبرئیل، هرات",

    "insta.eyebrow": "اینستاگرام",
    "insta.title": "@aryocafe",
    "insta.text": "فنجان‌های هر روز، شیرینی‌های تازه و گوشه‌های آرام.",
    "insta.cta": "ما را دنبال کنید",

    "footer.tagline": "قهوه تخصصی، صبحانه و دسر در قلب جبرئیل هرات.",
    "footer.explore": "صفحات",
    "footer.visit": "بازدید",
    "footer.follow": "شبکه‌ها",
    "footer.rights": "© ۲۰۲۶ کافه آریو. تمام حقوق محفوظ است.",
    "footer.credit": "طراحی و توسعه اختصاصی برای کافه آریو.",

    "about.hero.title": "قهوه‌ای با حوصله",
    "about.hero.text": "چگونه اتاقی کوچک در کوچه چهاردهم به خانه قهوه تخصصی هرات تبدیل شد.",
    "about.story.title": "از یک دستگاه تا یک بار حرفه‌ای",
    "about.story.p1":
      "کافه آریو در سال ۲۰۱۹ با یک دستگاه دو گروپ آغاز شد؛ با این باور که برای نوشیدن قهوه عالی نباید از کشور خارج شد. سال اول را صرف یادگیری کردیم: کیفیت آب، یکنواختی آسیاب و بافت شیر.",
    "about.story.p2":
      "امروز هر محموله را کاپینگ می‌کنیم، دستور هر روز را با تیم به اشتراک می‌گذاریم و هر باریستا شش هفته آموزش می‌بیند.",
    "about.values.title": "ارزش‌های ما",
    "about.v1.t": "کیفیت در اولویت",
    "about.v1.d": "دانه‌های استراحت‌دیده، آب تصفیه‌شده و ترازو روی هر ایستگاه.",
    "about.v2.t": "مهمان‌نوازی واقعی",
    "about.v2.d": "نام شما، سفارش همیشگی شما و میز مورد علاقه‌تان.",
    "about.v3.t": "فضایی آرام",
    "about.v3.d": "نور ملایم، موسیقی آرام و فضایی برای فکر کردن.",
    "about.v4.t": "ریشه‌های محلی",
    "about.v4.d": "زعفران، گردو و عسل هرات در تمام طول سال.",
    "about.team.title": "تیم پشت بار",
    "about.t1.r": "بنیان‌گذار و سرباریستا",
    "about.t2.r": "رُست‌کار",
    "about.t3.r": "شیرینی‌پز",

    "menu.hero.title": "منوی ما",
    "menu.hero.text": "قهوه، نوشیدنی سرد، دسر و صبحانه — تازه، در تمام ساعات.",
    "menu.add": "افزودن",
    "menu.added": "افزوده شد",
    "menu.more": "نمایش بیشتر",
    "menu.less": "نمایش کمتر",
    "menu.empty": "فعلاً موردی در این دسته نیست.",
    "menu.note": "تمام قیمت‌ها به افغانی (AFN) و شامل مالیات است.",

    "gallery.hero.title": "گالری",
    "gallery.hero.text": "نگاهی به فضا، بار و فنجان‌های ما.",

    "contact.hero.title": "تماس با ما",
    "contact.hero.text": "رزرو، سفارش مجالس یا هر پرسشی — سریع پاسخ می‌دهیم.",
    "contact.phone": "تلفن",
    "contact.email": "ایمیل",
    "contact.address": "آدرس",
    "contact.addressValue": "هرات، جبرئیل، کوچه چهاردهم، افغانستان",
    "contact.social": "شبکه‌های اجتماعی",
    "contact.form.title": "ارسال پیام",
    "contact.form.name": "نام و تخلص",
    "contact.form.phone": "شماره تماس",
    "contact.form.msg": "پیام شما",
    "contact.form.send": "ارسال از طریق واتس‌اپ",
    "contact.form.note": "پیام شما در واتس‌اپ باز می‌شود.",

    "cart.title": "سفارش شما",
    "cart.empty": "سبد خرید شما خالی است.",
    "cart.emptyCta": "مشاهده منو",
    "cart.total": "مجموع",
    "cart.checkout": "سفارش در واتس‌اپ",
    "cart.clear": "خالی کردن سبد",
    "cart.close": "بستن سبد",
    "cart.note": "سفارش شما در واتس‌اپ تأیید می‌شود. پرداخت هنگام تحویل.",
    "cart.remove": "حذف",
    "wa.header": "سفارش جدید — کافه آریو",
    "wa.items": "اقلام",
    "wa.total": "مجموع",
    "wa.thanks": "لطفاً موجودی و زمان آماده‌سازی را تأیید کنید. سپاس!",
    "toast.added": "به سفارش شما اضافه شد",
  },
};

let LANG = localStorage.getItem("aryo_lang") || "en";
const t = (key) => (I18N[LANG] && I18N[LANG][key]) || I18N.en[key] || key;
const money = (n) => `${n.toLocaleString(LANG === "fa" ? "fa-AF" : "en-US")} AFN`;

function applyLanguage(lang) {
  LANG = lang;
  localStorage.setItem("aryo_lang", lang);
  const html = document.documentElement;
  html.lang = lang === "fa" ? "fa" : "en";
  html.dir = lang === "fa" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    el.dataset.i18nAttr.split(",").forEach((pair) => {
      const [attr, key] = pair.split(":");
      el.setAttribute(attr.trim(), t(key.trim()));
    });
  });
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    const active = btn.dataset.langBtn === lang;
    btn.setAttribute("aria-pressed", String(active));
    btn.className = active
      ? "px-3 py-1 rounded-full text-xs font-medium bg-[--espresso] text-white transition"
      : "px-3 py-1 rounded-full text-xs font-medium text-[--mocha] hover:bg-[--sand] transition";
  });

  document.dispatchEvent(new CustomEvent("aryo:langchange", { detail: { lang } }));
  renderCart();
}

/* ------------------------------------------------------- header / footer */
const NAV_LINKS = [
  { href: "index.html", key: "nav.home", id: "home" },
  { href: "about.html", key: "nav.about", id: "about" },
  { href: "menu.html", key: "nav.menu", id: "menu" },
  { href: "gallery.html", key: "nav.gallery", id: "gallery" },
  { href: "contact.html", key: "nav.contact", id: "contact" },
];

function buildHeader() {
  const mount = document.getElementById("site-header");
  if (!mount) return;
  const current = document.body.dataset.page;

  const links = (cls) =>
    NAV_LINKS.map(
      (l) =>
        `<a href="${l.href}" class="${cls} link-underline" ${
          l.id === current ? 'aria-current="page"' : ""
        } data-i18n="${l.key}">${t(l.key)}</a>`
    ).join("");

  mount.innerHTML = `
  <header class="fixed top-0 inset-x-0 z-50">
    <div id="nav-bar" class="transition-all duration-300 border-b border-transparent">
      <nav class="mx-auto max-w-7xl px-5 sm:px-8 h-[74px] flex items-center justify-between gap-4" aria-label="Main">
        <a href="index.html" class="flex items-center gap-3 shrink-0">
          <span class="grid place-items-center h-9 w-9 rounded-full bg-[--espresso] text-white text-sm font-semibold">A</span>
          <span class="leading-tight">
            <span class="block font-display text-lg font-semibold">Aryo Cafe</span>
            <span class="block text-[10px] uppercase tracking-brand text-[--mocha]">Herat</span>
          </span>
        </a>

        <div class="hidden lg:flex items-center gap-8 text-sm font-medium">${links(
          "text-[--espresso]/80 hover:text-[--espresso] transition"
        )}</div>

        <div class="flex items-center gap-2 sm:gap-3">
          <div class="hidden sm:flex items-center rounded-full border border-[--line] p-1 bg-white/70">
            <button data-lang-btn="en" type="button">EN</button>
            <button data-lang-btn="fa" type="button">دری</button>
          </div>

          <button type="button" data-cart-open
            class="relative grid place-items-center h-10 w-10 rounded-full border border-[--line] bg-white hover:bg-[--sand] transition"
            data-i18n-attr="aria-label:nav.cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" class="h-5 w-5" aria-hidden="true">
              <path d="M6 6h15l-1.5 9h-12z" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M6 6 5 3H3" stroke-linecap="round"/>
              <circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/>
            </svg>
            <span data-cart-count
              class="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[--caramel] text-white text-[10px] font-semibold grid place-items-center opacity-0 transition">0</span>
          </button>

          <a href="menu.html"
            class="hidden md:inline-flex items-center rounded-full bg-[--espresso] px-5 py-2.5 text-sm font-medium text-white hover:bg-[--mocha] transition"
            data-i18n="nav.order">${t("nav.order")}</a>

          <button type="button" data-nav-toggle
            class="lg:hidden grid place-items-center h-10 w-10 rounded-full border border-[--line] bg-white"
            data-i18n-attr="aria-label:nav.menuToggle" aria-expanded="false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" class="h-5 w-5" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
      </nav>

      <div data-nav-panel class="lg:hidden hidden border-t border-[--line] bg-white/95 backdrop-blur">
        <div class="mx-auto max-w-7xl px-5 py-5 flex flex-col gap-4 text-base font-medium">
          ${links("py-1 text-[--espresso]")}
          <div class="flex items-center gap-2 pt-2">
            <div class="flex items-center rounded-full border border-[--line] p-1">
              <button data-lang-btn="en" type="button">EN</button>
              <button data-lang-btn="fa" type="button">دری</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
  <div class="h-[74px]" aria-hidden="true"></div>`;

  const bar = mount.querySelector("#nav-bar");
  const onScroll = () => {
    const solid = window.scrollY > 12;
    bar.className = solid
      ? "transition-all duration-300 border-b border-[--line] bg-white/85 backdrop-blur-xl shadow-[0_6px_24px_-20px_rgba(42,29,21,.5)]"
      : "transition-all duration-300 border-b border-transparent bg-white/70 backdrop-blur-md";
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = mount.querySelector("[data-nav-toggle]");
  const panel = mount.querySelector("[data-nav-panel]");
  toggle.addEventListener("click", () => {
    const open = panel.classList.toggle("hidden");
    toggle.setAttribute("aria-expanded", String(!open));
  });
}

function buildFooter() {
  const mount = document.getElementById("site-footer");
  if (!mount) return;
  const links = NAV_LINKS.map(
    (l) =>
      `<li><a href="${l.href}" class="text-white/70 hover:text-white transition" data-i18n="${l.key}">${t(
        l.key
      )}</a></li>`
  ).join("");

  mount.innerHTML = `
  <footer class="bg-[--espresso] text-white">
    <div class="mx-auto max-w-7xl px-5 sm:px-8 py-16 grid gap-12 md:grid-cols-4">
      <div class="md:col-span-2 max-w-sm">
        <div class="flex items-center gap-3">
          <span class="grid place-items-center h-9 w-9 rounded-full bg-white text-[--espresso] text-sm font-semibold">A</span>
          <span class="font-display text-xl font-semibold">Aryo Cafe</span>
        </div>
        <p class="mt-5 text-sm leading-relaxed text-white/70" data-i18n="footer.tagline">${t(
          "footer.tagline"
        )}</p>
        <a href="https://wa.me/${BRAND.whatsapp}" target="_blank" rel="noopener"
           class="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm hover:bg-white hover:text-[--espresso] transition">
           ${BRAND.phoneDisplay}
        </a>
      </div>
      <div>
        <h3 class="text-xs uppercase tracking-brand text-white/50" data-i18n="footer.explore">${t(
          "footer.explore"
        )}</h3>
        <ul class="mt-5 space-y-3 text-sm">${links}</ul>
      </div>
      <div>
        <h3 class="text-xs uppercase tracking-brand text-white/50" data-i18n="footer.visit">${t(
          "footer.visit"
        )}</h3>
        <ul class="mt-5 space-y-3 text-sm text-white/70">
          <li data-i18n="contact.addressValue">${t("contact.addressValue")}</li>
          <li><a class="hover:text-white transition" href="mailto:${BRAND.email}">${BRAND.email}</a></li>
          <li><a class="hover:text-white transition" href="${BRAND.instagram}" target="_blank" rel="noopener">Instagram</a></li>
        </ul>
      </div>
    </div>
    <div class="border-t border-white/10">
      <div class="mx-auto max-w-7xl px-5 sm:px-8 py-6 flex flex-col sm:flex-row gap-2 justify-between text-xs text-white/50">
        <p data-i18n="footer.rights">${t("footer.rights")}</p>
        <p data-i18n="footer.credit">${t("footer.credit")}</p>
      </div>
    </div>
  </footer>`;
}

/* ------------------------------------------------------------- animation */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.style.transitionDelay = `${e.target.dataset.delay || 0}ms`;
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );
  els.forEach((el) => io.observe(el));
}

/* Progressive image loading (shimmer placeholder -> fade in) */
function initImages(scope = document) {
  scope.querySelectorAll(".img-frame img").forEach((img) => {
    const done = () => {
      img.classList.add("is-loaded");
      img.parentElement.classList.add("is-loaded");
    };
    if (img.complete) done();
    else img.addEventListener("load", done, { once: true });
  });
}

/* ------------------------------------------------------------------ cart */
const CART_KEY = "aryo_cart";
let cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
const saveCart = () => localStorage.setItem(CART_KEY, JSON.stringify(cart));
const findItem = (id) => MENU_ITEMS.find((i) => i.id === id);

function addToCart(id) {
  const line = cart.find((l) => l.id === id);
  if (line) line.qty += 1;
  else cart.push({ id, qty: 1 });
  saveCart();
  renderCart();
  showToast(t("toast.added"));
}
function setQty(id, qty) {
  cart = cart.map((l) => (l.id === id ? { ...l, qty } : l)).filter((l) => l.qty > 0);
  saveCart();
  renderCart();
}
const cartTotal = () =>
  cart.reduce((s, l) => s + (findItem(l.id)?.price || 0) * l.qty, 0);

function buildCart() {
  const mount = document.getElementById("site-cart");
  if (!mount) return;
  mount.innerHTML = `
  <div data-cart-root class="fixed inset-0 z-[60] pointer-events-none">
    <div data-cart-backdrop class="absolute inset-0 bg-[--espresso]/40 opacity-0 transition-opacity duration-300"></div>
    <aside role="dialog" aria-modal="true" data-i18n-attr="aria-label:cart.title"
      data-cart-panel
      class="absolute top-0 end-0 h-full w-full max-w-[420px] bg-white shadow-2xl translate-x-full rtl:-translate-x-full transition-transform duration-400 ease-out flex flex-col">
      <div class="flex items-center justify-between px-6 py-5 border-b border-[--line]">
        <h2 class="font-display text-lg font-semibold" data-i18n="cart.title">${t("cart.title")}</h2>
        <button type="button" data-cart-close class="grid place-items-center h-9 w-9 rounded-full hover:bg-[--sand] transition"
          data-i18n-attr="aria-label:cart.close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" class="h-5 w-5" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke-linecap="round"/></svg>
        </button>
      </div>
      <div data-cart-body class="flex-1 overflow-y-auto px-6 py-5"></div>
      <div data-cart-foot class="border-t border-[--line] px-6 py-5 space-y-4"></div>
    </aside>
  </div>`;

  const root = mount.querySelector("[data-cart-root]");
  const panel = mount.querySelector("[data-cart-panel]");
  const backdrop = mount.querySelector("[data-cart-backdrop]");

  const open = () => {
    root.classList.add("pointer-events-auto");
    backdrop.classList.add("opacity-100");
    panel.classList.remove("translate-x-full", "rtl:-translate-x-full");
    document.body.style.overflow = "hidden";
  };
  const close = () => {
    root.classList.remove("pointer-events-auto");
    backdrop.classList.remove("opacity-100");
    panel.classList.add("translate-x-full", "rtl:-translate-x-full");
    document.body.style.overflow = "";
  };
  window.aryoOpenCart = open;
  backdrop.addEventListener("click", close);
  mount.querySelector("[data-cart-close]").addEventListener("click", close);
  document.addEventListener("keydown", (e) => e.key === "Escape" && close());
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-cart-open]")) open();
  });
}

function renderCart() {
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    const n = cart.reduce((s, l) => s + l.qty, 0);
    el.textContent = LANG === "fa" ? n.toLocaleString("fa-AF") : n;
    el.style.opacity = n ? "1" : "0";
  });

  const body = document.querySelector("[data-cart-body]");
  const foot = document.querySelector("[data-cart-foot]");
  if (!body || !foot) return;

  if (!cart.length) {
    body.innerHTML = `<div class="h-full grid place-content-center text-center gap-4 py-16">
      <p class="text-sm text-[--mocha]">${t("cart.empty")}</p>
      <a href="menu.html" class="inline-flex justify-center rounded-full bg-[--espresso] px-5 py-2.5 text-sm text-white hover:bg-[--mocha] transition">${t(
        "cart.emptyCta"
      )}</a></div>`;
    foot.innerHTML = "";
    return;
  }

  body.innerHTML = cart
    .map((line) => {
      const it = findItem(line.id);
      if (!it) return "";
      return `<article class="flex gap-4 py-4 border-b border-[--line] last:border-0">
        <div class="img-frame h-20 w-20 shrink-0 rounded-2xl overflow-hidden">
          <img src="${IMG(it.img, 200)}" alt="${it[LANG].name}" loading="lazy" decoding="async" class="h-full w-full object-cover">
        </div>
        <div class="flex-1 min-w-0">
          <h3 class="text-sm font-medium truncate">${it[LANG].name}</h3>
          <p class="mt-1 text-sm text-[--mocha]">${money(it.price)}</p>
          <div class="mt-2 flex items-center gap-3">
            <div class="inline-flex items-center rounded-full border border-[--line]">
              <button type="button" class="h-8 w-8 grid place-items-center hover:bg-[--sand] rounded-full" data-qty="${it.id}" data-delta="-1" aria-label="-">−</button>
              <span class="w-7 text-center text-sm">${
                LANG === "fa" ? line.qty.toLocaleString("fa-AF") : line.qty
              }</span>
              <button type="button" class="h-8 w-8 grid place-items-center hover:bg-[--sand] rounded-full" data-qty="${it.id}" data-delta="1" aria-label="+">+</button>
            </div>
            <button type="button" class="text-xs text-[--mocha] hover:text-[--espresso] underline" data-remove="${it.id}">${t(
              "cart.remove"
            )}</button>
          </div>
        </div>
      </article>`;
    })
    .join("");

  foot.innerHTML = `
    <div class="flex items-center justify-between text-sm">
      <span class="text-[--mocha]">${t("cart.total")}</span>
      <span class="font-display text-xl font-semibold">${money(cartTotal())}</span>
    </div>
    <button type="button" data-checkout class="w-full rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-medium text-white hover:brightness-95 transition inline-flex items-center justify-center gap-2">
      <svg viewBox="0 0 24 24" fill="currentColor" class="h-4 w-4" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6a11 11 0 0 1-4.2-3.9c-.3-.5-.7-1.2-.7-2s.4-1.3.6-1.5c.2-.2.4-.3.6-.3h.4c.2 0 .4 0 .6.4l.8 1.8c.1.2 0 .4-.1.5l-.3.4c-.1.2-.3.3-.1.6.2.3.7 1.1 1.4 1.7.9.8 1.6 1 1.9 1.2.2.1.4.1.5-.1l.6-.7c.2-.2.3-.2.6-.1l1.7.8c.3.1.4.2.5.3 0 .1 0 .4-.1.9Z"/></svg>
      ${t("cart.checkout")}
    </button>
    <button type="button" data-clear class="w-full text-xs text-[--mocha] hover:text-[--espresso] underline">${t(
      "cart.clear"
    )}</button>
    <p class="text-[11px] leading-relaxed text-[--mocha]/80 text-center">${t("cart.note")}</p>`;

  initImages(body);
}

/* WhatsApp checkout — builds a clean, readable order message ------------- */
function checkoutWhatsApp() {
  if (!cart.length) return;
  const lines = cart.map((l) => {
    const it = findItem(l.id);
    return `• ${it[LANG].name} × ${l.qty} — ${money(it.price * l.qty)}`;
  });
  const msg = [
    `*${t("wa.header")}*`,
    "",
    `*${t("wa.items")}:*`,
    ...lines,
    "",
    `*${t("wa.total")}:* ${money(cartTotal())}`,
    "",
    t("wa.thanks"),
  ].join("\n");
  window.open(`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
}

/* ----------------------------------------------------------------- toast */
let toastTimer;
function showToast(text) {
  let el = document.getElementById("aryo-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "aryo-toast";
    el.setAttribute("role", "status");
    el.className =
      "fixed z-[70] bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-[--espresso] text-white text-sm px-5 py-3 shadow-xl opacity-0 translate-y-3 transition-all duration-300";
    document.body.appendChild(el);
  }
  el.textContent = text;
  requestAnimationFrame(() => el.classList.remove("opacity-0", "translate-y-3"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("opacity-0", "translate-y-3"), 2200);
}

/* --------------------------------------------------- reusable menu cards */
function menuCard(item) {
  return `
  <article class="group card-hover flex flex-col rounded-3xl border border-[--line] bg-white overflow-hidden">
    <div class="img-frame zoom-media relative aspect-[4/3] overflow-hidden">
      <img src="${IMG(item.img, 700)}" alt="${item[LANG].name} at Aryo Cafe, Herat"
        loading="lazy" decoding="async" class="h-full w-full object-cover">
    </div>
    <div class="flex flex-1 flex-col p-5">
      <div class="flex items-start justify-between gap-3">
        <h3 class="font-display text-base font-semibold leading-snug">${item[LANG].name}</h3>
        <span class="shrink-0 text-sm font-medium text-[--caramel]">${money(item.price)}</span>
      </div>
      <p class="mt-2 text-sm leading-relaxed text-[--mocha]">${item[LANG].desc}</p>
      <button type="button" data-add="${item.id}"
        class="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-[--espresso] px-4 py-2.5 text-sm font-medium text-[--espresso] hover:bg-[--espresso] hover:text-white transition">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="h-4 w-4" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg>
        ${t("menu.add")}
      </button>
    </div>
  </article>`;
}

/* Home page — popular grid */
function renderPopular() {
  const grid = document.getElementById("popular-grid");
  if (!grid) return;
  grid.innerHTML = MENU_ITEMS.filter((i) => i.popular)
    .slice(0, 6)
    .map((i) => `<div class="reveal">${menuCard(i)}</div>`)
    .join("");
  initImages(grid);
  initReveal();
}

/* Menu page — filtering + show more */
const PAGE_SIZE = 6;
function initMenuPage() {
  const grid = document.getElementById("menu-grid");
  if (!grid) return;
  const filters = document.getElementById("menu-filters");
  let active = "all";
  let shown = PAGE_SIZE;

  const list = () =>
    active === "all" ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.cat === active);

  function renderFilters() {
    filters.innerHTML = MENU_CATEGORIES.map(
      (c) => `<button type="button" data-cat="${c.id}"
        class="shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition border ${
          c.id === active
            ? "bg-[--espresso] text-white border-[--espresso]"
            : "bg-white text-[--espresso] border-[--line] hover:bg-[--sand]"
        }">${c[LANG]}</button>`
    ).join("");
  }

  function renderGrid() {
    const items = list();
    grid.innerHTML = items.length
      ? items
          .slice(0, shown)
          .map((i) => `<div class="reveal">${menuCard(i)}</div>`)
          .join("")
      : `<p class="col-span-full py-16 text-center text-sm text-[--mocha]">${t("menu.empty")}</p>`;
    const more = document.getElementById("menu-more");
    if (more) {
      const hasMore = items.length > shown;
      const expanded = shown > PAGE_SIZE;
      more.classList.toggle("hidden", !hasMore && !expanded);
      more.textContent = hasMore ? t("menu.more") : t("menu.less");
      more.dataset.mode = hasMore ? "more" : "less";
    }
    initImages(grid);
    initReveal();
  }

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    active = btn.dataset.cat;
    shown = PAGE_SIZE;
    renderFilters();
    renderGrid();
  });

  document.getElementById("menu-more")?.addEventListener("click", (e) => {
    shown = e.target.dataset.mode === "more" ? shown + PAGE_SIZE : PAGE_SIZE;
    renderGrid();
    if (e.target.dataset.mode === "less") grid.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.addEventListener("aryo:langchange", () => {
    renderFilters();
    renderGrid();
  });

  renderFilters();
  renderGrid();
}

/* Contact form -> WhatsApp */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const msg = [
      `*Aryo Cafe — ${data.get("name")}*`,
      `${data.get("phone")}`,
      "",
      `${data.get("message")}`,
    ].join("\n");
    window.open(`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
    form.reset();
  });
}

/* -------------------------------------------------------------- bootstrap */
document.addEventListener("DOMContentLoaded", () => {
  buildHeader();
  buildFooter();
  buildCart();
  applyLanguage(LANG);
  renderPopular();
  initMenuPage();
  initContactForm();
  initImages();
  initReveal();

  // Global delegated actions
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) addToCart(add.dataset.add);

    const qty = e.target.closest("[data-qty]");
    if (qty) {
      const line = cart.find((l) => l.id === qty.dataset.qty);
      if (line) setQty(line.id, line.qty + Number(qty.dataset.delta));
    }

    const rm = e.target.closest("[data-remove]");
    if (rm) setQty(rm.dataset.remove, 0);

    if (e.target.closest("[data-checkout]")) checkoutWhatsApp();
    if (e.target.closest("[data-clear]")) {
      cart = [];
      saveCart();
      renderCart();
    }

    const lang = e.target.closest("[data-lang-btn]");
    if (lang) applyLanguage(lang.dataset.langBtn);
  });

  // Re-render language-dependent dynamic blocks
  document.addEventListener("aryo:langchange", () => {
    renderPopular();
  });
});
