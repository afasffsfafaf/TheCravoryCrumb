// nav.js - Shared navigation injector for The Cravory Crumb
(function () {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  const navHTML = `
  <header class="site-header">
    <div class="header-top">
      <div class="header-search-icon">
        <button aria-label="Search" onclick="toggleSearch()">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        </button>
      </div>
      <a href="index.html" class="logo" aria-label="The Cravory Crumb Home">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3c-1 3-4 4-4 8a4 4 0 008 0c0-4-3-5-4-8z"/><path stroke-linecap="round" d="M8 21h8M12 17v4"/></svg>
        <span class="logo-text">The Cravory</span>
        <span class="logo-sub">Crumb</span>
      </a>
      <div class="header-contact">
        <a href="contact.html" aria-label="Call us">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" style="display:inline;vertical-align:middle;margin-right:4px"><path stroke-linecap="round" stroke-linejoin="round" d="M2 6.5A2.5 2.5 0 014.5 4h.8a1 1 0 01.96.73l1.06 3.74a1 1 0 01-.29 1l-1.2 1.12a11.05 11.05 0 005.54 5.54l1.12-1.2a1 1 0 011-.29l3.74 1.06a1 1 0 01.73.96v.8A2.5 2.5 0 0117.5 20C8.94 20 2 13.06 2 6.5z"/></svg>
          (868) 798-5634
        </a>
      </div>
    </div>
    <nav class="main-nav" aria-label="Main navigation">
      <button class="nav-toggle" id="navToggle" aria-expanded="false" aria-label="Toggle menu">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>
      <ul class="nav-list" id="navList">
        <li><a href="index.html" class="${currentPage === 'index.html' ? 'active' : ''}">Home</a></li>
        <li><a href="about.html" class="${currentPage === 'about.html' ? 'active' : ''}">About Us</a></li>
        <li><a href="products.html" class="${currentPage === 'products.html' ? 'active' : ''}">Products</a></li>
        <li><a href="order.html" class="${currentPage === 'order.html' ? 'active' : ''}">Order Online</a></li>
        <li><a href="delivery.html" class="${currentPage === 'delivery.html' ? 'active' : ''}">Delivery &amp; Pickup</a></li>
        <li><a href="reviews.html" class="${currentPage === 'reviews.html' ? 'active' : ''}">Reviews</a></li>
        <li><a href="contact.html" class="${currentPage === 'contact.html' ? 'active' : ''}">Contact Us</a></li>
        <li class="nav-login"><a href="login.html" class="${currentPage === 'login.html' ? 'active' : ''}">Login</a></li>
      </ul>
    </nav>
  </header>`;

  const footerHTML = `
  <div class="footer-mosaic">
    <span style="background:#c4a882"></span>
    <span style="background:#b8956e"></span>
    <span style="background:#d4b896"></span>
    <span style="background:#c4a882"></span>
    <span style="background:#b8956e"></span>
    <span style="background:#c4a882"></span>
    <span style="background:#d4b896"></span>
    <span style="background:#b8956e"></span>
  </div>
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-logo logo">
        <span class="logo-text">The Cravory Crumb</span>
        <span class="logo-sub">Freshly Baked • Trinidad</span>
      </div>
      <nav class="footer-links" aria-label="Footer navigation">
        <a href="index.html">Home</a>
        <a href="about.html">About Us</a>
        <a href="products.html">Products</a>
        <a href="order.html">Order Online</a>
        <a href="delivery.html">Delivery &amp; Pickup</a>
        <a href="reviews.html">Reviews</a>
        <a href="contact.html">Contact</a>
        <a href="login.html">Login</a>
      </nav>
      <p class="footer-copy">&copy; 2025 The Cravory Crumb · 123 White City, Trincity, Trinidad · thecravorycrumb@gmail.com</p>
    </div>
  </footer>`;

  // Inject header
  const headerPlaceholder = document.getElementById('site-header');
  if (headerPlaceholder) headerPlaceholder.outerHTML = navHTML;

  // Inject footer
  const footerPlaceholder = document.getElementById('site-footer');
  if (footerPlaceholder) footerPlaceholder.outerHTML = footerHTML;

  // Mobile nav toggle
  const toggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');
  if (toggle && navList) {
    toggle.addEventListener('click', () => {
      const open = navList.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
  }
})();

// Toast utility
function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

function toggleSearch() {
  const q = prompt('Search for products...');
  if (q && q.trim()) {
    window.location.href = 'products.html?q=' + encodeURIComponent(q.trim());
  }
}
