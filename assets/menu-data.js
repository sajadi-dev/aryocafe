/* ==========================================================================
   Aryo Cafe — menu data (single source of truth)
   Used by the Menu page and by the "Popular" section on the Home page.
   Prices are in Afghani (AFN).
   ========================================================================== */

const IMG = (id, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const MENU_CATEGORIES = [
  { id: "all", en: "All", fa: "همه" },
  { id: "coffee", en: "Coffee", fa: "قهوه" },
  { id: "espresso", en: "Espresso", fa: "اسپرسو" },
  { id: "cold", en: "Cold Drinks", fa: "نوشیدنی سرد" },
  { id: "signature", en: "Signature", fa: "ویژه آریو" },
  { id: "dessert", en: "Desserts", fa: "دسر" },
  { id: "breakfast", en: "Breakfast", fa: "صبحانه" },
];

const MENU_ITEMS = [
  // ---- Coffee ---------------------------------------------------------
  {
    id: "flat-white",
    cat: "coffee",
    price: 180,
    popular: true,
    img: "photo-1517701550927-30cf4ba1dba5",
    en: { name: "Flat White", desc: "Double ristretto with velvet steamed milk." },
    fa: { name: "فلت وایت", desc: "دو شات ریسترتو با شیر مخملی بخارپز." },
  },
  {
    id: "cappuccino",
    cat: "coffee",
    price: 170,
    popular: true,
    img: "photo-1572442388796-11668a67e53d",
    en: { name: "Cappuccino", desc: "Balanced espresso, dense foam, cocoa dust." },
    fa: { name: "کاپوچینو", desc: "اسپرسوی متعادل، کف غلیظ و پودر کاکائو." },
  },
  {
    id: "latte",
    cat: "coffee",
    price: 175,
    img: "photo-1461023058943-07fcbe16d735",
    en: { name: "Caffè Latte", desc: "Smooth and milky, our everyday favourite." },
    fa: { name: "کافه لاته", desc: "نرم و شیری، انتخاب هر روز مهمانان ما." },
  },
  {
    id: "mocha",
    cat: "coffee",
    price: 210,
    img: "photo-1497935586351-b67a49e012bf",
    en: { name: "Herat Mocha", desc: "Dark chocolate, espresso and whipped cream." },
    fa: { name: "موکا هرات", desc: "شکلات تلخ، اسپرسو و خامه فرم گرفته." },
  },
  {
    id: "v60",
    cat: "coffee",
    price: 220,
    img: "photo-1447933601403-0c6688de566e",
    en: { name: "V60 Pour Over", desc: "Single origin, hand brewed, bright and clean." },
    fa: { name: "پوراور V60", desc: "تک‌خاستگاه، دم‌آوری دستی، شفاف و روشن." },
  },
  {
    id: "turkish",
    cat: "coffee",
    price: 150,
    img: "photo-1509042239860-f550ce710b93",
    en: { name: "Turkish Coffee", desc: "Slow cooked on sand, served with dates." },
    fa: { name: "قهوه ترک", desc: "پخت آهسته روی شن، همراه با خرما." },
  },

  // ---- Espresso -------------------------------------------------------
  {
    id: "espresso-single",
    cat: "espresso",
    price: 120,
    popular: true,
    img: "photo-1510707577719-ae7c14805e3a",
    en: { name: "Espresso", desc: "Aryo house blend, thick crema, caramel finish." },
    fa: { name: "اسپرسو", desc: "ترکیب ویژه آریو، کرمای غلیظ با طعم کاراملی." },
  },
  {
    id: "macchiato",
    cat: "espresso",
    price: 140,
    img: "photo-1485808191679-5f86510681a2",
    en: { name: "Macchiato", desc: "Espresso marked with a spoon of milk foam." },
    fa: { name: "ماکیاتو", desc: "اسپرسو با یک قاشق کف شیر." },
  },
  {
    id: "cortado",
    cat: "espresso",
    price: 160,
    img: "photo-1534778101976-62847782c213",
    en: { name: "Cortado", desc: "Equal parts espresso and warm milk." },
    fa: { name: "کورتادو", desc: "نسبت برابر اسپرسو و شیر گرم." },
  },
  {
    id: "americano",
    cat: "espresso",
    price: 130,
    img: "photo-1521302080334-4bebac2763a6",
    en: { name: "Americano", desc: "Long black, clean body, no bitterness." },
    fa: { name: "آمریکانو", desc: "بدنه شفاف و بدون تلخی." },
  },

  // ---- Cold -----------------------------------------------------------
  {
    id: "iced-latte",
    cat: "cold",
    price: 190,
    popular: true,
    img: "photo-1523371683702-af0e9d0d4d0c",
    en: { name: "Iced Latte", desc: "Chilled espresso over milk and clear ice." },
    fa: { name: "آیس لاته", desc: "اسپرسوی خنک روی شیر و یخ شفاف." },
  },
  {
    id: "cold-brew",
    cat: "cold",
    price: 200,
    img: "photo-1461023058943-07fcbe16d735",
    en: { name: "Cold Brew", desc: "Steeped 18 hours, smooth and low acidity." },
    fa: { name: "کلد برو", desc: "۱۸ ساعت دم‌کشیده، نرم و کم‌اسید." },
  },
  {
    id: "iced-mocha",
    cat: "cold",
    price: 220,
    img: "photo-1578314675249-a6910f80cc4e",
    en: { name: "Iced Mocha", desc: "Chocolate, espresso, milk and cold foam." },
    fa: { name: "آیس موکا", desc: "شکلات، اسپرسو، شیر و کف سرد." },
  },
  {
    id: "lemon-mint",
    cat: "cold",
    price: 160,
    img: "photo-1497534446932-c925b458314e",
    en: { name: "Lemon & Mint", desc: "Fresh pressed lemon with Herat mint." },
    fa: { name: "لیمو نعناع", desc: "لیموی تازه با نعناع هرات." },
  },

  // ---- Signature ------------------------------------------------------
  {
    id: "aryo-saffron",
    cat: "signature",
    price: 260,
    popular: true,
    img: "photo-1515823064-d6e0c04616a7",
    en: { name: "Aryo Saffron Latte", desc: "Herati saffron, cardamom and espresso." },
    fa: { name: "لاته زعفرانی آریو", desc: "زعفران هرات، هل و اسپرسو." },
  },
  {
    id: "pistachio-cloud",
    cat: "signature",
    price: 250,
    img: "photo-1541167760496-1628856ab772",
    en: { name: "Pistachio Cloud", desc: "Pistachio cream, espresso, salted foam." },
    fa: { name: "ابر پسته‌ای", desc: "کرم پسته، اسپرسو و کف نمکی." },
  },
  {
    id: "date-cortado",
    cat: "signature",
    price: 230,
    img: "photo-1442512595331-e89e73853f31",
    en: { name: "Date Cortado", desc: "Date syrup, espresso, silky milk." },
    fa: { name: "کورتادو خرما", desc: "شیره خرما، اسپرسو و شیر لطیف." },
  },

  // ---- Desserts -------------------------------------------------------
  {
    id: "cheesecake",
    cat: "dessert",
    price: 240,
    popular: true,
    img: "photo-1551024506-0bccd828d307",
    en: { name: "New York Cheesecake", desc: "Baked daily, berry compote on the side." },
    fa: { name: "چیزکیک نیویورکی", desc: "پخت روزانه با سس توت تازه." },
  },
  {
    id: "tiramisu",
    cat: "dessert",
    price: 250,
    img: "photo-1571877227200-a0d98ea607e9",
    en: { name: "Tiramisu", desc: "Mascarpone, espresso soaked savoiardi." },
    fa: { name: "تیرامیسو", desc: "ماسکارپونه و بیسکویت آغشته به اسپرسو." },
  },
  {
    id: "croissant",
    cat: "dessert",
    price: 130,
    img: "photo-1555507036-ab1f4038808a",
    en: { name: "Butter Croissant", desc: "72 hour laminated, baked each morning." },
    fa: { name: "کروسان کره‌ای", desc: "خمیر ۷۲ ساعته، پخت هر صبح." },
  },
  {
    id: "brownie",
    cat: "dessert",
    price: 180,
    img: "photo-1606313564200-e75d5e30476c",
    en: { name: "Walnut Brownie", desc: "Fudgy centre with Herat walnuts." },
    fa: { name: "براونی گردویی", desc: "مغز نرم شکلاتی با گردوی هرات." },
  },

  // ---- Breakfast ------------------------------------------------------
  {
    id: "avocado-toast",
    cat: "breakfast",
    price: 320,
    popular: true,
    img: "photo-1533089860892-a7c6f0a88666",
    en: { name: "Avocado Toast", desc: "Sourdough, avocado, poached egg, chili." },
    fa: { name: "تست آووکادو", desc: "نان خمیرترش، آووکادو، تخم‌مرغ و فلفل." },
  },
  {
    id: "aryo-breakfast",
    cat: "breakfast",
    price: 420,
    img: "photo-1504754524776-8f4f37790ca0",
    en: { name: "Aryo Breakfast", desc: "Eggs, cheese, olives, honey, fresh bread." },
    fa: { name: "صبحانه آریو", desc: "تخم‌مرغ، پنیر، زیتون، عسل و نان تازه." },
  },
  {
    id: "pancakes",
    cat: "breakfast",
    price: 280,
    img: "photo-1528207776546-365bb710ee93",
    en: { name: "Honey Pancakes", desc: "Stacked pancakes with honey and cream." },
    fa: { name: "پنکیک عسلی", desc: "پنکیک لایه‌ای با عسل و خامه." },
  },
  {
    id: "omelette",
    cat: "breakfast",
    price: 260,
    img: "photo-1482049016688-2d3e1b311543",
    en: { name: "Herb Omelette", desc: "Three eggs, herbs, feta, toasted bread." },
    fa: { name: "املت سبزیجات", desc: "سه تخم‌مرغ، سبزی، فتا و نان برشته." },
  },
];
