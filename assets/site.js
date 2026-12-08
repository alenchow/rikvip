const assetBase = new URL('.', document.currentScript.src);
const assetUrl = (name) => new URL(name, assetBase).href;

const links = [
  ['TRANG CHỦ', 'https://rikvipapp.co.com/'],
  ['APK', '/rikvip-apk'],
  ['iOS', '/rikvip-ios'],
  ['Web', '/rikvip-web'],
  ['TẢI APP', '/tai-rikvip'],
  ['ĐĂNG KÝ', '/dang-ky'],
  ['ĐĂNG NHẬP', '/dang-nhap'],
];

const current = location.pathname.replace(/\/+$/, '') || '/';
const nav = links
  .map(([label, url]) => {
    const route = new URL(url, location.origin).pathname.replace(/\/+$/, '') || '/';
    const active = current === route ? ' aria-current="page"' : '';
    return `<a href="${url}"${active}>${label}</a>`;
  })
  .join('');

document.querySelector('[data-site-header]').innerHTML = `
  <header class="site-header">
    <a class="brand" href="https://rikvipapp.co.com/" aria-label="RIKVIP trang chủ">
      <img
        class="brand-logo"
        src="${assetUrl('rikvip-logo.webp')}"
        alt="Logo RIKVIP"
        title="RIKVIP"
        data-subject="Logo chính thức RIKVIP"
      >
    </a>
    <button class="menu-toggle" aria-expanded="false" aria-label="Mở menu">☰</button>
    <nav class="main-nav" aria-label="Điều hướng chính">${nav}</nav>
  </header>
`;

document.querySelector('[data-site-footer]').innerHTML = `
  <footer class="site-footer">
    <nav class="footer-legal" aria-label="Chính sách và thông tin">
      <a href="/chinh-sach-bao-mat">Chính Sách Bảo Mật</a>
      <a href="/dieu-khoan-dieu-kien">Điều Khoản Điều Kiện</a>
      <a href="/mien-tru-trach-nhiem">Miễn Trừ Trách Nhiệm</a>
      <a href="/faq">FAQ</a>
    </nav>
    <div class="footer-grid">
      <section>
        <h2>GIỚI THIỆU</h2>
        <p>
          Rikvip – Trang chính thức cung cấp hướng dẫn kỹ thuật, hỗ trợ người dùng và giải đáp các lỗi thường gặp. Tìm hiểu cách cài đặt Rikvip APK trên Android, sử dụng Rikvip iOS, truy cập Web, tải ứng dụng, đăng ký tài khoản và đăng nhập an toàn. Các hướng dẫn rõ ràng, dễ thực hiện giúp bạn xử lý sự cố nhanh chóng, kiểm tra khả năng tương thích thiết bị và khắc phục lỗi truy cập. Hỗ trợ kỹ thuật trực tuyến 24/7, giúp bạn chủ động tìm giải pháp khi cần.
        </p>
      </section>
      <div class="footer-center">
        <a class="footer-logo" href="https://rikvipapp.co.com/" aria-label="RIKVIP">
          <img
            src="${assetUrl('rikvip-logo.webp')}"
            alt="Logo RIKVIP"
            title="RIKVIP – thông tin thương hiệu"
            data-subject="Logo chính thức RIKVIP"
          >
        </a>
        <div class="footer-downloads" aria-label="Tải ứng dụng">
          <a href="https://app.adjust.com/1y6wcysf?redirect=https%3A%2F%2Fvn68casino.com%2Fapp%2Fapk%2FVN68-release.apk" rel="nofollow">APK</a>
          <a href="https://vn68casino.com/app/h5/lp.html" rel="nofollow">iOS</a>
        </div>
      </div>
      <section>
        <h2>LIÊN HỆ</h2>
        <ul>
          <li>
            <a href="https://direct.lc.chat/13032582">
              <img src="${assetUrl('contact-livechat.svg')}" alt="Biểu tượng LiveChat" title="LiveChat" data-subject="Biểu tượng liên hệ LiveChat">
              <span>LiveChat</span>
            </a>
          </li>
          <li>
            <a href="https://t.me/vn123apps">
              <img src="${assetUrl('contact-telegram.svg')}" alt="Biểu tượng Telegram" title="Telegram" data-subject="Biểu tượng liên hệ Telegram">
              <span>Telegram</span>
            </a>
          </li>
          <li>
            <a href="https://www.facebook.com/profile.php?id=61578093008902">
              <img src="${assetUrl('contact-facebook.svg')}" alt="Biểu tượng Facebook" title="Facebook" data-subject="Biểu tượng liên hệ Facebook">
              <span>Facebook</span>
            </a>
          </li>
          <li>
            <a href="https://x.com/VN123_vietnam">
              <img src="${assetUrl('contact-x.svg')}" alt="Biểu tượng X (Twitter)" title="X (Twitter)" data-subject="Biểu tượng liên hệ X (Twitter)">
              <span>X (<strong>Twitter</strong>)</span>
            </a>
          </li>
          <li>
            <a href="https://rikvipapp.co.com/">
              <img src="${assetUrl('contact-website.svg')}" alt="Biểu tượng website" title="Website" data-subject="Biểu tượng liên hệ website">
              <span>Website</span>
            </a>
          </li>
        </ul>
      </section>
    </div>
    <div class="copyright">©2026 Bản Quyền Thuộc RIKVIP</div>
  </footer>
`;

