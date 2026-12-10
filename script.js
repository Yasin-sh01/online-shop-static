    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['Vazirmatn', 'sans-serif'],
            serif: ['Cormorant Garamond', 'serif'],
          },
          colors: {
            ivory: '#FAF9F6',
            charcoal: '#141414',
            brass: {
              DEFAULT: '#B8975A',
              light: '#DFC38B',
              dark: '#8C6F3A',
            },
            obsidian: '#0B0B0D',
            slateDark: '#16161A',
          }
        }
      }
    }

    // =========================================================================
    // ۱. دسته‌بندی‌های رگال منوی اصلی (هر کدام به صفحه محصولات همان دسته وصل می‌شود)
    // =========================================================================
    const RACK_CATEGORIES = [
      {
        id: 'coats',
        title: 'کت و پالتو',
        subtitle: 'پالتو پشمی، ترنچ‌کت و کت جین',
        visualType: 'coat',
        primaryHex: '#1F2024',
        accentHex: '#3B3D45'
      },
      {
        id: 'shirts',
        title: 'پیراهن و تاپ',
        subtitle: 'لینن نخ، بافت یقه اسکی و پیراهن رسمی',
        visualType: 'shirt',
        primaryHex: '#EFECE6',
        accentHex: '#D5CFC3'
      },
      {
        id: 'hoodies',
        title: 'هودی و دورس',
        subtitle: 'هودی سنگ‌شور و دورس باکسی ۴۵۰ گرمی',
        visualType: 'hoodie',
        primaryHex: '#2A3B32',
        accentHex: '#466153'
      },
      {
        id: 'pants',
        title: 'شلوار',
        subtitle: 'شلوار پیلی‌دار، راسته و کارگو',
        visualType: 'pants',
        primaryHex: '#4A4E54',
        accentHex: '#6C717A'
      },
      {
        id: 'hats',
        title: 'کلاه',
        subtitle: 'کلاه فدورا پشمی و کپ جیر',
        visualType: 'hat',
        primaryHex: '#7A5230',
        accentHex: '#A67246'
      },
      {
        id: 'accessories',
        title: 'اکسسوری و کیف',
        subtitle: 'کیف دوشی چرم و شال کشمیر',
        visualType: 'bag',
        primaryHex: '#19191D',
        accentHex: '#B8975A'
      }
    ];

    // =========================================================================
    // ۲. دیتابیس کامل محصولات در تمامی دسته‌بندی‌ها
    // =========================================================================
    let PRODUCTS = [
      // --- کت و پالتو ---
      {
        id: 'blazer-noir',
        name: 'پالتو پشمی ساختاریافته نوآر',
        enName: 'NOIR STRUCTURED WOOL OVERCOAT',
        category: 'coats',
        categoryLabel: 'کت و پالتو',
        price: 4650000,
        oldPrice: 5200000,
        badge: 'پرفروش',
        visualType: 'coat',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [
          { name: 'مشکی زغالی', hex: '#1B1B1F', accent: '#36363E' },
          { name: 'عنابی تیره', hex: '#5A1E28', accent: '#822E3C' },
          { name: 'سرمه‌ای شب', hex: '#182436', accent: '#2A3E5C' }
        ],
        fabric: '۸۰٪ پشم مرینوس اعلا، ۲۰٪ ویسکوز تنفس‌پذیر با آستر ساتن',
        fit: 'برش کلاسیک-مدرن با شانه‌های خوش‌فرم',
        description: 'پالتوی پشمی دوخت ظریف با یقه‌های پهن برگشته، دکمه‌های برنجی مات و ریزش بی‌نقص مناسب استایل‌های رسمی و روزمره سرد فصل.'
      },
      {
        id: 'trench-sand',
        name: 'ترنچ‌کت کلاسیک شنی',
        enName: 'SAND HERITAGE TRENCH COAT',
        category: 'coats',
        categoryLabel: 'کت و پالتو',
        price: 3980000,
        oldPrice: null,
        badge: 'جدید',
        visualType: 'trench',
        sizes: ['S', 'M', 'L'],
        colors: [
          { name: 'شنی گرم', hex: '#C2A882', accent: '#9E825B' },
          { name: 'کرم استخوانی', hex: '#E5DEC9', accent: '#C4BA9E' }
        ],
        fabric: 'گاباردین پنبه‌ای ضدآب با بافت متراکم',
        fit: 'آزاد و روان همراه با کمربند قابل تنظیم',
        description: 'ترنچ‌کت الهام‌گرفته از طراحی‌های ماندگار اروپایی با یقه برگردان، سگک برنجی و قابلیت ست شدن آسان روی کت یا هودی.'
      },
      {
        id: 'denim-indigo',
        name: 'کت جین تراکر نیلی',
        enName: 'INDIGO TRUCKER DENIM JACKET',
        category: 'coats',
        categoryLabel: 'کت و پالتو',
        price: 2890000,
        oldPrice: 3300000,
        badge: null,
        visualType: 'denim',
        sizes: ['M', 'L', 'XL'],
        colors: [
          { name: 'نیلی سنگ‌شور', hex: '#2B4C7E', accent: '#4A73B0' },
          { name: 'ذغالی شسته', hex: '#2E3238', accent: '#4C525C' }
        ],
        fabric: '۱۰۰٪ پنبه جین ۱۴ اونس با دوخت کنتراست طلایی',
        fit: 'باکسی استاندارد با جیب‌های کاربردی روی سینه',
        description: 'کت جین مقاوم و خوش‌فرم با دکمه‌های فلزی ضدزنگ و دوخت‌های تمیز که با گذر زمان فرم منحصربه‌فرد خود را حفظ می‌کند.'
      },

      // --- پیراهن و تاپ ---
      {
        id: 'linen-ivory',
        name: 'پیراهن لینن عاجی آتلیه',
        enName: 'IVORY RELAXED LINEN SHIRT',
        category: 'shirts',
        categoryLabel: 'پیراهن و تاپ',
        price: 1850000,
        oldPrice: 2150000,
        badge: 'پرفروش',
        visualType: 'shirt',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [
          { name: 'عاجی طبیعی', hex: '#F3EFE6', accent: '#DDD5C5' },
          { name: 'آبی یخی', hex: '#C6D6E2', accent: '#9BB3C7' },
          { name: 'سبز مریم‌گلی', hex: '#9FB3A4', accent: '#7B9181' }
        ],
        fabric: '۱۰۰٪ کتان و لینن طبیعی با تنفس‌پذیری بالا',
        fit: 'راحت و خنک با سجاف دکمه‌خور مخفی',
        description: 'پیراهنی سبک و خوش‌دوخت با بافت طبیعی لینن که هم به تنهایی و هم به صورت لایه رویی روی تیشرت جلوه‌ای شیک ایجاد می‌کند.'
      },
      {
        id: 'turtleneck-onyx',
        name: 'بافت یقه اسکی ابریشمی اونیکس',
        enName: 'ONYX FINE-KNIT TURTLENECK',
        category: 'shirts',
        categoryLabel: 'پیراهن و تاپ',
        price: 2240000,
        oldPrice: null,
        badge: 'محبوب',
        visualType: 'knit',
        sizes: ['S', 'M', 'L'],
        colors: [
          { name: 'مشکی اونیکس', hex: '#17171A', accent: '#2F2F36' },
          { name: 'خاکستری فلامل', hex: '#6E7178', accent: '#92969E' }
        ],
        fabric: 'ترکیب پشم ظریف و نخ بامبو نرم بدون ایجاد حساسیت',
        fit: 'جذب و خوش‌فرم برای پوشیدن زیر کت و پالتو',
        description: 'بافت ریز و لطیف با یقه اسکی استاندارد که فرم گردن را حفظ کرده و گرمای دلپذیری در فصول خنک فراهم می‌کند.'
      },

      // --- هودی و دورس ---
      {
        id: 'hoodie-forest',
        name: 'هودی سنگ‌شور جنگلی ۴۵۰ گرمی',
        enName: 'FOREST HEAVYWEIGHT HOODIE',
        category: 'hoodies',
        categoryLabel: 'هودی و دورس',
        price: 2490000,
        oldPrice: 2850000,
        badge: 'پرفروش',
        visualType: 'hoodie',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [
          { name: 'سبز جنگلی', hex: '#2D4236', accent: '#486655' },
          { name: 'زغال اخته‌ای تیره', hex: '#3A232B', accent: '#5C3845' },
          { name: 'دودی گرافیتی', hex: '#26282C', accent: '#41454D' }
        ],
        fabric: 'فلامنت پنبه‌ای سنگین ۴۵۰ گرمی با داخل توکرکی لطیف',
        fit: 'باکسی و مدرن با سرآستین و کمر کش‌باف ضخیم',
        description: 'هودی سنگین‌وزن و ایستاده با کلاه دولایه خوش‌فرم و جیب کانگورویی جادار، مناسب استایل خیابانی لوکس.'
      },

      // --- شلوار ---
      {
        id: 'trouser-slate',
        name: 'شلوار پیلی‌دار راسته اسلیت',
        enName: 'SLATE PLEATED TAILORED TROUSER',
        category: 'pants',
        categoryLabel: 'شلوار',
        price: 2680000,
        oldPrice: 3100000,
        badge: 'پیشنهاد ویژه',
        visualType: 'pants',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [
          { name: 'خاکستری اسلیت', hex: '#4C515A', accent: '#6D737E' },
          { name: 'مشکی مات', hex: '#19191C', accent: '#323238' },
          { name: 'قهوه‌ای شکلاتی', hex: '#4A3224', accent: '#6E4B37' }
        ],
        fabric: 'پارچه فیلامنت و پشم سبک با مقاومت عالی در برابر چروک',
        fit: 'دمپا راسته با پیلی جلو و خط اتوی ماندگار',
        description: 'شلواری خوش‌دوخت و همه‌فن‌حریف که هم با کت و پیراهن رسمی و هم با هودی و کفش کژوال به زیبایی ست می‌شود.'
      },
      {
        id: 'cargo-olive',
        name: 'شلوار کارگو مدرن زیتونی',
        enName: 'OLIVE UTILITY CARGO PANT',
        category: 'pants',
        categoryLabel: 'شلوار',
        price: 2540000,
        oldPrice: null,
        badge: 'جدید',
        visualType: 'cargo',
        sizes: ['M', 'L', 'XL'],
        colors: [
          { name: 'زیتونی تیره', hex: '#3F4A36', accent: '#5D6E4F' },
          { name: 'خاکی صحرایی', hex: '#8C7A5B', accent: '#B09B76' }
        ],
        fabric: 'ریپ‌استاپ پنبه‌ای بادوام با جیب‌های بغل حجم‌دار',
        fit: 'راسته کاربردی با بند تنظیم در مچ پا',
        description: 'ترکیب کارایی جیب‌های بغل با برش تمیز و مینیمال؛ انتخابی ایده‌آل برای استایل‌های روزمره و سفر.'
      },

      // --- کلاه ---
      {
        id: 'fedora-wool',
        name: 'کلاه فدورا پشمی قهوه‌ای کگنیاک',
        enName: 'COGNAC WOOL FEDORA HAT',
        category: 'hats',
        categoryLabel: 'کلاه',
        price: 1490000,
        oldPrice: 1750000,
        badge: 'پرفروش',
        visualType: 'hat',
        sizes: ['S', 'M', 'L'],
        colors: [
          { name: 'قهوه‌ای کگنیاک', hex: '#8B5A2B', accent: '#B57A40' },
          { name: 'مشکی کلاسیک', hex: '#18181B', accent: '#34343B' }
        ],
        fabric: 'نمد پشمی ۱۰۰٪ قالب‌گیری‌شده با نوار چرمی و سگک برنجی',
        fit: 'استاندارد با لبه متعادل و فرم‌دهی حرفه‌ای',
        description: 'کلاه فدورا با تاج خوش‌فرم و نوار مشکی که استایل پاییزی و زمستانی شما را یک سر و گردن متمایز می‌کند.'
      },
      {
        id: 'cap-suede',
        name: 'کلاه کپ جیر مخملی برنز',
        enName: 'BRONZE SUEDE 6-PANEL CAP',
        category: 'hats',
        categoryLabel: 'کلاه',
        price: 1120000,
        oldPrice: null,
        badge: null,
        visualType: 'cap',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [
          { name: 'برنزی گرم', hex: '#7A5432', accent: '#A37347' },
          { name: 'ذغالی', hex: '#232428', accent: '#3E4047' }
        ],
        fabric: 'جیر مصنوعی مخملی لطیف با آستر نخی عرق‌گیر',
        fit: 'قابل تنظیم از پشت با سگک فلزی برنجی',
        description: 'کپ شش‌پنل با بافت مخملی نرم و دوخت‌های دقیق روی نقاب، مناسب تکمیل استایل‌های اسپرت و نیمه‌رسمی.'
      },

      // --- اکسسوری و کیف ---
      {
        id: 'crossbody-noir',
        name: 'کیف دوشی چرم طبیعی نوآر',
        enName: 'NOIR FULL-GRAIN LEATHER BAG',
        category: 'accessories',
        categoryLabel: 'اکسسوری و کیف',
        price: 3450000,
        oldPrice: 3900000,
        badge: 'محدود',
        visualType: 'bag',
        sizes: ['M', 'L'],
        colors: [
          { name: 'مشکی براق/مات', hex: '#16161A', accent: '#B8975A' },
          { name: 'قهوه‌ای تیره', hex: '#3B2316', accent: '#B8975A' }
        ],
        fabric: 'چرم طبیعی گاوی با یراق‌آلات آبکاری‌شده طلایی-برنجی',
        fit: 'بند دوشی قابل تنظیم با محفظه داخلی منظم',
        description: 'کیف دوشی ساختاری و جمع‌وجور با قفل فلزی اختصاصی و دوخت دست‌دوز حاشیه‌ای برای همراهی همیشگی.'
      },
      {
        id: 'scarf-cashmere',
        name: 'شال گردن کشمیر ریشه‌دار کرم',
        enName: 'CREAM FRINGED CASHMERE SCARF',
        category: 'accessories',
        categoryLabel: 'اکسسوری و کیف',
        price: 1680000,
        oldPrice: null,
        badge: null,
        visualType: 'scarf',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [
          { name: 'کرم صدفی', hex: '#E8E0CE', accent: '#C7BBA3' },
          { name: 'خاکستری روشن', hex: '#C8CCD0', accent: '#9FA5AC' }
        ],
        fabric: 'ترکیب کشمیر و پشم نرم با ریشه‌های دست‌تاب',
        fit: 'ابعاد استاندارد ۱۸۰×۳۵ سانتی‌متر',
        description: 'شال گردن فوق‌العاده نرم و سبک با ریشه‌های مرتب که به راحتی روی کت، پالتو یا هودی قرار می‌گیرد.'
      }
    ];

    // =========================================================================
    // ۳. رندر گرافیک SVG اختصاصی هر آویز روی رگال و کارت‌های محصول (چندلایه و استودیویی)
    // =========================================================================
    function renderGarmentSVG(type, primaryHex, accentHex, uid = '') {
      const safeUid = String(uid).replace(/[^a-zA-Z0-9_-]/g, '');
      const gradId = `g-${type}-${safeUid}-${primaryHex.replace('#', '')}`;
      const sheenId = `s-${type}-${safeUid}-${primaryHex.replace('#', '')}`;
      const weaveId = `w-${type}-${safeUid}-${primaryHex.replace('#', '')}`;
      const shadowId = `sh-${type}-${safeUid}-${primaryHex.replace('#', '')}`;

      const defs = `
        <defs>
          <linearGradient id="${gradId}" x1="12%" y1="4%" x2="92%" y2="96%">
            <stop offset="0%" stop-color="${primaryHex}" stop-opacity="0.95" />
            <stop offset="38%" stop-color="${primaryHex}" />
            <stop offset="76%" stop-color="${accentHex}" />
            <stop offset="100%" stop-color="#0A0A0C" stop-opacity="0.92" />
          </linearGradient>

          <linearGradient id="${sheenId}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22" />
            <stop offset="22%" stop-color="#FFFFFF" stop-opacity="0.06" />
            <stop offset="52%" stop-color="#000000" stop-opacity="0.03" />
            <stop offset="82%" stop-color="#000000" stop-opacity="0.18" />
            <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.12" />
          </linearGradient>

          <filter id="${shadowId}" x="-15%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="0" dy="10" stdDeviation="7" flood-color="#000000" flood-opacity="0.28" />
          </filter>

          <pattern id="${weaveId}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
            <line x1="0" y1="0" x2="0" y2="6" stroke="#FFFFFF" stroke-opacity="0.055" stroke-width="1" />
            <line x1="0" y1="0" x2="6" y2="0" stroke="#000000" stroke-opacity="0.06" stroke-width="0.7" />
          </pattern>
        </defs>
      `;

      // قلاب برنجی صیقلی و چوب‌لباسی چندلایه با سایه تماس روی یقه
      const woodenHanger = `
        <g>
          <path d="M95 5 C95 -5, 108 -5, 108 6 C108 13, 100 15, 100 22" fill="none" stroke="#E8CE96" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M96 5 C96 -3, 106 -3, 106 6" fill="none" stroke="#FFF8E6" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/>
          <ellipse cx="100" cy="23" rx="5" ry="2.4" fill="#DFC38B" stroke="#785E2F" stroke-width="0.9"/>
          <path d="M100 23 L41 47 C36 49, 37 54, 43 54 L157 54 C163 54, 164 49, 159 47 Z" fill="#4A321F" stroke="#24160C" stroke-width="1.3" stroke-linejoin="round"/>
          <path d="M45 49 L155 49" stroke="#9C714E" stroke-width="1.5" stroke-linecap="round" opacity="0.85"/>
          <path d="M56 54 Q100 61 144 54" fill="none" stroke="#000000" stroke-width="4" opacity="0.25"/>
        </g>
      `;

      // چوب‌لباسی مثلثی با میله گیره‌دار و گیره برنجی برای شلوارها
      const clampHanger = `
        <g>
          <path d="M95 5 C95 -5, 108 -5, 108 6 C108 13, 100 15, 100 22" fill="none" stroke="#E8CE96" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M100 22 L48 41 L152 41" fill="none" stroke="#4A321F" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M100 22 L48 41" fill="none" stroke="#9C714E" stroke-width="1.1" stroke-linecap="round" opacity="0.7"/>
          <rect x="42" y="39" width="116" height="7" rx="3.5" fill="#4A321F" stroke="#24160C" stroke-width="1.1"/>
          <rect x="55" y="36" width="9" height="16" rx="2" fill="url(#${gradId})" stroke="#DFC38B" stroke-width="1.1"/>
          <rect x="136" y="36" width="9" height="16" rx="2" fill="url(#${gradId})" stroke="#DFC38B" stroke-width="1.1"/>
          <line x1="59.5" y1="38" x2="59.5" y2="50" stroke="#FFF4D6" stroke-width="0.9" opacity="0.6"/>
          <line x1="140.5" y1="38" x2="140.5" y2="50" stroke="#FFF4D6" stroke-width="0.9" opacity="0.6"/>
        </g>
      `;

      // قلاب S شکل برنجی حجیم مخصوص کلاه و کیف
      const sHook = `
        <g>
          <path d="M95 4 C95 -5, 108 -5, 108 6 C108 14, 95 17, 95 26 C95 34, 107 35, 107 28" fill="none" stroke="#E8CE96" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M96 4 C96 -3, 106 -3, 106 6" fill="none" stroke="#FFF8E6" stroke-width="1.1" stroke-linecap="round" opacity="0.75"/>
        </g>
      `;

      switch (type) {
        case 'coat':
          return `
            <svg viewBox="0 0 200 265" class="w-full h-full overflow-visible">
              ${defs}
              <g filter="url(#${shadowId})">
                <!-- آستر داخلی کت در یقه و لبه -->
                <path d="M81 42 L100 128 L119 42 Z" fill="#121215" />
                <!-- بدنه و آستین‌های کت پشمی با چین و درز واقعی -->
                <path d="M50 47 L81 40 L100 45 L119 40 L150 47 L171 158 L151 163 L142 96 L143 222 L57 222 L58 96 L49 163 L29 158 Z" fill="url(#${gradId})" stroke="#0D0D10" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M50 47 L81 40 L100 45 L119 40 L150 47 L171 158 L151 163 L142 96 L143 222 L57 222 L58 96 L49 163 L29 158 Z" fill="url(#${weaveId})" />
                <path d="M50 47 L81 40 L100 45 L119 40 L150 47 L171 158 L151 163 L142 96 L143 222 L57 222 L58 96 L49 163 L29 158 Z" fill="url(#${sheenId})" />
                <!-- یقه‌های پهن برگشته (Notched Lapels) -->
                <path d="M81 40 L100 122 L73 92 L83 76 L72 64 Z" fill="${accentHex}" stroke="#0D0D10" stroke-width="1.2" stroke-linejoin="round"/>
                <path d="M119 40 L100 122 L127 92 L117 76 L128 64 Z" fill="${accentHex}" stroke="#0D0D10" stroke-width="1.2" stroke-linejoin="round"/>
                <!-- دوخت تزئینی روی لبه یقه -->
                <path d="M79 44 L97 114 L76 91 L85 76 L75 65" fill="none" stroke="#DFC38B" stroke-width="0.85" stroke-dasharray="2.5,2" opacity="0.65"/>
                <path d="M121 44 L103 114 L124 91 L115 76 L125 65" fill="none" stroke="#DFC38B" stroke-width="0.85" stroke-dasharray="2.5,2" opacity="0.65"/>
                <!-- چین‌های عمودی ریزش پارچه در پایین کت -->
                <path d="M74 148 Q71 186 73 221" fill="none" stroke="#000000" stroke-width="2" opacity="0.22"/>
                <path d="M126 148 Q129 186 127 221" fill="none" stroke="#FFFFFF" stroke-width="1.2" opacity="0.12"/>
                <!-- دکمه‌های برنجی و جیب‌های فیلتاب‌دار -->
                <line x1="100" y1="122" x2="100" y2="222" stroke="#0D0D10" stroke-width="1.3"/>
                <circle cx="95.5" cy="134" r="3.4" fill="#DFC38B" stroke="#6B5327" stroke-width="0.9"/>
                <circle cx="95.5" cy="164" r="3.4" fill="#DFC38B" stroke="#6B5327" stroke-width="0.9"/>
                <rect x="64" y="164" width="24" height="6" rx="1.5" fill="${accentHex}" stroke="#0D0D10" stroke-width="0.9"/>
                <rect x="112" y="164" width="24" height="6" rx="1.5" fill="${accentHex}" stroke="#0D0D10" stroke-width="0.9"/>
                <!-- پوکت اسکوئر ابریشمی جیبی -->
                <path d="M114 88 L131 88 L129 81 L122 84 L116 80 Z" fill="#FAF9F6" opacity="0.9"/>
                <!-- درز سرآستین و دکمه‌های سرآستین -->
                <line x1="33" y1="146" x2="51" y2="150" stroke="#0D0D10" stroke-width="1.2"/>
                <line x1="149" y1="150" x2="167" y2="146" stroke="#0D0D10" stroke-width="1.2"/>
                <circle cx="47" cy="142" r="1.8" fill="#DFC38B"/>
                <circle cx="153" cy="142" r="1.8" fill="#DFC38B"/>
              </g>
              ${woodenHanger}
            </svg>`;

        case 'trench':
          return `
            <svg viewBox="0 0 200 265" class="w-full h-full overflow-visible">
              ${defs}
              <g filter="url(#${shadowId})">
                <!-- دامن بلند بارانی با چین‌های ملایم -->
                <path d="M48 47 L80 40 L120 40 L152 47 L174 174 L153 178 L143 102 L149 250 L51 250 L57 102 L47 178 L26 174 Z" fill="url(#${gradId})" stroke="#2B251E" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M48 47 L80 40 L120 40 L152 47 L174 174 L153 178 L143 102 L149 250 L51 250 L57 102 L47 178 L26 174 Z" fill="url(#${weaveId})" />
                <path d="M48 47 L80 40 L120 40 L152 47 L174 174 L153 178 L143 102 L149 250 L51 250 L57 102 L47 178 L26 174 Z" fill="url(#${sheenId})" />
                <!-- یقه برگردان و شال‌یقه بارانی -->
                <path d="M80 40 L100 106 L70 80 L78 62 Z" fill="${accentHex}" stroke="#2B251E" stroke-width="1.2"/>
                <path d="M120 40 L100 106 L130 80 L122 62 Z" fill="${accentHex}" stroke="#2B251E" stroke-width="1.2"/>
                <!-- یوک شانه (Storm Flap) -->
                <path d="M62 66 L100 78 L138 66 L134 76 L100 88 L66 76 Z" fill="${accentHex}" opacity="0.7"/>
                <!-- دکمه‌های دو ردیفه -->
                <circle cx="90" cy="112" r="2.8" fill="#1F1D1A"/>
                <circle cx="110" cy="112" r="2.8" fill="#1F1D1A"/>
                <circle cx="90" cy="132" r="2.8" fill="#1F1D1A"/>
                <circle cx="110" cy="132" r="2.8" fill="#1F1D1A"/>
                <!-- کمربند کمر با سگک چرمی و برنجی -->
                <path d="M54 144 Q100 150 146 144 L147 156 Q100 162 53 156 Z" fill="${accentHex}" stroke="#2B251E" stroke-width="1.1"/>
                <rect x="93" y="141" width="14" height="17" rx="2.5" fill="none" stroke="#DFC38B" stroke-width="2.2"/>
                <line x1="93" y1="149.5" x2="100" y2="149.5" stroke="#DFC38B" stroke-width="2"/>
                <!-- خطوط ریزش پارچه در دامن -->
                <path d="M76 160 Q73 205 75 249" fill="none" stroke="#000000" stroke-width="1.8" opacity="0.2"/>
                <path d="M124 160 Q127 205 125 249" fill="none" stroke="#000000" stroke-width="1.8" opacity="0.2"/>
                <!-- بند سرآستین -->
                <rect x="30" y="154" width="20" height="6" rx="2" fill="${accentHex}" transform="rotate(-10 40 157)"/>
                <rect x="150" y="154" width="20" height="6" rx="2" fill="${accentHex}" transform="rotate(10 160 157)"/>
              </g>
              ${woodenHanger}
            </svg>`;

        case 'denim':
          return `
            <svg viewBox="0 0 200 265" class="w-full h-full overflow-visible">
              ${defs}
              <g filter="url(#${shadowId})">
                <path d="M48 47 L80 40 L120 40 L152 47 L171 154 L151 159 L142 94 L142 198 L58 198 L58 94 L49 159 L29 154 Z" fill="url(#${gradId})" stroke="#101824" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M48 47 L80 40 L120 40 L152 47 L171 154 L151 159 L142 94 L142 198 L58 198 L58 94 L49 159 L29 154 Z" fill="url(#${weaveId})" />
                <path d="M48 47 L80 40 L120 40 L152 47 L171 154 L151 159 L142 94 L142 198 L58 198 L58 94 L49 159 L29 154 Z" fill="url(#${sheenId})" />
                <!-- یقه تراکر جین -->
                <path d="M80 40 L98 66 L72 58 Z" fill="${accentHex}" stroke="#101824" stroke-width="1.2"/>
                <path d="M120 40 L102 66 L128 58 Z" fill="${accentHex}" stroke="#101824" stroke-width="1.2"/>
                <!-- دوخت‌های نخ طلایی (Contrast Stitching) -->
                <line x1="81" y1="64" x2="81" y2="196" stroke="#DFC38B" stroke-width="1.2" stroke-dasharray="3,2"/>
                <line x1="119" y1="64" x2="119" y2="196" stroke="#DFC38B" stroke-width="1.2" stroke-dasharray="3,2"/>
                <!-- جیب‌های سینه با درپوش دکمه‌دار -->
                <path d="M65 78 L88 78 L88 104 L76.5 110 L65 104 Z" fill="${accentHex}" fill-opacity="0.45" stroke="#DFC38B" stroke-width="1.1"/>
                <path d="M112 78 L135 78 L135 104 L123.5 110 L112 104 Z" fill="${accentHex}" fill-opacity="0.45" stroke="#DFC38B" stroke-width="1.1"/>
                <circle cx="100" cy="86" r="3" fill="#DFC38B" stroke="#6B5327" stroke-width="0.8"/>
                <circle cx="100" cy="118" r="3" fill="#DFC38B" stroke="#6B5327" stroke-width="0.8"/>
                <circle cx="100" cy="150" r="3" fill="#DFC38B" stroke="#6B5327" stroke-width="0.8"/>
                <!-- نوار کمر (Waistband) -->
                <rect x="58" y="184" width="84" height="14" fill="${accentHex}" fill-opacity="0.55" stroke="#DFC38B" stroke-width="0.9" stroke-dasharray="3,2"/>
              </g>
              ${woodenHanger}
            </svg>`;

        case 'shirt':
          return `
            <svg viewBox="0 0 200 265" class="w-full h-full overflow-visible">
              ${defs}
              <g filter="url(#${shadowId})">
                <!-- بدنه و آستین پیراهن لینن با ریزش طبیعی -->
                <path d="M51 47 L82 39 L100 44 L118 39 L149 47 L169 156 L150 160 L141 94 L141 216 C120 223, 80 223, 59 216 L59 94 L50 160 L31 156 Z" fill="url(#${gradId})" stroke="#5C5549" stroke-width="1.3" stroke-linejoin="round"/>
                <path d="M51 47 L82 39 L100 44 L118 39 L149 47 L169 156 L150 160 L141 94 L141 216 C120 223, 80 223, 59 216 L59 94 L50 160 L31 156 Z" fill="url(#${weaveId})" />
                <path d="M51 47 L82 39 L100 44 L118 39 L149 47 L169 156 L150 160 L141 94 L141 216 C120 223, 80 223, 59 216 L59 94 L50 160 L31 156 Z" fill="url(#${sheenId})" />
                <!-- یقه دیپلمات / کلاسیک دولایه -->
                <path d="M82 39 Q100 50 118 39 L115 51 Q100 60 85 51 Z" fill="${accentHex}" stroke="#5C5549" stroke-width="1.1"/>
                <!-- نوار سجاف دکمه‌خور (Placket) و دکمه‌های صدفی -->
                <rect x="94" y="51" width="12" height="167" fill="${accentHex}" fill-opacity="0.25" stroke="#5C5549" stroke-width="0.7"/>
                <circle cx="100" cy="70" r="2.5" fill="#FAF9F6" stroke="#B8975A" stroke-width="1"/>
                <circle cx="100" cy="98" r="2.5" fill="#FAF9F6" stroke="#B8975A" stroke-width="1"/>
                <circle cx="100" cy="126" r="2.5" fill="#FAF9F6" stroke="#B8975A" stroke-width="1"/>
                <circle cx="100" cy="154" r="2.5" fill="#FAF9F6" stroke="#B8975A" stroke-width="1"/>
                <!-- جیب سینه و مچ آستین دکمه‌دار -->
                <path d="M112 82 L131 82 L131 103 L121.5 108 L112 103 Z" fill="none" stroke="#5C5549" stroke-width="1.1"/>
                <line x1="34" y1="149" x2="50" y2="152" stroke="#5C5549" stroke-width="1.2"/>
                <line x1="150" y1="152" x2="166" y2="149" stroke="#5C5549" stroke-width="1.2"/>
                <circle cx="46" cy="147" r="1.6" fill="#B8975A"/>
                <circle cx="154" cy="147" r="1.6" fill="#B8975A"/>
              </g>
              ${woodenHanger}
            </svg>`;

        case 'hoodie':
          return `
            <svg viewBox="0 0 200 265" class="w-full h-full overflow-visible">
              ${defs}
              <g filter="url(#${shadowId})">
                <!-- کلاه دولایه هودی در پشت یقه -->
                <path d="M72 44 C70 20, 130 20, 128 44 L122 65 L78 65 Z" fill="${accentHex}" stroke="#121B17" stroke-width="1.4"/>
                <path d="M79 34 Q100 26 121 34" fill="none" stroke="#FFFFFF" stroke-width="1.2" opacity="0.16"/>
                <!-- بدنه باکسی هودی ۴۵۰ گرمی -->
                <path d="M45 48 L76 42 L124 42 L155 48 L177 155 L155 160 L144 97 L145 213 L55 213 L56 97 L45 160 L23 155 Z" fill="url(#${gradId})" stroke="#121B17" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 48 L76 42 L124 42 L155 48 L177 155 L155 160 L144 97 L145 213 L55 213 L56 97 L45 160 L23 155 Z" fill="url(#${weaveId})" />
                <path d="M45 48 L76 42 L124 42 L155 48 L177 155 L155 160 L144 97 L145 213 L55 213 L56 97 L45 160 L23 155 Z" fill="url(#${sheenId})" />
                <!-- یقه گرد با دوخت کاور استیچ -->
                <path d="M76 42 Q100 58 124 42" fill="none" stroke="#121B17" stroke-width="1.6"/>
                <path d="M78 46 Q100 61 122 46" fill="none" stroke="#DFC38B" stroke-width="0.8" stroke-dasharray="2.5,2" opacity="0.5"/>
                <!-- جیب کانگورویی جلو با دوخت لبه -->
                <path d="M70 150 L130 150 L136 196 L64 196 Z" fill="${accentHex}" fill-opacity="0.52" stroke="#121B17" stroke-width="1.2" stroke-linejoin="round"/>
                <path d="M72 153 L128 153 L133 193 L67 193" fill="none" stroke="#DFC38B" stroke-width="0.8" stroke-dasharray="2.5,2" opacity="0.45"/>
                <!-- کش‌باف ضخیم پایین و سرآستین -->
                <rect x="55" y="201" width="90" height="12" rx="2.5" fill="${accentHex}" stroke="#121B17" stroke-width="1.1"/>
                <line x1="65" y1="201" x2="65" y2="213" stroke="#000000" stroke-width="1" opacity="0.35"/>
                <line x1="82" y1="201" x2="82" y2="213" stroke="#000000" stroke-width="1" opacity="0.35"/>
                <line x1="100" y1="201" x2="100" y2="213" stroke="#000000" stroke-width="1" opacity="0.35"/>
                <line x1="118" y1="201" x2="118" y2="213" stroke="#000000" stroke-width="1" opacity="0.35"/>
                <line x1="135" y1="201" x2="135" y2="213" stroke="#000000" stroke-width="1" opacity="0.35"/>
              </g>
              ${woodenHanger}
            </svg>`;

        case 'knit':
          return `
            <svg viewBox="0 0 200 265" class="w-full h-full overflow-visible">
              ${defs}
              <g filter="url(#${shadowId})">
                <!-- یقه اسکی بافتنی -->
                <rect x="82" y="26" width="36" height="20" rx="5" fill="${accentHex}" stroke="#161618" stroke-width="1.3"/>
                <line x1="88" y1="27" x2="88" y2="45" stroke="#FFFFFF" stroke-width="0.9" opacity="0.15"/>
                <line x1="96" y1="27" x2="96" y2="45" stroke="#FFFFFF" stroke-width="0.9" opacity="0.15"/>
                <line x1="104" y1="27" x2="104" y2="45" stroke="#FFFFFF" stroke-width="0.9" opacity="0.15"/>
                <line x1="112" y1="27" x2="112" y2="45" stroke="#FFFFFF" stroke-width="0.9" opacity="0.15"/>
                <!-- بدنه پلیور بافتنی -->
                <path d="M51 47 L82 42 L118 42 L149 47 L167 155 L149 159 L141 95 L140 211 L60 211 L59 95 L51 159 L33 155 Z" fill="url(#${gradId})" stroke="#161618" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M51 47 L82 42 L118 42 L149 47 L167 155 L149 159 L141 95 L140 211 L60 211 L59 95 L51 159 L33 155 Z" fill="url(#${sheenId})" />
                <!-- ستون‌های بافت عمودی -->
                <path d="M74 52 L73 198 M91 52 L91 198 M109 52 L109 198 M126 52 L127 198" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-dasharray="2,3" opacity="0.14"/>
                <path d="M82 52 L82 198 M100 52 L100 198 M118 52 L118 198" fill="none" stroke="#000000" stroke-width="1.1" stroke-dasharray="2,3" opacity="0.22"/>
                <!-- کش‌باف لبه پایین -->
                <rect x="60" y="198" width="80" height="13" rx="2.5" fill="${accentHex}" stroke="#161618" stroke-width="1.1"/>
              </g>
              ${woodenHanger}
            </svg>`;

        case 'pants':
          return `
            <svg viewBox="0 0 200 265" class="w-full h-full overflow-visible">
              ${defs}
              <g filter="url(#${shadowId})">
                <!-- دو لنگه شلوار پیلی‌دار با خط اتو و سایه بین دو پا -->
                <path d="M61 46 L139 46 L145 249 L108 249 L100 114 L92 249 L55 249 Z" fill="url(#${gradId})" stroke="#26272A" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M61 46 L139 46 L145 249 L108 249 L100 114 L92 249 L55 249 Z" fill="url(#${weaveId})" />
                <path d="M61 46 L139 46 L145 249 L108 249 L100 114 L92 249 L55 249 Z" fill="url(#${sheenId})" />
                <!-- سایه عمق در فاق و بین دو پا -->
                <path d="M92 108 L100 120 L108 108 L108 249 L92 249 Z" fill="#000000" opacity="0.22"/>
                <!-- کمربند شلوار و قزن -->
                <rect x="61" y="46" width="78" height="12" fill="${accentHex}" stroke="#26272A" stroke-width="1.1"/>
                <rect x="96" y="48" width="8" height="8" rx="1.5" fill="#DFC38B" stroke="#6B5327" stroke-width="0.8"/>
                <!-- پیلی‌های جلو شلوار -->
                <path d="M77 58 L75 88" fill="none" stroke="#26272A" stroke-width="1.3"/>
                <path d="M85 58 L83 84" fill="none" stroke="#26272A" stroke-width="1.1" opacity="0.75"/>
                <path d="M123 58 L125 88" fill="none" stroke="#26272A" stroke-width="1.3"/>
                <path d="M115 58 L117 84" fill="none" stroke="#26272A" stroke-width="1.1" opacity="0.75"/>
                <!-- خط اتوی شارپ روی هر دو لنگه -->
                <line x1="76" y1="78" x2="73" y2="247" stroke="#FFFFFF" stroke-width="1.2" opacity="0.22"/>
                <line x1="124" y1="78" x2="127" y2="247" stroke="#FFFFFF" stroke-width="1.2" opacity="0.22"/>
                <!-- دوخت دمپای شلوار -->
                <line x1="56" y1="242" x2="91" y2="242" stroke="#26272A" stroke-width="1" stroke-dasharray="2,2"/>
                <line x1="109" y1="242" x2="144" y2="242" stroke="#26272A" stroke-width="1" stroke-dasharray="2,2"/>
              </g>
              ${clampHanger}
            </svg>`;

        case 'cargo':
          return `
            <svg viewBox="0 0 200 265" class="w-full h-full overflow-visible">
              ${defs}
              <g filter="url(#${shadowId})">
                <path d="M59 46 L141 46 L147 247 L109 247 L100 116 L91 247 L53 247 Z" fill="url(#${gradId})" stroke="#1A1E17" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M59 46 L141 46 L147 247 L109 247 L100 116 L91 247 L53 247 Z" fill="url(#${weaveId})" />
                <path d="M59 46 L141 46 L147 247 L109 247 L100 116 L91 247 L53 247 Z" fill="url(#${sheenId})" />
                <!-- کمر شلوار کارگو -->
                <rect x="59" y="46" width="82" height="12" fill="${accentHex}" stroke="#1A1E17" stroke-width="1.1"/>
                <!-- جیب‌های بغل حجم‌دار (Bellows Cargo Pockets) -->
                <path d="M49 124 L67 124 L69 166 L51 166 Z" fill="${accentHex}" stroke="#1A1E17" stroke-width="1.2" stroke-linejoin="round"/>
                <line x1="50" y1="133" x2="67.5" y2="133" stroke="#DFC38B" stroke-width="0.9" opacity="0.65"/>
                <path d="M133 124 L151 124 L149 166 L131 166 Z" fill="${accentHex}" stroke="#1A1E17" stroke-width="1.2" stroke-linejoin="round"/>
                <line x1="132.5" y1="133" x2="150" y2="133" stroke="#DFC38B" stroke-width="0.9" opacity="0.65"/>
                <!-- درز زانو و بند تنظیم مچ پا -->
                <path d="M62 184 Q75 188 88 184" fill="none" stroke="#1A1E17" stroke-width="1.1"/>
                <path d="M112 184 Q125 188 138 184" fill="none" stroke="#1A1E17" stroke-width="1.1"/>
                <rect x="53" y="238" width="38" height="9" rx="2" fill="${accentHex}" stroke="#1A1E17" stroke-width="1"/>
                <rect x="109" y="238" width="38" height="9" rx="2" fill="${accentHex}" stroke="#1A1E17" stroke-width="1"/>
              </g>
              ${clampHanger}
            </svg>`;

        case 'hat':
          return `
            <svg viewBox="0 0 200 265" class="w-full h-full overflow-visible">
              ${defs}
              <g filter="url(#${shadowId})">
                <!-- بند آویز ظریف -->
                <line x1="101" y1="29" x2="101" y2="70" stroke="#DFC38B" stroke-width="1.8" stroke-dasharray="2.5,2"/>
                <!-- تاج کلاه فدورا پشمی -->
                <path d="M55 127 C57 74, 81 62, 100 67 C119 62, 143 74, 145 127 Z" fill="url(#${gradId})" stroke="#2B1C0E" stroke-width="1.5"/>
                <path d="M55 127 C57 74, 81 62, 100 67 C119 62, 143 74, 145 127 Z" fill="url(#${weaveId})" />
                <path d="M55 127 C57 74, 81 62, 100 67 C119 62, 143 74, 145 127 Z" fill="url(#${sheenId})" />
                <!-- فرورفتگی طولی کلاسیک روی تاج فدورا -->
                <path d="M74 72 Q100 86 126 72" fill="none" stroke="#1E1309" stroke-width="2.6" stroke-linecap="round"/>
                <path d="M76 74 Q100 87 124 74" fill="none" stroke="#FFFFFF" stroke-width="0.9" stroke-linecap="round" opacity="0.22"/>
                <!-- نوار روبان چرمی و سگک برنجی -->
                <path d="M55 114 Q100 124 145 114 L146 126 Q100 136 54 126 Z" fill="#181614" stroke="#0A0908" stroke-width="1.1"/>
                <rect x="114" y="114" width="12" height="13" rx="2.5" fill="none" stroke="#DFC38B" stroke-width="2.2"/>
                <line x1="114" y1="120.5" x2="120" y2="120.5" stroke="#DFC38B" stroke-width="2"/>
                <!-- لبه پهن و خوش‌فرم فدورا -->
                <path d="M18 129 C42 147, 158 147, 182 129 C168 117, 149 119, 145 125 Q100 136 55 125 C51 119, 32 117, 18 129 Z" fill="url(#${gradId})" stroke="#2B1C0E" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M24 130 C46 144, 154 144, 176 130" fill="none" stroke="#FFFFFF" stroke-width="1.1" opacity="0.2"/>
                <ellipse cx="100" cy="138" rx="55" ry="5.5" fill="#000000" opacity="0.26"/>
              </g>
              ${sHook}
            </svg>`;

        case 'cap':
          return `
            <svg viewBox="0 0 200 265" class="w-full h-full overflow-visible">
              ${defs}
              <g filter="url(#${shadowId})">
                <line x1="101" y1="29" x2="101" y2="74" stroke="#DFC38B" stroke-width="1.8"/>
                <!-- کاسه شش‌پنل کلاه بیسبالی جیر -->
                <path d="M50 129 C50 82, 75 70, 100 70 C125 70, 150 82, 150 129 Z" fill="url(#${gradId})" stroke="#1E140C" stroke-width="1.5"/>
                <path d="M50 129 C50 82, 75 70, 100 70 C125 70, 150 82, 150 129 Z" fill="url(#${weaveId})" />
                <path d="M50 129 C50 82, 75 70, 100 70 C125 70, 150 82, 150 129 Z" fill="url(#${sheenId})" />
                <!-- درز پنل‌ها و دکمه بالای کلاه -->
                <path d="M100 70 C84 85, 80 106, 80 129" fill="none" stroke="#1E140C" stroke-width="1.1" opacity="0.65"/>
                <path d="M100 70 C116 85, 120 106, 120 129" fill="none" stroke="#1E140C" stroke-width="1.1" opacity="0.65"/>
                <circle cx="100" cy="69" r="3.8" fill="#DFC38B" stroke="#6B5327" stroke-width="0.9"/>
                <!-- نقاب منحنی با خطوط دوخت موازی -->
                <path d="M48 127 C72 117, 128 117, 152 127 C164 140, 144 152, 100 152 C56 152, 36 140, 48 127 Z" fill="${accentHex}" stroke="#1E140C" stroke-width="1.4"/>
                <path d="M54 130 C76 122, 124 122, 146 130" fill="none" stroke="#DFC38B" stroke-width="0.9" stroke-dasharray="2.5,2" opacity="0.55"/>
                <path d="M56 134 C78 126, 122 126, 144 134" fill="none" stroke="#DFC38B" stroke-width="0.9" stroke-dasharray="2.5,2" opacity="0.55"/>
              </g>
              ${sHook}
            </svg>`;

        case 'bag':
          return `
            <svg viewBox="0 0 200 265" class="w-full h-full overflow-visible">
              ${defs}
              <g filter="url(#${shadowId})">
                <!-- بند چرمی دوشی با درز کناری -->
                <path d="M101 27 L64 114" fill="none" stroke="${accentHex}" stroke-width="4.5" stroke-linecap="round"/>
                <path d="M101 27 L136 114" fill="none" stroke="${accentHex}" stroke-width="4.5" stroke-linecap="round"/>
                <!-- بدنه کیف دوشی چرم طبیعی -->
                <rect x="46" y="108" width="108" height="90" rx="15" fill="url(#${gradId})" stroke="#0D0D10" stroke-width="1.6"/>
                <rect x="46" y="108" width="108" height="90" rx="15" fill="url(#${weaveId})" />
                <rect x="46" y="108" width="108" height="90" rx="15" fill="url(#${sheenId})" />
                <!-- دوخت حاشیه‌ای لوکس دور کیف -->
                <rect x="51" y="113" width="98" height="80" rx="12" fill="none" stroke="#DFC38B" stroke-width="0.9" stroke-dasharray="3,2.5" opacity="0.55"/>
                <!-- درب پاکتی کیف -->
                <path d="M46 121 C46 112, 53 108, 61 108 L139 108 C147 108, 154 112, 154 121 L154 148 Q100 162 46 148 Z" fill="#141417" stroke="#0D0D10" stroke-width="1.4"/>
                <path d="M51 122 C51 116, 56 113, 62 113 L138 113 C144 113, 149 116, 149 122 L149 144 Q100 156 51 144 Z" fill="none" stroke="#DFC38B" stroke-width="0.85" stroke-dasharray="2.5,2" opacity="0.5"/>
                <!-- یراق و قفل طلایی آتلیه نوآر -->
                <rect x="91" y="143" width="18" height="20" rx="4.5" fill="url(#${gradId})" stroke="#DFC38B" stroke-width="1.6"/>
                <circle cx="100" cy="153" r="2.6" fill="#DFC38B"/>
                <!-- حلقه‌های برنجی اتصال بند -->
                <circle cx="63" cy="113" r="4.8" fill="none" stroke="#DFC38B" stroke-width="2.2"/>
                <circle cx="137" cy="113" r="4.8" fill="none" stroke="#DFC38B" stroke-width="2.2"/>
              </g>
              ${sHook}
            </svg>`;

        case 'scarf':
        default:
          return `
            <svg viewBox="0 0 200 265" class="w-full h-full overflow-visible">
              ${defs}
              <g filter="url(#${shadowId})">
                <!-- لایه پشتی شال کشمیر -->
                <path d="M98 47 L128 47 L128 198 L98 198 Z" fill="${accentHex}" stroke="#2B2218" stroke-width="1.3"/>
                <path d="M98 47 L128 47 L128 198 L98 198 Z" fill="url(#${weaveId})" />
                <!-- لایه جلویی شال با چین‌های ریزش -->
                <path d="M72 47 L103 47 L103 214 L72 214 Z" fill="url(#${gradId})" stroke="#2B2218" stroke-width="1.3"/>
                <path d="M72 47 L103 47 L103 214 L72 214 Z" fill="url(#${weaveId})" />
                <path d="M72 47 L103 47 L103 214 L72 214 Z" fill="url(#${sheenId})" />
                <line x1="87.5" y1="52" x2="87.5" y2="212" stroke="#000000" stroke-width="1.4" opacity="0.18"/>
                <!-- ریشه‌های دست‌تاب پایین دو سر شال -->
                <g stroke="#DFC38B" stroke-width="1.5" stroke-linecap="round">
                  <line x1="76" y1="214" x2="75" y2="230"/>
                  <line x1="82" y1="214" x2="82" y2="230"/>
                  <line x1="88" y1="214" x2="88" y2="230"/>
                  <line x1="94" y1="214" x2="94" y2="230"/>
                  <line x1="100" y1="214" x2="101" y2="230"/>
                  <line x1="103" y1="198" x2="103" y2="214"/>
                  <line x1="109" y1="198" x2="109" y2="214"/>
                  <line x1="115" y1="198" x2="115" y2="214"/>
                  <line x1="121" y1="198" x2="121" y2="214"/>
                </g>
              </g>
              ${woodenHanger}
            </svg>`;
      }
    }

    // =========================================================================
    // ۴. وضعیت اپلیکیشن (State Management)
    // =========================================================================
    const API_BASE_URL = (window.NOIR_API_BASE_URL || 'http://localhost:5080/api').replace(/\/$/, '');
    let accountMode = 'register';
    const state = {
      currentRoute: 'home',
      currentProductId: PRODUCTS[0].id,
      shopCategory: 'all',
      shopSearchFilter: '',
      shopMaxPrice: 5000000,
      shopSizeFilter: 'all',
      shopSortBy: 'featured',
      selectedColors: {},
      cart: JSON.parse(localStorage.getItem('noir_cart') || '[]'),
      wishlist: JSON.parse(localStorage.getItem('noir_wishlist') || '["blazer-noir", "fedora-wool"]'),
      discountCode: null,
      user: JSON.parse(localStorage.getItem('noir_user') || 'null'),
      orders: JSON.parse(localStorage.getItem('noir_orders') || '[]'),
      theme: localStorage.getItem('noir_theme') || 'light'
    };

    PRODUCTS.forEach(p => { state.selectedColors[p.id] = 0; });

    async function apiRequest(path, options = {}) {
      const headers = { ...(options.headers || {}) };
      if (options.body && !headers['Content-Type']) {
        headers['Content-Type'] = 'application/json';
      }
      if (state.user && state.user.token) {
        headers.Authorization = `Bearer ${state.user.token}`;
      }
      const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
      const body = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(body && body.message ? body.message : 'ارتباط با سرور با خطا روبه‌رو شد.');
      }
      return body;
    }

    function saveState() {
      localStorage.setItem('noir_cart', JSON.stringify(state.cart));
      localStorage.setItem('noir_wishlist', JSON.stringify(state.wishlist));
      localStorage.setItem('noir_user', JSON.stringify(state.user));
      localStorage.setItem('noir_orders', JSON.stringify(state.orders));
      updateHeaderBadges();
    }

    function formatToman(num) {
      return num.toLocaleString('fa-IR') + ' تومان';
    }

    function showToast(message, type = 'success') {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      const bgClass = type === 'error'
        ? 'bg-red-600 text-white'
        : 'bg-charcoal dark:bg-brass text-ivory dark:text-charcoal border border-brass/30';
      
      toast.className = `${bgClass} pointer-events-auto px-4 py-3 rounded-2xl shadow-xl text-sm font-semibold flex items-center gap-2.5 transform translate-y-4 opacity-0 transition-all duration-300`;
      toast.innerHTML = `<span class="w-2 h-2 rounded-full ${type === 'error' ? 'bg-white' : 'bg-brass dark:bg-charcoal'}"></span><span>${message}</span>`;
      container.appendChild(toast);

      requestAnimationFrame(() => toast.classList.remove('translate-y-4', 'opacity-0'));
      setTimeout(() => {
        toast.classList.add('translate-y-4', 'opacity-0');
        setTimeout(() => toast.remove(), 300);
      }, 3000);
    }

    // =========================================================================
    // ۵. رگال معماری لوکس به عنوان منوی تعاملی دسته‌بندی‌ها (بدون اسکرول افقی!)
    // =========================================================================
    function buildCategoryMenuRackHTML() {
      return `
        <section id="boutique-rack-menu" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
          <!-- عنوان بالای رگال -->
          <div class="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
            <span class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brass/15 text-brass text-xs font-bold tracking-wider">
              <span>INTERACTIVE WARDROBE MENU</span>
              <span>•</span>
              <span>منوی رگال بوتیک</span>
            </span>
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              استایل خود را از روی <span class="text-brass">رگال</span> انتخاب کنید
            </h1>
            <p class="text-xs sm:text-sm opacity-75">
              نشانگر موس را روی هر آیتم آویزان ببرید و با کلیک روی آن، مستقیماً وارد کلکسیون همان دسته‌بندی شوید
            </p>
          </div>

          <!-- ==================== قاب معماری رگال بدون اسکرول افقی ==================== -->
          <div class="relative rounded-[2.25rem] bg-gradient-to-b from-black/[0.03] via-brass/[0.05] to-black/[0.07] dark:from-white/[0.02] dark:via-brass/[0.06] dark:to-black/50 border border-brass/30 pt-10 pb-6 px-3 sm:px-8 lg:px-12 shadow-2xl overflow-hidden">
            
            <!-- نورپردازی سقفی گالری -->
            <div class="absolute top-0 inset-x-12 h-24 bg-gradient-to-b from-brass/15 to-transparent blur-2xl pointer-events-none"></div>

            <!-- پایه‌های عمودی طلایی-برنزی در دو طرف قاب -->
            <div class="hidden lg:block absolute top-10 bottom-6 right-7 w-3.5 rounded-full architectural-rack-pillar pointer-events-none"></div>
            <div class="hidden lg:block absolute top-10 bottom-6 left-7 w-3.5 rounded-full architectural-rack-pillar pointer-events-none"></div>

            <!-- میله افقی اصلی رگال -->
            <div class="relative mx-0 lg:mx-5">
              <div class="h-4 w-full rounded-full architectural-rack-bar relative z-20 flex items-center justify-between px-4">
                <span class="w-2 h-2 rounded-full bg-white/60"></span>
                <span class="text-[9px] font-serif tracking-[0.35em] text-charcoal/80 font-bold hidden sm:inline">ATELIER NOIR • COLLECTION RACK</span>
                <span class="w-2 h-2 rounded-full bg-white/60"></span>
              </div>

              <!-- گرید واکنش‌گرا بدون اسکرول افقی: ۶ دسته‌بندی در یک ردیف در دسکتاپ، ۳ تایی در تبلت و ۲ تایی در موبایل -->
              <div id="rack-category-stage" class="rack-stage grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-10 gap-x-2 sm:gap-x-4 pt-0 -mt-2.5 pb-6 px-1 sm:px-4">
                ${RACK_CATEGORIES.map((cat, index) => {
                  const count = PRODUCTS.filter(p => p.category === cat.id).length;
                  return `
                    <button type="button"
                            data-rack-index="${index}"
                            onmouseenter="setRackHoveredItem(${index})"
                            onmouseleave="clearRackHoveredItem()"
                            onfocus="setRackHoveredItem(${index})"
                            onblur="clearRackHoveredItem()"
                            onclick="openCategoryProducts('${cat.id}')"
                            aria-label="مشاهده محصولات ${cat.title}"
                            class="rack-menu-hanger relative flex flex-col items-center text-center group focus:outline-none cursor-pointer">
                      
                      <!-- انعکاس نوری روی میله فلزی زیر قلاب -->
                      <div class="rack-bar-glint absolute pointer-events-none z-30"></div>

                      <!-- پرتو اسپات‌لایت از بالا و هاله نوری نرم -->
                      <div class="hanger-spotlight absolute pointer-events-none z-0"></div>
                      <div class="hanger-aura absolute -inset-x-3 top-6 bottom-12 rounded-3xl pointer-events-none z-0"></div>

                      <!-- گرافیک SVG آویز روی میله با نقطه اتصال پاندولی -->
                      <div class="rack-garment-pivot relative z-10 w-32 sm:w-36 lg:w-full max-w-[165px] h-44 sm:h-52">
                        ${renderGarmentSVG(cat.visualType, cat.primaryHex, cat.accentHex, 'menu-' + cat.id)}
                      </div>

                      <!-- برچسب شناور شیشه‌ای (Glassmorphism) دسته‌بندی -->
                      <div class="hanger-category-pill relative z-20 -mt-1 w-full max-w-[172px] px-3.5 py-2.5 rounded-2xl bg-ivory/80 dark:bg-slateDark/80 border border-black/10 dark:border-white/15 shadow-md">
                        <div class="flex items-center justify-center gap-1.5">
                          <span class="text-xs sm:text-sm font-extrabold">${cat.title}</span>
                          <span class="text-[10px] px-2 py-0.5 rounded-full bg-brass/20 text-brass-light font-bold border border-brass/30">${count} آیتم</span>
                        </div>
                        <p class="hanger-subtitle-text text-[10px] opacity-70 mt-1 line-clamp-1 hidden sm:block transition-colors">${cat.subtitle}</p>
                        <div class="hanger-action-row mt-2 pt-1.5 border-t border-white/15 flex items-center justify-center gap-1 text-[11px] font-extrabold text-brass-light">
                          <span>مشاهده کلکسیون</span>
                          <span aria-hidden="true">←</span>
                        </div>
                      </div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- پایه مرمر و چوب تیره کف رگال -->
            <div class="rack-marble-plinth h-5 w-full rounded-2xl border border-brass/25 mt-2 flex items-center justify-center">
              <div class="w-24 h-1 rounded-full bg-brass/50"></div>
            </div>
          </div>
        </section>
      `;
    }

    // هدایت مستقیم کاربر با کلیک روی هر دسته‌بندی رگال به صفحه محصولات آن دسته
    function openCategoryProducts(categoryId) {
      state.shopCategory = categoryId;
      state.shopSearchFilter = '';
      state.shopSizeFilter = 'all';
      navigateTo('shop');
    }

    // اعمال افکت تمرکز، کم‌نور شدن سایر لباس‌ها و باز شدن ملایم لباس‌های مجاور روی رگال
    function setRackHoveredItem(activeIndex) {
      const stage = document.getElementById('rack-category-stage');
      if (!stage) return;
      stage.classList.add('has-hover');

      const hangers = stage.querySelectorAll('.rack-menu-hanger');
      hangers.forEach((el, idx) => {
        el.classList.remove('is-hovered', 'is-prev', 'is-next', 'is-far');
        if (idx === activeIndex) {
          el.classList.add('is-hovered');
        } else if (idx === activeIndex - 1) {
          el.classList.add('is-prev');
        } else if (idx === activeIndex + 1) {
          el.classList.add('is-next');
        } else {
          el.classList.add('is-far');
        }
      });
    }

    function clearRackHoveredItem() {
      const stage = document.getElementById('rack-category-stage');
      if (!stage) return;
      stage.classList.remove('has-hover');
      stage.querySelectorAll('.rack-menu-hanger').forEach(el => {
        el.classList.remove('is-hovered', 'is-prev', 'is-next', 'is-far');
      });
    }

    // نوار رگال مینیاتوری بالای صفحه محصولات برای جابه‌جایی سریع بین دسته‌ها
    function buildMiniCategorySwitcherHTML() {
      const allTab = { id: 'all', title: 'همه دسته‌ها', count: PRODUCTS.length };
      return `
        <div class="mb-8 p-3 rounded-2xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/10 dark:border-white/10">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2">
              <button onclick="state.shopCategory='all'; renderCurrentPage();"
                      class="px-4 py-2 rounded-xl text-xs font-bold transition ${state.shopCategory === 'all' ? 'bg-charcoal dark:bg-brass text-ivory dark:text-charcoal shadow' : 'hover:bg-brass/15'}">
                ${allTab.title} (${allTab.count})
              </button>
              ${RACK_CATEGORIES.map(cat => {
                const cnt = PRODUCTS.filter(p => p.category === cat.id).length;
                const active = state.shopCategory === cat.id;
                return `
                  <button onclick="state.shopCategory='${cat.id}'; renderCurrentPage();"
                          class="px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${active ? 'bg-charcoal dark:bg-brass text-ivory dark:text-charcoal shadow' : 'hover:bg-brass/15'}">
                    <span>${cat.title}</span>
                    <span class="opacity-70">(${cnt})</span>
                  </button>
                `;
              }).join('')}
            </div>

            <button onclick="navigateTo('home')" class="px-3.5 py-2 rounded-xl border border-brass/40 text-brass text-xs font-bold hover:bg-brass/10 transition">
              بازگشت به نمای رگال ↑
            </button>
          </div>
        </div>
      `;
    }

    // =========================================================================
    // ۶. صفحات اپلیکیشن (Router & Views)
    // =========================================================================
    function navigateTo(route, param = null) {
      state.currentRoute = route;
      if (route === 'product' && param) {
        state.currentProductId = param;
      }
      window.location.hash = param ? `${route}/${param}` : route;
      renderCurrentPage();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderCurrentPage() {
      const view = document.getElementById('app-view');
      updateActiveNavLinks();

      switch (state.currentRoute) {
        case 'shop':
          view.innerHTML = renderShopPage();
          break;
        case 'product':
          view.innerHTML = renderProductDetailPage(state.currentProductId);
          break;
        case 'checkout':
          view.innerHTML = renderCheckoutPage();
          break;
        case 'wishlist':
          view.innerHTML = renderWishlistPage();
          break;
        case 'about':
          view.innerHTML = renderAboutContactPage();
          break;
        case 'home':
        default:
          view.innerHTML = renderHomePage();
          break;
      }
    }

    function updateActiveNavLinks() {
      document.querySelectorAll('.nav-link').forEach(link => {
        const navKey = link.getAttribute('data-nav');
        if (navKey === state.currentRoute) {
          link.classList.add('border-brass', 'text-brass', 'font-bold');
          link.classList.remove('border-transparent');
        } else {
          link.classList.remove('border-brass', 'text-brass', 'font-bold');
          link.classList.add('border-transparent');
        }
      });
    }

    // -------------------- صفحه ۱: صفحه اصلی (شامل رگال منوی اصلی) --------------------
    function renderHomePage() {
      const featuredProducts = PRODUCTS.filter(p => p.badge).slice(0, 4);

      return `
        <div class="page-enter">
          <!-- ۱. رگال تعاملی منوی اصلی دسته‌بندی‌ها در کانون توجه صفحه -->
          ${buildCategoryMenuRackHTML()}

          <!-- ۲. بخش معرفی ادیتوریال و داستان کالکشن -->
          <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div class="rounded-[2.25rem] bg-charcoal text-ivory p-8 sm:p-12 lg:p-16 relative overflow-hidden border border-brass/30 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div class="lg:col-span-7 space-y-5 relative z-10">
                <span class="text-xs font-serif tracking-[0.25em] text-brass uppercase">AUTUMN / WINTER CAPSULE</span>
                <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                  مینیمالیسم در برش، <span class="text-brass">اصالت</span> در پارچه
                </h2>
                <p class="text-sm sm:text-base text-ivory/75 leading-relaxed max-w-xl">
                  از کت‌های پشمی ساختاریافته و شلوارهای پیلی‌دار گرفته تا کلاه‌های فدورا دست‌ساز و کیف‌های چرم طبیعی؛ هر قطعه برای ساختن یک کمد لباس ماندگار طراحی شده است.
                </p>
                <div class="flex flex-wrap items-center gap-4 pt-2">
                  <button onclick="openCategoryProducts('all')" class="px-7 py-3.5 rounded-2xl bg-brass text-charcoal font-extrabold text-sm hover:bg-brass-light transition shadow-lg">
                    مشاهده کلکسیون کامل
                  </button>
                  <button onclick="navigateTo('about')" class="px-7 py-3.5 rounded-2xl border border-white/20 text-sm font-bold hover:border-brass hover:text-brass transition">
                    درباره آتلیه نوآر
                  </button>
                </div>
              </div>

              <div class="lg:col-span-5 grid grid-cols-3 gap-4 text-center relative z-10">
                <div class="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <p class="text-2xl sm:text-3xl font-extrabold text-brass">۶</p>
                  <p class="text-xs text-ivory/70 mt-1">لاین تخصصی پوشاک</p>
                </div>
                <div class="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <p class="text-2xl sm:text-3xl font-extrabold text-brass">۱۰۰٪</p>
                  <p class="text-xs text-ivory/70 mt-1">الیاف طبیعی منتخب</p>
                </div>
                <div class="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <p class="text-2xl sm:text-3xl font-extrabold text-brass">۷ روز</p>
                  <p class="text-xs text-ivory/70 mt-1">ضمانت بازگشت</p>
                </div>
              </div>
            </div>
          </section>

          <!-- ۳. محصولات برگزیده و پرفروش فصل -->
          <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span class="text-xs font-bold text-brass tracking-wider uppercase">CURATED HIGHLIGHTS</span>
                <h2 class="text-2xl sm:text-3xl font-extrabold mt-1">منتخب استایلیست‌های آتلیه</h2>
              </div>
              <button onclick="openCategoryProducts('all')" class="text-sm font-bold text-brass hover:underline">
                مشاهده همه محصولات ←
              </button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              ${featuredProducts.map(p => buildProductCardHTML(p)).join('')}
            </div>
          </section>
        </div>
      `;
    }

    // کارت محصول مدرن در گرید فروشگاه
    function buildProductCardHTML(product) {
      const colorIdx = state.selectedColors[product.id] || 0;
      const activeColor = product.colors[colorIdx] || product.colors[0];
      const isWishlisted = state.wishlist.includes(product.id);

      return `
        <div class="group rounded-3xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/10 dark:border-white/10 p-4 flex flex-col justify-between hover:border-brass/60 hover:shadow-xl transition-all duration-300">
          <div class="relative">
            ${product.badge ? `<span class="absolute top-2 right-2 z-10 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-charcoal dark:bg-brass text-ivory dark:text-charcoal">${product.badge}</span>` : ''}
            <button onclick="toggleWishlist('${product.id}')" title="علاقه‌مندی" class="absolute top-2 left-2 z-10 w-8 h-8 rounded-full bg-ivory/90 dark:bg-slateDark/90 flex items-center justify-center shadow hover:scale-110 transition">
              <svg class="w-4 h-4 ${isWishlisted ? 'text-red-500 fill-red-500' : ''}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
            </button>
            <div onclick="openProductDetail('${product.id}')" class="h-60 flex items-center justify-center py-2 cursor-pointer group-hover:scale-105 transition-transform duration-300">
              ${renderGarmentSVG(product.visualType, activeColor.hex, activeColor.accent, 'card-' + product.id)}
            </div>
          </div>

          <div class="pt-3 border-t border-black/10 dark:border-white/10 space-y-2.5">
            <div class="flex items-center justify-between">
              <button onclick="openCategoryProducts('${product.category}')" class="text-[11px] text-brass font-bold hover:underline">${product.categoryLabel}</button>
              <div class="flex items-center gap-1.5">
                ${product.colors.map((c, idx) => `
                  <button onclick="state.selectedColors['${product.id}']=${idx}; renderCurrentPage();" title="${c.name}" style="background-color:${c.hex}" class="w-3.5 h-3.5 rounded-full border ${idx === colorIdx ? 'ring-2 ring-brass scale-110' : 'border-black/20'} transition"></button>
                `).join('')}
              </div>
            </div>
            <h3 onclick="openProductDetail('${product.id}')" class="font-bold text-sm cursor-pointer hover:text-brass transition line-clamp-1">${product.name}</h3>
            <div class="flex items-center justify-between pt-1">
              <div>
                <span class="font-extrabold text-sm text-brass">${formatToman(product.price)}</span>
                ${product.oldPrice ? `<span class="block text-[10px] line-through opacity-50">${product.oldPrice.toLocaleString('fa-IR')}</span>` : ''}
              </div>
              <button onclick="quickAddToCart('${product.id}')" class="px-3.5 py-2 rounded-xl bg-charcoal dark:bg-brass text-ivory dark:text-charcoal text-xs font-bold hover:opacity-90 transition">
                + سبد خرید
              </button>
            </div>
          </div>
        </div>
      `;
    }

    // -------------------- صفحه ۲: صفحه محصولات و فیلتر دسته‌بندی (Shop) --------------------
    function renderShopPage() {
      const currentCatObj = RACK_CATEGORIES.find(c => c.id === state.shopCategory);
      const pageTitle = currentCatObj ? `کلکسیون ${currentCatObj.title}` : 'تمام محصولات آتلیه نوآر';
      const pageSubtitle = currentCatObj ? currentCatObj.subtitle : 'مشاهده و فیلتر تمامی پوشاک، شلوار، کلاه و اکسسوری‌های موجود';

      let filteredItems = PRODUCTS.filter(p => {
        const matchCat = state.shopCategory === 'all' || p.category === state.shopCategory;
        const matchPrice = p.price <= state.shopMaxPrice;
        const matchSize = state.shopSizeFilter === 'all' || p.sizes.includes(state.shopSizeFilter);
        const matchSearch = !state.shopSearchFilter || p.name.includes(state.shopSearchFilter) || p.categoryLabel.includes(state.shopSearchFilter);
        return matchCat && matchPrice && matchSize && matchSearch;
      });

      if (state.shopSortBy === 'price-asc') {
        filteredItems = [...filteredItems].sort((a, b) => a.price - b.price);
      } else if (state.shopSortBy === 'price-desc') {
        filteredItems = [...filteredItems].sort((a, b) => b.price - a.price);
      }

      return `
        <div class="page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <!-- هدر دسته‌بندی انتخاب‌شده -->
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-black/10 dark:border-white/10 mb-6">
            <div>
              <nav class="text-xs opacity-60 mb-2">
                <button onclick="navigateTo('home')" class="hover:text-brass">رگال اصلی</button> / <span>${pageTitle}</span>
              </nav>
              <h1 class="text-3xl sm:text-4xl font-extrabold">${pageTitle}</h1>
              <p class="text-xs sm:text-sm opacity-70 mt-1">${pageSubtitle}</p>
            </div>
            <span class="text-xs font-bold px-3.5 py-1.5 rounded-full bg-brass/15 text-brass self-start md:self-auto">
              ${filteredItems.length} محصول موجود
            </span>
          </div>

          <!-- نوار سوییچر سریع دسته‌بندی‌ها -->
          ${buildMiniCategorySwitcherHTML()}

          <!-- نوار فیلترهای جستجو، سایز، سقف قیمت و مرتب‌سازی -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 p-4 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/10 dark:border-white/10">
            <div>
              <label class="block text-xs font-bold mb-1.5 opacity-75">جستجو در این بخش</label>
              <input type="text" value="${state.shopSearchFilter}" oninput="state.shopSearchFilter=this.value; renderCurrentPage();"
                     placeholder="نام مدل را بنویسید..."
                     class="w-full px-3.5 py-2 rounded-xl bg-ivory dark:bg-slateDark border border-black/15 dark:border-white/15 text-sm focus:outline-none focus:border-brass">
            </div>

            <div>
              <label class="block text-xs font-bold mb-1.5 opacity-75">سایز</label>
              <div class="flex items-center gap-1.5">
                ${['all', 'S', 'M', 'L', 'XL'].map(sz => `
                  <button onclick="state.shopSizeFilter='${sz}'; renderCurrentPage();"
                          class="flex-1 py-2 rounded-xl text-xs font-bold border transition ${state.shopSizeFilter === sz ? 'bg-brass text-charcoal border-brass' : 'border-black/15 dark:border-white/15 hover:border-brass'}">
                    ${sz === 'all' ? 'همه' : sz}
                  </button>
                `).join('')}
              </div>
            </div>

            <div>
              <label class="block text-xs font-bold mb-1.5 opacity-75">سقف قیمت: <span class="text-brass">${formatToman(state.shopMaxPrice)}</span></label>
              <input type="range" min="800000" max="5000000" step="200000" value="${state.shopMaxPrice}"
                     oninput="state.shopMaxPrice=Number(this.value); renderCurrentPage();"
                     class="w-full accent-[#B8975A] mt-2 cursor-pointer">
            </div>

            <div>
              <label class="block text-xs font-bold mb-1.5 opacity-75">مرتب‌سازی</label>
              <select onchange="state.shopSortBy=this.value; renderCurrentPage();" class="w-full px-3.5 py-2 rounded-xl bg-ivory dark:bg-slateDark border border-black/15 dark:border-white/15 text-sm focus:outline-none focus:border-brass">
                <option value="featured" ${state.shopSortBy === 'featured' ? 'selected' : ''}>پیشنهاد آتلیه</option>
                <option value="price-asc" ${state.shopSortBy === 'price-asc' ? 'selected' : ''}>ارزان‌ترین به گران‌ترین</option>
                <option value="price-desc" ${state.shopSortBy === 'price-desc' ? 'selected' : ''}>گران‌ترین به ارزان‌ترین</option>
              </select>
            </div>
          </div>

          <!-- گرید محصولات -->
          ${filteredItems.length === 0 ? `
            <div class="py-20 text-center space-y-4 rounded-3xl border border-dashed border-black/15 dark:border-white/15">
              <p class="text-lg font-bold opacity-75">محصولی با این مشخصات یافت نشد.</p>
              <button onclick="state.shopCategory='all'; state.shopSearchFilter=''; state.shopSizeFilter='all'; state.shopMaxPrice=5000000; renderCurrentPage();"
                      class="px-6 py-2.5 rounded-xl bg-brass text-charcoal font-bold text-sm">
                نمایش همه محصولات
              </button>
            </div>
          ` : `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              ${filteredItems.map(p => buildProductCardHTML(p)).join('')}
            </div>
          `}
        </div>
      `;
    }

    // -------------------- صفحه ۳: جزئیات محصول --------------------
    let detailSelectedSize = 'M';
    let detailQuantity = 1;

    function renderProductDetailPage(productId) {
      const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];
      const colorIdx = state.selectedColors[product.id] || 0;
      const activeColor = product.colors[colorIdx] || product.colors[0];
      if (!product.sizes.includes(detailSelectedSize)) {
        detailSelectedSize = product.sizes[0];
      }
      const isWishlisted = state.wishlist.includes(product.id);
      const relatedProducts = PRODUCTS.filter(p => p.id !== product.id).slice(0, 4);

      return `
        <div class="page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div class="flex items-center justify-between mb-8">
            <button onclick="openCategoryProducts('${product.category}')" class="inline-flex items-center gap-2 text-sm font-bold text-brass hover:underline">
              <span>→</span> بازگشت به دسته ${product.categoryLabel}
            </button>
            <span class="text-xs opacity-60 font-serif">${product.enName}</span>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div class="lg:col-span-6 rounded-3xl bg-gradient-to-b from-black/[0.03] to-brass/[0.08] dark:from-white/[0.03] dark:to-brass/[0.08] border border-black/10 dark:border-white/10 p-8 sm:p-12 flex flex-col items-center">
              <div class="w-4/5 h-3.5 rounded-full architectural-rack-bar mb-0"></div>
              <div class="w-64 sm:w-80 h-80 sm:h-96 -mt-1.5 transition-all duration-500">
                ${renderGarmentSVG(product.visualType, activeColor.hex, activeColor.accent, 'detail')}
              </div>
              <div class="mt-4 px-4 py-1.5 rounded-full bg-ivory/80 dark:bg-slateDark/80 backdrop-blur-xs border border-black/10 dark:border-white/10 text-xs font-semibold">
                رنگ انتخابی: <span class="text-brass font-bold">${activeColor.name}</span>
              </div>
            </div>

            <div class="lg:col-span-6 space-y-6">
              <div>
                <div class="flex items-center gap-2.5 mb-2">
                  <span class="px-3 py-1 rounded-full bg-brass/15 text-brass text-xs font-bold">${product.categoryLabel}</span>
                  ${product.badge ? `<span class="px-3 py-1 rounded-full bg-charcoal dark:bg-white/15 text-ivory text-xs font-bold">${product.badge}</span>` : ''}
                </div>
                <h1 class="text-3xl sm:text-4xl font-extrabold leading-tight">${product.name}</h1>
              </div>

              <div class="flex items-center gap-4 pb-6 border-b border-black/10 dark:border-white/10">
                <span class="text-2xl sm:text-3xl font-extrabold text-brass">${formatToman(product.price)}</span>
                ${product.oldPrice ? `<span class="text-base line-through opacity-50">${formatToman(product.oldPrice)}</span>` : ''}
              </div>

              <p class="text-sm sm:text-base opacity-80 leading-relaxed">${product.description}</p>

              <div>
                <label class="block text-sm font-bold mb-3">انتخاب رنگ: <span class="text-brass">${activeColor.name}</span></label>
                <div class="flex flex-wrap items-center gap-3">
                  ${product.colors.map((c, idx) => `
                    <button onclick="state.selectedColors['${product.id}']=${idx}; renderCurrentPage();"
                            class="flex items-center gap-2.5 px-4 py-2 rounded-2xl border text-xs font-bold transition ${idx === colorIdx ? 'border-brass bg-brass/10 ring-1 ring-brass' : 'border-black/15 dark:border-white/15 hover:border-brass'}">
                      <span class="w-4 h-4 rounded-full border border-black/20" style="background-color:${c.hex}"></span>
                      <span>${c.name}</span>
                    </button>
                  `).join('')}
                </div>
              </div>

              <div>
                <div class="flex items-center justify-between mb-3">
                  <label class="text-sm font-bold">انتخاب سایز:</label>
                  <button onclick="openSizeGuide()" class="text-xs font-bold text-brass hover:underline">📏 راهنمای سایز</button>
                </div>
                <div class="flex flex-wrap gap-3">
                  ${product.sizes.map(sz => `
                    <button onclick="detailSelectedSize='${sz}'; renderCurrentPage();"
                            class="min-w-[64px] px-4 py-3 rounded-2xl border text-sm font-extrabold transition ${detailSelectedSize === sz ? 'bg-charcoal dark:bg-brass text-ivory dark:text-charcoal border-transparent shadow-md' : 'border-black/15 dark:border-white/15 hover:border-brass'}">
                      ${sz}
                    </button>
                  `).join('')}
                </div>
              </div>

              <div class="flex flex-wrap items-center gap-4 pt-2">
                <div class="flex items-center border border-black/15 dark:border-white/15 rounded-2xl overflow-hidden">
                  <button onclick="detailQuantity = Math.max(1, detailQuantity - 1); renderCurrentPage();" class="px-4 py-3.5 hover:bg-black/5 dark:hover:bg-white/10 font-bold">-</button>
                  <span class="px-4 font-extrabold text-sm">${detailQuantity}</span>
                  <button onclick="detailQuantity += 1; renderCurrentPage();" class="px-4 py-3.5 hover:bg-black/5 dark:hover:bg-white/10 font-bold">+</button>
                </div>

                <button onclick="addToCart('${product.id}', detailSelectedSize, ${colorIdx}, detailQuantity); detailQuantity=1;"
                        class="flex-1 min-w-[200px] py-4 px-6 rounded-2xl bg-charcoal dark:bg-brass text-ivory dark:text-charcoal font-extrabold text-sm hover:opacity-90 transition shadow-lg">
                  افزودن به سبد خرید
                </button>

                <button onclick="toggleWishlist('${product.id}')" title="علاقه‌مندی"
                        class="p-4 rounded-2xl border border-black/15 dark:border-white/15 hover:border-brass transition">
                  <svg class="w-5 h-5 ${isWishlisted ? 'text-red-500 fill-red-500' : ''}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                  </svg>
                </button>
              </div>

              <div class="rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/10 dark:border-white/10 p-5 space-y-3 text-xs sm:text-sm">
                <div class="flex justify-between gap-4">
                  <span class="opacity-65">جنس و متریال:</span>
                  <span class="font-semibold text-left">${product.fabric}</span>
                </div>
                <div class="flex justify-between gap-4 pt-2 border-t border-black/5 dark:border-white/5">
                  <span class="opacity-65">فرم و ابعاد:</span>
                  <span class="font-semibold text-left">${product.fit}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-20 pt-12 border-t border-black/10 dark:border-white/10">
            <h2 class="text-2xl font-extrabold mb-6">پیشنهادهای ست کردن با این آیتم</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              ${relatedProducts.map(p => buildProductCardHTML(p)).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function openProductDetail(productId) {
      detailQuantity = 1;
      navigateTo('product', productId);
    }

    // -------------------- صفحه ۴: تسویه حساب (Checkout) --------------------
    let orderSuccessReceipt = null;

    function renderCheckoutPage() {
      if (orderSuccessReceipt) {
        const receipt = orderSuccessReceipt;
        orderSuccessReceipt = null;
        return `
          <div class="page-enter max-w-2xl mx-auto px-4 py-16 text-center space-y-6">
            <div class="w-20 h-20 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center mx-auto text-4xl">✓</div>
            <h1 class="text-3xl font-extrabold">سفارش شما با موفقیت ثبت شد!</h1>
            <p class="opacity-75 text-sm leading-relaxed">
              سفارش شما در <strong>آتلیه نوآر</strong> ثبت شد. این نسخه فروشگاه پرداخت آنلاین ندارد و هماهنگی پرداخت و ارسال پس از ثبت سفارش انجام می‌شود.
            </p>
            <div class="rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] border border-brass/30 p-6 text-right space-y-3 text-sm">
              <div class="flex justify-between"><span>کد پیگیری سفارش:</span><strong class="text-brass font-mono">${receipt.orderId}</strong></div>
              <div class="flex justify-between"><span>تحویل‌گیرنده:</span><strong>${receipt.customerName}</strong></div>
              <div class="flex justify-between"><span>مقصد ارسال:</span><strong>${receipt.city}</strong></div>
              <div class="flex justify-between pt-2 border-t border-black/10 dark:border-white/10"><span>مبلغ سفارش:</span><strong class="text-brass">${formatToman(receipt.total)}</strong></div>
            </div>
            <button onclick="navigateTo('home')" class="px-8 py-3.5 rounded-2xl bg-charcoal dark:bg-brass text-ivory dark:text-charcoal font-bold text-sm">
              بازگشت به رگال اصلی
            </button>
          </div>
        `;
      }

      const totals = calculateCartTotals();

      if (state.cart.length === 0) {
        return `
          <div class="page-enter max-w-xl mx-auto px-4 py-24 text-center space-y-5">
            <div class="text-5xl">🧥</div>
            <h1 class="text-2xl font-extrabold">سبد خرید شما در حال حاضر خالی است</h1>
            <p class="text-sm opacity-70">دسته‌بندی مورد نظرتان را از روی رگال انتخاب کنید.</p>
            <button onclick="navigateTo('home')" class="px-7 py-3.5 rounded-2xl bg-charcoal dark:bg-brass text-ivory dark:text-charcoal font-bold text-sm">
              مشاهده رگال بوتیک
            </button>
          </div>
        `;
      }

      return `
        <div class="page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 class="text-3xl font-extrabold mb-8">تکمیل سفارش و ارسال</h1>

          <form onsubmit="submitCheckoutOrder(event)" class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div class="lg:col-span-7 space-y-6 rounded-3xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/10 dark:border-white/10 p-6 sm:p-8">
              <h2 class="text-lg font-extrabold border-b border-black/10 dark:border-white/10 pb-4">۱. مشخصات تحویل‌گیرنده</h2>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-bold mb-1.5">نام و نام خانوادگی *</label>
                  <input id="chk-name" type="text" required value="${state.user ? state.user.name : ''}" placeholder="مثلاً: آرش تهرانی" class="w-full px-4 py-3 rounded-xl bg-ivory dark:bg-slateDark border border-black/15 dark:border-white/15 text-sm focus:outline-none focus:border-brass">
                </div>
                <div>
                  <label class="block text-xs font-bold mb-1.5">شماره موبایل *</label>
                  <input id="chk-phone" type="tel" required pattern="[0-9۰-۹٠-٩]{11}" placeholder="۰۹۱۲۰۰۰۰۰۰۰" class="w-full px-4 py-3 rounded-xl bg-ivory dark:bg-slateDark border border-black/15 dark:border-white/15 text-sm focus:outline-none focus:border-brass">
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-bold mb-1.5">استان و شهر *</label>
                  <select id="chk-city" class="w-full px-4 py-3 rounded-xl bg-ivory dark:bg-slateDark border border-black/15 dark:border-white/15 text-sm focus:outline-none focus:border-brass">
                    <option value="تهران - تهران">تهران - تهران (ارسال ویژه بوتیک)</option>
                    <option value="اصفهان - اصفهان">اصفهان - اصفهان</option>
                    <option value="فارس - شیراز">فارس - شیراز</option>
                    <option value="خراسان رضوی - مشهد">خراسان رضوی - مشهد</option>
                    <option value="آذربایجان شرقی - تبریز">آذربایجان شرقی - تبریز</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-bold mb-1.5">کد پستی ۱۰ رقمی *</label>
                  <input id="chk-postal-code" type="text" required pattern="[0-9۰-۹٠-٩]{10}" placeholder="۱۹۶۷۸۱۳۴۱۱" class="w-full px-4 py-3 rounded-xl bg-ivory dark:bg-slateDark border border-black/15 dark:border-white/15 text-sm focus:outline-none focus:border-brass">
                </div>
              </div>

              <div>
                <label class="block text-xs font-bold mb-1.5">نشانی دقیق پستی *</label>
                <textarea id="chk-address" rows="3" required placeholder="خیابان، کوچه، پلاک، واحد..." class="w-full px-4 py-3 rounded-xl bg-ivory dark:bg-slateDark border border-black/15 dark:border-white/15 text-sm focus:outline-none focus:border-brass"></textarea>
              </div>
            </div>

            <div class="lg:col-span-5 rounded-3xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/10 dark:border-white/10 p-6 sm:p-8 space-y-6 sticky top-24">
              <h2 class="text-lg font-extrabold">خلاصه سفارش (${totals.count} کالا)</h2>

              <div class="space-y-3 max-h-64 overflow-y-auto pr-1">
                ${state.cart.map((item, idx) => {
                  const p = PRODUCTS.find(prod => prod.id === item.productId);
                  const c = p.colors[item.colorIdx];
                  return `
                    <div class="flex items-center justify-between gap-3 py-2 border-b border-black/5 dark:border-white/5 text-xs">
                      <div class="flex items-center gap-3">
                        <div class="w-12 h-14 bg-black/5 dark:bg-white/5 rounded-xl p-1 shrink-0">
                          ${renderGarmentSVG(p.visualType, c.hex, c.accent, 'chk' + idx)}
                        </div>
                        <div>
                          <p class="font-bold">${p.name}</p>
                          <p class="opacity-65 mt-0.5">رنگ: ${c.name} | سایز: ${item.size} | تعداد: ${item.qty}</p>
                        </div>
                      </div>
                      <span class="font-extrabold shrink-0">${formatToman(p.price * item.qty)}</span>
                    </div>
                  `;
                }).join('')}
              </div>

              <div class="flex gap-2">
                <input id="discount-input" type="text" placeholder="کد تخفیف (مثلاً STYLE20)" class="flex-1 px-3.5 py-2.5 rounded-xl bg-ivory dark:bg-slateDark border border-black/15 dark:border-white/15 text-xs focus:outline-none focus:border-brass">
                <button type="button" onclick="applyDiscountCode()" class="px-4 py-2.5 rounded-xl bg-brass/20 text-brass font-bold text-xs hover:bg-brass/30 transition">اعمال کد</button>
              </div>

              <div class="space-y-2.5 text-sm pt-2 border-t border-black/10 dark:border-white/10">
                <div class="flex justify-between"><span class="opacity-75">مجموع کالاها:</span><span>${formatToman(totals.subtotal)}</span></div>
                ${totals.discount > 0 ? `<div class="flex justify-between text-emerald-500 font-bold"><span>تخفیف (STYLE20):</span><span>- ${formatToman(totals.discount)}</span></div>` : ''}
                <div class="flex justify-between"><span class="opacity-75">هزینه ارسال:</span><span>${totals.shipping === 0 ? 'رایگان' : formatToman(totals.shipping)}</span></div>
                <div class="flex justify-between text-base font-extrabold pt-3 border-t border-black/10 dark:border-white/10">
                  <span>مبلغ نهایی قابل پرداخت:</span>
                  <span class="text-brass">${formatToman(totals.finalTotal)}</span>
                </div>
              </div>

              <button type="submit" class="w-full py-4 rounded-2xl bg-charcoal dark:bg-brass text-ivory dark:text-charcoal font-extrabold text-sm hover:opacity-90 transition shadow-lg">
                ثبت سفارش
              </button>
            </div>
          </form>
        </div>
      `;
    }

    async function applyDiscountCode() {
      const code = document.getElementById('discount-input').value.trim().toUpperCase();
      try {
        const discount = await apiRequest('/discounts/validate', {
          method: 'POST',
          body: JSON.stringify({ code })
        });
        state.discountCode = discount.code;
        showToast('کد تخفیف ۲۰٪ با موفقیت اعمال شد!');
        renderCurrentPage();
      } catch (error) {
        showToast(error.message, 'error');
      }
    }

    async function submitCheckoutOrder(e) {
      e.preventDefault();
      const button = e.submitter || e.target.querySelector('button[type="submit"]');
      if (button) button.disabled = true;
      try {
        const order = await apiRequest('/orders', {
          method: 'POST',
          body: JSON.stringify({
            customerName: document.getElementById('chk-name').value,
            phone: document.getElementById('chk-phone').value,
            city: document.getElementById('chk-city').value,
            postalCode: document.getElementById('chk-postal-code').value,
            address: document.getElementById('chk-address').value,
            discountCode: state.discountCode,
            items: state.cart.map(item => ({
              productId: item.productId,
              size: item.size,
              colorIndex: item.colorIdx,
              quantity: item.qty
            }))
          })
        });
        const newOrder = {
          orderId: order.orderCode,
          customerName: order.customerName,
          city: order.city,
          total: order.total,
          date: new Date(order.createdAt).toLocaleDateString('fa-IR'),
          itemsCount: order.itemsCount,
          status: order.status
        };
        state.cart.forEach(item => {
          const product = PRODUCTS.find(entry => entry.id === item.productId);
          if (product && product.stock !== undefined) product.stock -= item.qty;
        });
        state.orders.unshift(newOrder);
        state.cart = [];
        state.discountCode = null;
        saveState();
        orderSuccessReceipt = newOrder;
        renderCurrentPage();
      } catch (error) {
        showToast(error.message, 'error');
        if (button) button.disabled = false;
      }
    }

    // -------------------- صفحه ۵: علاقه‌مندی‌ها --------------------
    function renderWishlistPage() {
      const items = PRODUCTS.filter(p => state.wishlist.includes(p.id));

      return `
        <div class="page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div class="flex items-center justify-between pb-8 border-b border-black/10 dark:border-white/10 mb-10">
            <div>
              <h1 class="text-3xl font-extrabold">لیست علاقه‌مندی‌های شما</h1>
              <p class="text-sm opacity-70 mt-1">آیتم‌هایی که برای خرید بعدی نشان کرده‌اید</p>
            </div>
            <span class="px-4 py-1.5 rounded-full bg-brass/15 text-brass text-xs font-bold">${items.length} آیتم</span>
          </div>

          ${items.length === 0 ? `
            <div class="py-20 text-center space-y-4">
              <p class="text-lg font-bold opacity-75">هنوز آیتمی به علاقه‌مندی‌ها اضافه نکرده‌اید.</p>
              <button onclick="navigateTo('home')" class="px-6 py-3 rounded-2xl bg-charcoal dark:bg-brass text-ivory dark:text-charcoal text-sm font-bold">
                بازگشت به رگال بوتیک
              </button>
            </div>
          ` : `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              ${items.map(p => buildProductCardHTML(p)).join('')}
            </div>
          `}
        </div>
      `;
    }

    // -------------------- صفحه ۶: درباره ما و تماس --------------------
    function renderAboutContactPage() {
      return `
        <div class="page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div class="space-y-5">
              <span class="text-xs font-bold text-brass tracking-widest uppercase">OUR STORY & ATELIER</span>
              <h1 class="text-3xl sm:text-5xl font-extrabold leading-tight">فلسفه طراحی در آتلیه نوآر</h1>
              <p class="text-sm sm:text-base opacity-80 leading-relaxed">
                «آتلیه نوآر» با هدف بازتعریف پوشاک روزمره و نیمه‌رسمی متولد شد. ما باور داریم یک لباس خوب نباید تابع مدهای زودگذر باشد؛ بلکه باید با برش مهندسی‌شده و پارچه‌های اصیل، سال‌ها در کمد شما بدرخشد.
              </p>
              <div class="grid grid-cols-2 gap-4 pt-2">
                <div class="p-4 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10">
                  <h4 class="font-bold text-brass mb-1">پارچه‌های منتخب</h4>
                  <p class="text-xs opacity-75">تأمین مستقیم پشم مرینوس، لینن طبیعی و چرم فول‌گرین</p>
                </div>
                <div class="p-4 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10">
                  <h4 class="font-bold text-brass mb-1">دوخت کارگاهی محدود</h4>
                  <p class="text-xs opacity-75">کنترل کیفیت تک‌به‌تک پیش از قرارگیری روی رگال بوتیک</p>
                </div>
              </div>
            </div>

            <div class="rounded-3xl bg-charcoal text-ivory p-8 sm:p-12 space-y-6 border border-brass/30 shadow-2xl">
              <h3 class="text-2xl font-extrabold text-brass">شعب حضوری و شوروم‌ها</h3>
              <div class="space-y-4 text-sm">
                <div class="pb-4 border-b border-white/10">
                  <p class="font-bold text-white">بوتیک مرکزی الهیه (تهران)</p>
                  <p class="text-xs text-ivory/70 mt-1">خیابان فرشته، مجتمع تجاری سام سنتر، طبقه دوم، واحد ۲۰۴</p>
                  <p class="text-xs text-brass mt-1">ساعت کاری: ۱۰:۳۰ الی ۲۲:۰۰</p>
                </div>
                <div>
                  <p class="font-bold text-white">شوروم جلفا (اصفهان)</p>
                  <p class="text-xs text-ivory/70 mt-1">محله جلفا، خیابان نظر میانی، نبش کوچه کلیسا، پلاک ۱۸</p>
                  <p class="text-xs text-brass mt-1">ساعت کاری: ۱۱:۰۰ الی ۲۱:۳۰</p>
                </div>
              </div>
            </div>
          </div>

          <div class="max-w-3xl mx-auto rounded-3xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/10 dark:border-white/10 p-6 sm:p-10">
            <h2 class="text-2xl font-extrabold mb-2 text-center">ارتباط مستقیم با مشاوران استایل</h2>
            <p class="text-xs opacity-70 text-center mb-8">سوالی درباره سایزبندی یا سفارش خود دارید؟ پیام بگذارید.</p>
            <form onsubmit="handleContactForm(event)" class="space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input name="name" type="text" required maxlength="120" placeholder="نام شما" class="w-full px-4 py-3 rounded-xl bg-ivory dark:bg-slateDark border border-black/15 dark:border-white/15 text-sm focus:outline-none focus:border-brass">
                <input name="contact" type="text" required maxlength="200" placeholder="شماره تماس یا ایمیل" class="w-full px-4 py-3 rounded-xl bg-ivory dark:bg-slateDark border border-black/15 dark:border-white/15 text-sm focus:outline-none focus:border-brass">
              </div>
              <textarea name="message" rows="4" required maxlength="4000" placeholder="متن پیام..." class="w-full px-4 py-3 rounded-xl bg-ivory dark:bg-slateDark border border-black/15 dark:border-white/15 text-sm focus:outline-none focus:border-brass"></textarea>
              <button type="submit" class="w-full py-3.5 rounded-2xl bg-charcoal dark:bg-brass text-ivory dark:text-charcoal font-bold text-sm hover:opacity-90 transition">
                ارسال پیام
              </button>
            </form>
          </div>
        </div>
      `;
    }

    // =========================================================================
    // ۷. مدیریت سبد خرید، علاقه‌مندی‌ها، جستجو و مودال‌ها
    // =========================================================================
    function quickAddToCart(productId) {
      const product = PRODUCTS.find(p => p.id === productId);
      if (!product) return;
      const colorIdx = state.selectedColors[productId] || 0;
      const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
      addToCart(productId, defaultSize, colorIdx, 1);
    }

    function addToCart(productId, size, colorIdx, qty = 1) {
      const product = PRODUCTS.find(prod => prod.id === productId);
      if (!product) {
        showToast('محصول موردنظر پیدا نشد.', 'error');
        return;
      }
      const existing = state.cart.find(item => item.productId === productId && item.size === size && item.colorIdx === colorIdx);
      if (qty < 1 || qty > 10 || (product.stock !== undefined && (product.stock <= 0 || (existing ? existing.qty : 0) + qty > product.stock))) {
        showToast(product.stock <= 0 ? 'این محصول در حال حاضر ناموجود است.' : 'تعداد انتخابی از موجودی قابل سفارش بیشتر است.', 'error');
        return;
      }
      if (existing) {
        existing.qty += qty;
      } else {
        state.cart.push({ productId, size, colorIdx, qty });
      }
      saveState();
      renderCartDrawer();
      toggleCartDrawer(true);
      const p = PRODUCTS.find(prod => prod.id === productId);
      showToast(`«${p.name}» به سبد خرید اضافه شد.`);
    }

    function updateCartItemQty(index, delta) {
      if (!state.cart[index]) return;
      const product = PRODUCTS.find(item => item.id === state.cart[index].productId);
      if (delta > 0 && (state.cart[index].qty >= 10 ||
          (product && product.stock !== undefined && state.cart[index].qty >= product.stock))) {
        showToast('تعداد انتخابی از موجودی قابل سفارش بیشتر است.', 'error');
        return;
      }
      state.cart[index].qty += delta;
      if (state.cart[index].qty <= 0) {
        state.cart.splice(index, 1);
      }
      saveState();
      renderCartDrawer();
      if (state.currentRoute === 'checkout') renderCurrentPage();
    }

    function calculateCartTotals() {
      let subtotal = 0;
      let count = 0;
      state.cart.forEach(item => {
        const p = PRODUCTS.find(prod => prod.id === item.productId);
        if (p) {
          subtotal += p.price * item.qty;
          count += item.qty;
        }
      });
      const discount = state.discountCode === 'STYLE20' ? Math.round(subtotal * 0.2) : 0;
      const freeShippingThreshold = 2500000;
      const shipping = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 95000;
      const finalTotal = subtotal - discount + shipping;
      return { subtotal, count, discount, shipping, finalTotal, freeShippingThreshold };
    }

    function renderCartDrawer() {
      const itemsContainer = document.getElementById('cart-drawer-items');
      const footer = document.getElementById('cart-drawer-footer');
      const totals = calculateCartTotals();

      document.getElementById('drawer-cart-count').textContent = `${totals.count} کالا`;
      document.getElementById('drawer-cart-total').textContent = formatToman(totals.subtotal);

      const progress = Math.min(100, Math.round((totals.subtotal / totals.freeShippingThreshold) * 100));
      document.getElementById('free-shipping-bar').style.width = `${progress}%`;
      if (totals.subtotal >= totals.freeShippingThreshold) {
        document.getElementById('free-shipping-text').innerHTML = '🎉 تبریک! ارسال سفارش شما <strong>کاملاً رایگان</strong> است.';
      } else {
        const remaining = totals.freeShippingThreshold - totals.subtotal;
        document.getElementById('free-shipping-text').innerHTML = `با خرید <strong>${formatToman(remaining)}</strong> دیگر، از ارسال رایگان بهره‌مند شوید.`;
      }

      if (state.cart.length === 0) {
        footer.classList.add('hidden');
        itemsContainer.innerHTML = `
          <div class="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
            <span class="text-4xl">🛍️</span>
            <p class="font-bold text-base">سبد خرید شما خالی است</p>
            <p class="text-xs opacity-65 max-w-xs">دسته‌بندی مورد نظرتان را از روی رگال انتخاب و خرید کنید.</p>
          </div>
        `;
        return;
      }

      footer.classList.remove('hidden');
      itemsContainer.innerHTML = state.cart.map((item, idx) => {
        const p = PRODUCTS.find(prod => prod.id === item.productId);
        const color = p.colors[item.colorIdx] || p.colors[0];
        return `
          <div class="flex items-center gap-3.5 p-3 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10">
            <div class="w-16 h-20 rounded-xl bg-ivory dark:bg-obsidian p-1 shrink-0">
              ${renderGarmentSVG(p.visualType, color.hex, color.accent, 'drawer' + idx)}
            </div>
            <div class="flex-grow min-w-0">
              <h4 class="text-xs font-extrabold truncate">${p.name}</h4>
              <p class="text-[11px] opacity-65 mt-0.5">رنگ: ${color.name} • سایز: <strong>${item.size}</strong></p>
              <p class="text-xs font-extrabold text-brass mt-1">${formatToman(p.price * item.qty)}</p>
            </div>
            <div class="flex flex-col items-center gap-1 bg-ivory dark:bg-obsidian rounded-xl border border-black/10 dark:border-white/10 px-1.5 py-1">
              <button onclick="updateCartItemQty(${idx}, 1)" class="text-xs font-bold px-1.5 hover:text-brass">+</button>
              <span class="text-xs font-extrabold">${item.qty}</span>
              <button onclick="updateCartItemQty(${idx}, -1)" class="text-xs font-bold px-1.5 hover:text-red-500">-</button>
            </div>
          </div>
        `;
      }).join('');
    }

    function toggleCartDrawer(open) {
      const backdrop = document.getElementById('cart-drawer-backdrop');
      const drawer = document.getElementById('cart-drawer');
      if (open) {
        renderCartDrawer();
        backdrop.classList.remove('hidden');
        requestAnimationFrame(() => {
          backdrop.classList.remove('opacity-0');
          drawer.classList.remove('-translate-x-full');
        });
      } else {
        backdrop.classList.add('opacity-0');
        drawer.classList.add('-translate-x-full');
        setTimeout(() => backdrop.classList.add('hidden'), 300);
      }
    }

    function toggleWishlist(productId) {
      const idx = state.wishlist.indexOf(productId);
      if (idx > -1) {
        state.wishlist.splice(idx, 1);
        showToast('از لیست علاقه‌مندی‌ها حذف شد.');
      } else {
        state.wishlist.push(productId);
        showToast('به لیست علاقه‌مندی‌ها اضافه شد ♥');
      }
      saveState();
      renderCurrentPage();
    }

    function updateHeaderBadges() {
      const totals = calculateCartTotals();
      document.getElementById('cart-badge').textContent = totals.count;

      const wishBadge = document.getElementById('wishlist-badge');
      if (state.wishlist.length > 0) {
        wishBadge.textContent = state.wishlist.length;
        wishBadge.classList.remove('hidden');
      } else {
        wishBadge.classList.add('hidden');
      }

      const userInd = document.getElementById('user-indicator');
      if (state.user) userInd.classList.remove('hidden');
      else userInd.classList.add('hidden');
    }

    function toggleSearchModal(open) {
      const modal = document.getElementById('search-modal');
      if (open) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        const input = document.getElementById('search-input');
        input.value = '';
        handleSearch('');
        setTimeout(() => input.focus(), 50);
      } else {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function handleSearch(query) {
      const q = query.trim();
      const results = q
        ? PRODUCTS.filter(p => p.name.includes(q) || p.categoryLabel.includes(q) || p.description.includes(q))
        : PRODUCTS.slice(0, 4);

      document.getElementById('search-results').innerHTML = results.map(p => `
        <div onclick="toggleSearchModal(false); openProductDetail('${p.id}');"
             class="flex items-center gap-3 p-2.5 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer transition border border-transparent hover:border-brass/30">
          <div class="w-12 h-14 shrink-0">
            ${renderGarmentSVG(p.visualType, p.colors[0].hex, p.colors[0].accent, 'srch')}
          </div>
          <div>
            <p class="text-xs font-bold">${p.name}</p>
            <p class="text-[11px] text-brass font-extrabold mt-0.5">${formatToman(p.price)}</p>
          </div>
        </div>
      `).join('') || '<p class="col-span-2 text-center text-sm opacity-60 py-6">نتیجه‌ای یافت نشد.</p>';
    }

    function openSizeGuide() {
      const m = document.getElementById('size-guide-modal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }
    function closeSizeGuide() {
      const m = document.getElementById('size-guide-modal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    async function openAccountModal() {
      const modal = document.getElementById('account-modal');
      const content = document.getElementById('account-modal-content');
      modal.classList.remove('hidden');
      modal.classList.add('flex');

      if (state.user) {
        if (state.user.token) {
          try {
            const orders = await apiRequest('/orders/mine');
            state.orders = orders.map(order => ({
              orderId: order.orderCode,
              customerName: order.customerName,
              city: order.city,
              total: order.total,
              date: new Date(order.createdAt).toLocaleDateString('fa-IR'),
              itemsCount: order.itemsCount,
              status: order.status
            }));
            localStorage.setItem('noir_orders', JSON.stringify(state.orders));
          } catch (error) {
            showToast(error.message, 'error');
          }
        }
        content.innerHTML = `
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-extrabold">پروفایل کاربری</h3>
            <button onclick="closeAccountModal()" class="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10">✕</button>
          </div>
          <div class="p-4 rounded-2xl bg-brass/15 mb-4">
            <p class="font-bold text-sm">${state.user.name}</p>
            <p class="text-xs opacity-75 mt-0.5">${state.user.phone}</p>
          </div>
          <h4 class="text-xs font-bold opacity-75 mb-2">تاریخچه سفارش‌های شما (${state.orders.length})</h4>
          <div class="space-y-2 max-h-48 overflow-y-auto mb-5">
            ${state.orders.length === 0 ? '<p class="text-xs opacity-60 py-4 text-center">هنوز سفارشی ثبت نکرده‌اید.</p>' : state.orders.map(o => `
              <div class="p-3 rounded-xl border border-black/10 dark:border-white/10 text-xs flex justify-between items-center">
                <div>
                  <strong class="text-brass font-mono">${o.orderId}</strong>
                  <p class="opacity-65">${o.date} • ${o.itemsCount} کالا • ${o.status || 'ثبت‌شده'}</p>
                </div>
                <span class="font-bold">${formatToman(o.total)}</span>
              </div>
            `).join('')}
          </div>
          <button onclick="state.user=null; state.orders=[]; saveState(); closeAccountModal(); showToast('از حساب کاربری خارج شدید.');" class="w-full py-2.5 rounded-xl border border-red-500/40 text-red-500 text-xs font-bold">
            خروج از حساب
          </button>
        `;
      } else {
        content.innerHTML = `
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-extrabold">${accountMode === 'register' ? 'عضویت در باشگاه مشتریان' : 'ورود به حساب کاربری'}</h3>
            <button onclick="closeAccountModal()" class="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10">✕</button>
          </div>
          <form onsubmit="handleUserLogin(event)" class="space-y-4">
            ${accountMode === 'register' ? `<div>
              <label class="block text-xs font-bold mb-1">نام و نام خانوادگی</label>
              <input id="login-name" type="text" required maxlength="120" placeholder="سارا راد" class="w-full px-3.5 py-2.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/15 dark:border-white/15 text-sm">
            </div>` : ''}
            <div>
              <label class="block text-xs font-bold mb-1">شماره موبایل</label>
              <input id="login-phone" type="tel" required pattern="[0-9۰-۹٠-٩]{11}" placeholder="۰۹۱۲۰۰۰۰۰۰۰" class="w-full px-3.5 py-2.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/15 dark:border-white/15 text-sm">
            </div>
            <div>
              <label class="block text-xs font-bold mb-1">رمز عبور</label>
              <input id="login-password" type="password" required minlength="8" maxlength="128" autocomplete="${accountMode === 'register' ? 'new-password' : 'current-password'}" placeholder="حداقل ۸ کاراکتر" class="w-full px-3.5 py-2.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/15 dark:border-white/15 text-sm">
            </div>
            <button type="submit" class="w-full py-3 rounded-xl bg-charcoal dark:bg-brass text-ivory dark:text-charcoal font-bold text-sm">
              ${accountMode === 'register' ? 'ایجاد حساب کاربری' : 'ورود'}
            </button>
          </form>
          <button onclick="setAccountMode('${accountMode === 'register' ? 'login' : 'register'}')" class="mt-4 w-full text-xs font-bold text-brass hover:underline">
            ${accountMode === 'register' ? 'قبلاً ثبت‌نام کرده‌اید؟ ورود' : 'حساب ندارید؟ ثبت‌نام'}
          </button>
        `;
      }
    }

    function setAccountMode(mode) {
      accountMode = mode;
      openAccountModal();
    }

    function closeAccountModal() {
      const modal = document.getElementById('account-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    async function handleUserLogin(e) {
      e.preventDefault();
      const payload = {
        phone: document.getElementById('login-phone').value,
        password: document.getElementById('login-password').value
      };
      if (accountMode === 'register') {
        payload.name = document.getElementById('login-name').value;
      }
      const button = e.submitter;
      if (button) button.disabled = true;
      try {
        const session = await apiRequest(`/customers/${accountMode}`, {
          method: 'POST',
          body: JSON.stringify(payload)
        });
        state.user = session;
        state.orders = [];
        saveState();
        closeAccountModal();
        showToast(`خوش آمدید ${state.user.name} عزیز!`);
      } catch (error) {
        showToast(error.message, 'error');
        if (button) button.disabled = false;
      }
    }

    async function handleNewsletter(e) {
      e.preventDefault();
      const form = e.target;
      try {
        const email = form.querySelector('input[type="email"]').value;
        await apiRequest('/newsletter', {
          method: 'POST',
          body: JSON.stringify({ email })
        });
        showToast('عضویت شما در خبرنامه VIP آتلیه نوآر ثبت شد.');
        form.reset();
      } catch (error) {
        showToast(error.message, 'error');
      }
    }

    async function handleContactForm(e) {
      e.preventDefault();
      const form = e.target;
      const values = new FormData(form);
      try {
        await apiRequest('/contact', {
          method: 'POST',
          body: JSON.stringify({
            name: values.get('name'),
            contact: values.get('contact'),
            message: values.get('message')
          })
        });
        showToast('پیام شما با موفقیت ثبت شد.');
        form.reset();
      } catch (error) {
        showToast(error.message, 'error');
      }
    }

    function toggleMobileMenu(forceState) {
      const menu = document.getElementById('mobile-menu');
      if (typeof forceState === 'boolean') {
        menu.classList.toggle('hidden', !forceState);
      } else {
        menu.classList.toggle('hidden');
      }
    }

    document.getElementById('mobile-menu-btn').addEventListener('click', () => toggleMobileMenu());

    document.getElementById('theme-toggle').addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      state.theme = isDark ? 'dark' : 'light';
      localStorage.setItem('noir_theme', state.theme);
    });

    async function initializeApp() {
      if (state.theme === 'dark') {
        document.documentElement.classList.add('dark');
      }
      if (state.user && !state.user.token) {
        state.user = null;
      }
      try {
        PRODUCTS = await apiRequest('/products');
        PRODUCTS.forEach(product => {
          if (state.selectedColors[product.id] === undefined) state.selectedColors[product.id] = 0;
        });
      } catch (error) {
        showToast(`ارتباط با فروشگاه برقرار نشد: ${error.message}`, 'error');
      }
      const hash = window.location.hash.replace('#', '');
      if (hash.startsWith('product/')) {
        const id = hash.split('/')[1];
        state.currentRoute = 'product';
        state.currentProductId = id;
      } else if (['home', 'shop', 'wishlist', 'checkout', 'about'].includes(hash)) {
        state.currentRoute = hash;
      }
      updateHeaderBadges();
      renderCurrentPage();
    }

    if (document.readyState === 'loading') {
      window.addEventListener('DOMContentLoaded', initializeApp, { once: true });
    } else {
      initializeApp();
    }
