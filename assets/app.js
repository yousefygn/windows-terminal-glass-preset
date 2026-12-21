/* Windows Terminal Glass Preset — landing page behaviour (language toggle + copy buttons) */
(() => {
  'use strict';

  const fa = {
    'a11y.skip': 'رفتن به محتوای اصلی',
    'nav.features': 'تغییرات',
    'nav.install': 'نصب',
    'nav.options': 'گزینه‌ها',
    'nav.faq': 'عیب‌یابی',
    'hero.badge': 'مجوز MIT · بدون فایل باینری · بدون ردگیری',
    'hero.title': 'Windows Terminal،<br><span class="grad">با ظاهر شیشه‌ای.</span>',
    'hero.lead': 'یک پریست کوچک PowerShell که پنجره‌ی Windows Terminal را شیشه‌ای (Acrylic) می‌کند: شفافیت ۵۰٪، بلور روی پنجره و نوار تب‌ها و پدینگ بازتر. فقط چند کلید داخل تنظیمات فعلی شما merge می‌شود و بقیه‌ی تنظیمات دست‌نخورده می‌مانند.',
    'hero.cta1': 'نصب در ۱۰ ثانیه',
    'hero.cta2': 'مشاهده‌ی سورس',
    'hero.cmdLabel': 'اجرای سریع در PowerShell',
    'features.title': 'چه چیزی را تغییر می‌دهد؟',
    'features.lead': 'فقط چند کلید ظاهری داخل <code>profiles.defaults</code>. پروفایل‌ها، رنگ‌ها، اکشن‌ها و میان‌برها دقیقاً همان‌طور که هستند می‌مانند.',
    'feat.th.key': 'کلید',
    'feat.th.value': 'مقدار',
    'feat.th.notes': 'توضیح',
    'feat.r1.note': 'شفافیت پس‌زمینه‌ی ترمینال (۰ تا ۱۰۰)',
    'feat.r2.note': 'فعال‌سازی بلور Acrylic',
    'feat.r3.note': 'نوار تب‌ها هم Acrylic شود',
    'feat.r4.note': 'پدینگ کمی بازتر',
    'feat.fontOnly': 'فقط با <code>-WithFont</code>',
    'safety.title': 'امن و بدون ریسک',
    'safety.lead': 'اسکریپت قبل از هر تغییری از فایل شما بکاپ می‌گیرد و فقط کلیدهای پریست را می‌نویسد.',
    'safety.c1.t': 'بکاپ زمان‌دار',
    'safety.c1.d': 'قبل از هر تغییری، فایل فعلی شما در <code>settings.json.glass-backup-YYYYMMDD-HHMMSS.bak</code> کپی می‌شود.',
    'safety.c2.t': 'Merge، نه جایگزینی',
    'safety.c2.d': 'پروفایل‌ها، رنگ‌ها، اکشن‌ها و میان‌برها حفظ می‌شوند؛ فقط کلیدهای پریست نوشته می‌شوند.',
    'safety.c3.t': 'بدون دانلود، بدون رجیستری',
    'safety.c3.d': 'فقط PowerShell خالص. به رجیستری، فایل‌های سیستمی، Explorer یا تسک‌بار دست نمی‌زند.',
    'safety.c4.t': 'نوشتن با بررسی صحت',
    'safety.c4.d': 'اگر <code>settings.json</code> قابل خواندن نباشد، اسکریپت متوقف می‌شود و چیزی تغییر نمی‌کند. خروجی بعد از نوشتن دوباره بررسی می‌شود.',
    'install.title': 'نصب',
    'install.lead': 'سه قدم کوتاه؛ بدون نصب برنامه‌ی اضافه.',
    'install.s1.t': 'شفافیت ویندوز را روشن کنید',
    'install.s1.d': 'تنظیمات ← شخصی‌سازی ← رنگ‌ها ← جلوه‌های شفافیت: روشن. همچنین Battery Saver / Energy Saver را خاموش کنید، چون Acrylic را غیرفعال می‌کند.',
    'install.s2.t': 'نصب‌کننده را اجرا کنید',
    'install.s2.d': 'یا ZIP را از گیت‌هاب دانلود، استخراج و <code>install.ps1</code> را اجرا کنید.',
    'install.s3.t': 'ترمینال را دوباره باز کنید',
    'install.s3.d': 'یک پنجره‌ی جدید Windows Terminal باز کنید. برای برگشت، <code>uninstall.ps1</code> را اجرا کنید تا جدیدترین بکاپ برگردد.',
    'install.req1': 'ویندوز ۱۰ (1903+) یا ویندوز ۱۱',
    'install.req2': 'Windows Terminal (Store، Preview یا unpackaged)',
    'install.req3': 'PowerShell 5.1 یا 7+',
    'options.title': 'گزینه‌ها',
    'options.lead': 'رفتار نصب‌کننده را می‌توانید با این سوییچ‌ها تغییر دهید.',
    'opt.th.option': 'گزینه',
    'opt.th.effect': 'اثر',
    'opt.r1.effect': 'فونت را هم روی Cascadia Mono 11 تنظیم می‌کند',
    'opt.r2.effect': 'بعد از اعمال، Windows Terminal را باز می‌کند',
    'opt.r3.effect': 'فایل بکاپ زمان‌دار ساخته نمی‌شود',
    'opt.r4.effect': 'یک <code>settings.json</code> مشخص را ویرایش می‌کند (مسیرهای Store، Preview و unpackaged خودکار تشخیص داده می‌شوند)',
    'opt.uninstall.t': 'حذف',
    'opt.uninstall.d': 'جدیدترین بکاپ را برمی‌گرداند؛ اگر بکاپی نباشد، کلیدهای اضافه‌شده توسط پریست را حذف می‌کند.',
    'faq.title': 'عیب‌یابی',
    'faq.lead': 'اگر بلور را ندیدید، احتمالاً یکی از این موارد است.',
    'faq.q1': 'بلور دیده نمی‌شود و پس‌زمینه ساده است',
    'faq.a1': '<ul><li>در ویندوز، <strong>Transparency effects</strong> خاموش است.</li><li><strong>Battery Saver / Energy Saver</strong> روشن است یا باتری در سطح پایین قرار دارد؛ ویندوز در این حالت Acrylic را غیرفعال می‌کند.</li><li>در یک نشست Remote Desktop هستید (Acrylic در RDP غیرفعال است).</li><li>در تنظیمات، <code>opacity</code> روی ۱۰۰ یا <code>useAcrylic</code> روی <code>false</code> است.</li><li>همه‌ی پنجره‌های Windows Terminal را کامل ببندید و دوباره باز کنید.</li></ul>',
    'faq.q2': 'خطای «settings.json was not found»',
    'faq.a2': 'یک بار Windows Terminal را باز کنید تا فایل ساخته شود، ببندید و دوباره نصب‌کننده را اجرا کنید.',
    'faq.q3': 'خطای «Could not parse ... as JSON»',
    'faq.a3': 'فایل <code>settings.json</code> خطای نگارشی دارد یا کامنت/کاماهای اضافه از ویرایش دستی در آن است. آن را درست کنید یا از رابط تنظیمات ترمنال بازنشانی کنید و دوباره اجرا کنید.',
    'footer.tagline': 'یک پریست تنظیمات برای Windows Terminal · مجوز MIT · وابسته به مایکروسافت نیست'
  };

  const html = document.documentElement;
  const toggle = document.getElementById('langToggle');
  let lang = 'en';

  const originals = new Map();
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (!originals.has(key)) originals.set(key, el.innerHTML);
  });

  const copyLabel = () => (lang === 'fa' ? 'کپی' : 'Copy');
  const copiedLabel = () => (lang === 'fa' ? 'کپی شد!' : 'Copied!');

  function apply(next) {
    lang = next === 'fa' ? 'fa' : 'en';
    html.lang = lang;
    html.dir = lang === 'fa' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      const original = originals.get(key);
      el.innerHTML = lang === 'fa' && Object.prototype.hasOwnProperty.call(fa, key) ? fa[key] : original;
    });

    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.textContent = copyLabel();
      btn.classList.remove('is-copied');
      btn.setAttribute('aria-label', copyLabel());
    });

    if (toggle) {
      toggle.textContent = lang === 'fa' ? 'English' : 'فارسی';
      toggle.setAttribute('lang', lang === 'fa' ? 'en' : 'fa');
      toggle.setAttribute('aria-label', lang === 'fa' ? 'Switch to English' : 'تغییر به فارسی');
    }

    document.title = lang === 'fa'
      ? 'Windows Terminal Glass Preset — ظاهر شیشه‌ای برای ترمینال'
      : 'Windows Terminal Glass Preset — frosted-glass terminal in one script';

    try { localStorage.setItem('wtg-lang', lang); } catch (e) { /* storage unavailable */ }
  }

  if (toggle) {
    toggle.addEventListener('click', () => apply(lang === 'fa' ? 'en' : 'fa'));
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const target = document.getElementById(btn.dataset.copy);
      if (!target) return;
      const text = target.textContent;
      let ok = false;

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          ok = true;
        }
      } catch (e) { /* fall through to the legacy path */ }

      if (!ok) {
        try {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.top = '-1000px';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          ok = document.execCommand('copy');
          ta.remove();
        } catch (e) { /* copying is best-effort */ }
      }

      btn.textContent = ok ? copiedLabel() : copyLabel();
      btn.classList.toggle('is-copied', ok);

      if (ok) {
        window.setTimeout(() => {
          btn.textContent = copyLabel();
          btn.classList.remove('is-copied');
        }, 1600);
      }
    });
  });

  let initial = 'en';
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    const saved = localStorage.getItem('wtg-lang');
    if (urlLang === 'fa' || urlLang === 'en') initial = urlLang;
    else if (saved === 'fa') initial = 'fa';
  } catch (e) { /* ignore */ }

  apply(initial);
})();