document.body.insertAdjacentHTML('beforeend', `
  <a
    class="floating-telegram"
    href="https://t.me/vn123apps"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Liên hệ RIKVIP qua Telegram"
    title="Liên hệ qua Telegram"
  >
    <img
      src="${assetUrl('contact-telegram.svg')}"
      alt="Biểu tượng Telegram"
      title="Liên hệ RIKVIP qua Telegram"
      data-subject="Biểu tượng liên hệ Telegram"
    >
  </a>
  <button class="back-to-top" type="button" aria-label="Về đầu trang" title="Về đầu trang">↑</button>
`);

const backToTop = document.querySelector('.back-to-top');
const updateBackToTop = () => {
  backToTop.classList.toggle('is-visible', window.scrollY > 320);
};

window.addEventListener('scroll', updateBackToTop, { passive: true });
updateBackToTop();
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.main-nav');

toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';

  toggle.setAttribute('aria-expanded', String(!open));
  menu.classList.toggle('is-open', !open);
});


const blogCarousel = document.querySelector('[data-blog-carousel]');
if (blogCarousel) {
  const track = blogCarousel.querySelector('.home-blog-track');
  const viewport = blogCarousel.querySelector('.home-blog-viewport');
  const pagination = blogCarousel.querySelector('.home-blog-pagination');
  const previous = blogCarousel.querySelector('.home-blog-previous');
  const next = blogCarousel.querySelector('.home-blog-next');
  const slides = Array.from(track.children)
    .sort((a, b) => b.dataset.updated.localeCompare(a.dataset.updated))
    .slice(0, 4);
  let itemsPerPage = 1;
  let positionCount = 1;
  let currentIndex = 1;
  let timer;
  let locked = false;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stopRotation = () => window.clearInterval(timer);

  const cardStep = () => {
    const firstSlide = track.children[0];
    const slideWidth = firstSlide ? firstSlide.getBoundingClientRect().width : viewport.clientWidth / itemsPerPage;
    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
    return slideWidth + gap;
  };
  const translate = (animate = true, afterJump) => {
    track.style.transition = animate ? '' : 'none';
    track.style.transform = `translateX(-${currentIndex * cardStep()}px)`;
    if (!animate) {
      track.getBoundingClientRect();
      requestAnimationFrame(() => {
        track.style.transition = '';
        if (afterJump) afterJump();
      });
    }
  };

  const updateAccessibleSlides = () => {
    Array.from(track.children).forEach((slide, trackIndex) => {
      const isClone = trackIndex < itemsPerPage || trackIndex >= itemsPerPage + slides.length;
      const visible = !isClone && trackIndex >= currentIndex && trackIndex < currentIndex + itemsPerPage;
      slide.toggleAttribute('inert', !visible);
      slide.setAttribute('aria-hidden', String(!visible));
    });
  };

  const updateDots = () => {
    const activePosition = (currentIndex - itemsPerPage + slides.length) % slides.length;
    pagination.querySelectorAll('button').forEach((dot, i) => {
      dot.setAttribute('aria-current', String(i === activePosition));
    });
  };

  const moveTo = (index) => {
    if (locked || slides.length < 2) return;
    locked = true;
    currentIndex = index;
    translate(true);
    updateAccessibleSlides();
    updateDots();
  };

  const moveNext = () => moveTo(currentIndex + 1);
  const movePrevious = () => moveTo(currentIndex - 1);

  const startRotation = () => {
    stopRotation();
    if (slides.length > 1 && !reducedMotion) timer = window.setInterval(moveNext, 6000);
  };

  const rebuild = () => {
    stopRotation();
    itemsPerPage = window.matchMedia('(max-width: 760px)').matches ? 1 : 3;
    track.style.setProperty('--home-blog-items', itemsPerPage);
    positionCount = slides.length;
    currentIndex = itemsPerPage;
    locked = false;
    const makeClone = (slide) => {
      const clone = slide.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.inert = true;
      return clone;
    };
    const leadingClones = Array.from({ length: itemsPerPage }, (_, i) =>
      makeClone(slides[(slides.length - itemsPerPage + i + slides.length) % slides.length]));
    const trailingClones = Array.from({ length: itemsPerPage }, (_, i) =>
      makeClone(slides[i % slides.length]));
    track.replaceChildren(...leadingClones, ...slides, ...trailingClones);
    pagination.replaceChildren();
    for (let i = 0; i < positionCount; i += 1) {
      const dot = document.createElement('button');
      dot.className = 'home-blog-dot';
      dot.type = 'button';
      dot.setAttribute('aria-label', `Bắt đầu từ bài viết ${i + 1}`);
      dot.addEventListener('click', () => {
        if (locked) return;
        moveTo(itemsPerPage + i);
        startRotation();
      });
      pagination.append(dot);
    }
    previous.hidden = slides.length < 2;
    next.hidden = slides.length < 2;
    pagination.hidden = slides.length < 2;
    translate(false);
    requestAnimationFrame(() => { track.style.transition = ''; });
    updateAccessibleSlides();
    updateDots();
    startRotation();
  };

  track.addEventListener('transitionend', (event) => {
    if (event.target !== track) return;
    if (currentIndex < itemsPerPage) {
      currentIndex = itemsPerPage + slides.length - 1;
      translate(false, () => { locked = false; });
    } else if (currentIndex >= itemsPerPage + slides.length) {
      currentIndex = itemsPerPage;
      translate(false, () => { locked = false; });
    } else {
      locked = false;
    }
    updateAccessibleSlides();
    updateDots();
  });

  previous.addEventListener('click', () => { movePrevious(); startRotation(); });
  next.addEventListener('click', () => { moveNext(); startRotation(); });
  viewport.addEventListener('mouseenter', stopRotation);
  viewport.addEventListener('mouseleave', startRotation);
  blogCarousel.addEventListener('focusin', stopRotation);
  blogCarousel.addEventListener('focusout', (event) => {
    if (!blogCarousel.contains(event.relatedTarget)) startRotation();
  });
  document.addEventListener('visibilitychange', () => document.hidden ? stopRotation() : startRotation());
  window.addEventListener('resize', rebuild, { passive: true });
  rebuild();
}
