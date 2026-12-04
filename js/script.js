/**
 * NEWS PORTAL — Core Application Logic (Vanilla JavaScript)
 * Handles:
 *  - Live Top-Bar Date & Sign-In Modal
 *  - Mobile Navigation Toggle & Active Link Highlight
 *  - Breaking News Ticker
 *  - Homepage Featured, Trending, Latest News & Category Counts
 *  - News Listing Page (Live Search, Category Filters, Sort, Pagination)
 *  - Article Details Page (Dynamic Render, Share Actions, Related News)
 *  - Newsletter & Contact Form Validation
 *  - Smooth Back-to-Top Control
 */

(function () {
  "use strict";

  const ARTICLES_PER_PAGE = 6;

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  function getQueryParam(key) {
    const params = new URLSearchParams(window.location.search);
    return params.get(key) || "";
  }

  function formatDateDisplay() {
    const now = new Date();
    return now.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }

  function sortArticles(list, order) {
    return [...list].sort((a, b) => {
      const timeA = new Date(a.dateISO).getTime();
      const timeB = new Date(b.dateISO).getTime();
      return order === "oldest" ? timeA - timeB : timeB - timeA;
    });
  }

  function createArticleCardHTML(article) {
    const url = `article.html?id=${encodeURIComponent(article.id)}`;
    return `
      <article class="article-card">
        <a href="${url}" class="article-card-img-wrap">
          <img src="${article.image}" alt="${article.imageAlt}" loading="lazy">
        </a>
        <span class="category-tag">${article.category}</span>
        <h3 class="article-card-title">
          <a href="${url}">${article.title}</a>
        </h3>
        <p class="article-card-excerpt">${article.summary}</p>
        <div class="article-card-footer">
          <span>By ${article.author} &bull; ${article.publishedAt.split("•")[0].trim()}</span>
          <a href="${url}" class="read-full-link">Read More &rarr;</a>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     1. Global Shell: Date, Mobile Nav, Header Search, Sign-in Modal, Back-to-Top
     ------------------------------------------------------------------------ */
  function initGlobalShell() {
    // Live Date in Top Bar
    const dateEl = document.getElementById("current-date");
    if (dateEl) {
      dateEl.textContent = formatDateDisplay();
    }

    // Mobile Navigation Toggle
    const menuBtn = document.getElementById("mobile-menu-btn");
    const primaryNav = document.getElementById("primary-nav");
    if (menuBtn && primaryNav) {
      menuBtn.addEventListener("click", () => {
        const isOpen = primaryNav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    // Header Search Form -> redirects to news.html?q=...
    const headerSearchForm = document.getElementById("header-search-form");
    const headerSearchInput = document.getElementById("header-search-input");
    if (headerSearchForm && headerSearchInput) {
      headerSearchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const query = headerSearchInput.value.trim();
        if (query) {
          window.location.href = `news.html?q=${encodeURIComponent(query)}`;
        } else {
          window.location.href = "news.html";
        }
      });
    }

    // Visual Sign-In Modal
    const signInBtn = document.getElementById("signin-btn");
    const signInModal = document.getElementById("signin-modal");
    const closeModalBtn = document.getElementById("close-signin-modal");
    const signInForm = document.getElementById("signin-form");
    const signInMsg = document.getElementById("signin-feedback");

    if (signInBtn && signInModal) {
      signInBtn.addEventListener("click", () => {
        signInModal.classList.add("open");
      });
      if (closeModalBtn) {
        closeModalBtn.addEventListener("click", () => {
          signInModal.classList.remove("open");
        });
      }
      signInModal.addEventListener("click", (e) => {
        if (e.target === signInModal) {
          signInModal.classList.remove("open");
        }
      });
      if (signInForm && signInMsg) {
        signInForm.addEventListener("submit", (e) => {
          e.preventDefault();
          signInMsg.className = "form-feedback success";
          signInMsg.textContent = "Subscriber preview active. Full account sync requires a backend service.";
        });
      }
    }

    // Back to Top Button
    const backToTopBtn = document.getElementById("back-to-top");
    if (backToTopBtn) {
      window.addEventListener("scroll", () => {
        if (window.scrollY > 320) {
          backToTopBtn.classList.add("visible");
        } else {
          backToTopBtn.classList.remove("visible");
        }
      });
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Breaking News Ticker
     ------------------------------------------------------------------------ */
  function initBreakingTicker() {
    const track = document.getElementById("breaking-ticker-track");
    if (!track || typeof NEWS_ARTICLES === "undefined") return;

    const breakingStories = NEWS_ARTICLES.filter((a) => a.breaking);
    const itemsHTML = breakingStories
      .map(
        (story) => `
        <a href="article.html?id=${encodeURIComponent(story.id)}" class="ticker-item">
          <span class="ticker-sep">&bull;</span>
          <strong>${story.category.toUpperCase()}:</strong>
          <span>${story.title}</span>
        </a>
      `
      )
      .join("");

    // Duplicate once for seamless infinite horizontal loop
    track.innerHTML = itemsHTML + itemsHTML;
  }

  /* ------------------------------------------------------------------------
     3. Newsletter Validation (Home & Footer)
     ------------------------------------------------------------------------ */
  function initNewsletterForm() {
    const form = document.getElementById("newsletter-form");
    const emailInput = document.getElementById("newsletter-email");
    const feedback = document.getElementById("newsletter-feedback");
    if (!form || !emailInput || !feedback) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!email) {
        feedback.className = "form-feedback error";
        feedback.textContent = "Please enter your email address.";
        emailInput.focus();
        return;
      }

      if (!emailRegex.test(email)) {
        feedback.className = "form-feedback error";
        feedback.textContent = "Please provide a valid email address (e.g., reader@domain.com).";
        emailInput.focus();
        return;
      }

      feedback.className = "form-feedback success";
      feedback.textContent = `Confirmed: ${email} has been subscribed to the Morning Global Briefing.`;
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     4. Homepage Renderer (index.html)
     ------------------------------------------------------------------------ */
  function initHomePage() {
    const featuredContainer = document.getElementById("featured-story-container");
    const trendingContainer = document.getElementById("trending-list-container");
    const latestContainer = document.getElementById("latest-news-grid");
    const categoryStrip = document.getElementById("category-strip-container");

    if (!featuredContainer || typeof NEWS_ARTICLES === "undefined") return;

    // Featured Story
    const featured = NEWS_ARTICLES.find((a) => a.featured) || NEWS_ARTICLES[0];
    const featuredUrl = `article.html?id=${encodeURIComponent(featured.id)}`;
    featuredContainer.innerHTML = `
      <a href="${featuredUrl}" class="featured-media">
        <img src="${featured.image}" alt="${featured.imageAlt}">
      </a>
      <span class="category-tag">${featured.category} &bull; Lead Dispatch</span>
      <h1 class="featured-headline">
        <a href="${featuredUrl}">${featured.title}</a>
      </h1>
      <p class="featured-summary">${featured.summary}</p>
      <div class="featured-footer">
        <div class="article-meta">
          <span>By <strong>${featured.author}</strong></span>
          <span>&bull;</span>
          <span>${featured.publishedAt}</span>
        </div>
        <a href="${featuredUrl}" class="read-full-link">Read Full Story &rarr;</a>
      </div>
    `;

    // Trending Stories (1 to 5)
    if (trendingContainer) {
      const trending = NEWS_ARTICLES.filter((a) => a.trendingRank !== null).sort(
        (a, b) => a.trendingRank - b.trendingRank
      );
      trendingContainer.innerHTML = trending
        .map(
          (item) => `
          <li class="trending-item">
            <span class="trending-rank">0${item.trendingRank}</span>
            <div>
              <span class="category-tag">${item.category}</span>
              <a href="article.html?id=${encodeURIComponent(item.id)}" class="trending-title">${item.title}</a>
              <span class="article-meta">${item.publishedAt.split("•")[0].trim()}</span>
            </div>
          </li>
        `
        )
        .join("");
    }

    // Latest News Grid (6 most recent non-featured stories)
    if (latestContainer) {
      const latest = sortArticles(
        NEWS_ARTICLES.filter((a) => a.id !== featured.id),
        "latest"
      ).slice(0, 6);
      latestContainer.innerHTML = latest.map(createArticleCardHTML).join("");
    }

    // Category Strip with Live Counts
    if (categoryStrip && typeof NEWS_CATEGORIES !== "undefined") {
      categoryStrip.innerHTML = NEWS_CATEGORIES.map((cat) => {
        const count = NEWS_ARTICLES.filter((a) => a.category === cat).length;
        return `
          <a href="news.html?category=${encodeURIComponent(cat)}" class="category-box">
            <span class="category-box-name">${cat}</span>
            <span class="category-box-count">${count} ${count === 1 ? "Report" : "Reports"} &rarr;</span>
          </a>
        `;
      }).join("");
    }
  }

  /* ------------------------------------------------------------------------
     5. News Listing Page (news.html): Search, Filter, Sort, Pagination
     ------------------------------------------------------------------------ */
  function initNewsListingPage() {
    const grid = document.getElementById("news-listing-grid");
    if (!grid || typeof NEWS_ARTICLES === "undefined") return;

    const searchInput = document.getElementById("news-search-input");
    const sortSelect = document.getElementById("news-sort-select");
    const pillsContainer = document.getElementById("category-filter-pills");
    const resultsSummary = document.getElementById("results-summary");
    const paginationEl = document.getElementById("pagination-controls");

    let activeCategory = getQueryParam("category") || "All";
    let searchQuery = getQueryParam("q") || "";
    let sortOrder = "latest";
    let currentPage = 1;

    if (searchInput && searchQuery) {
      searchInput.value = searchQuery;
    }

    // Render Category Pills
    if (pillsContainer) {
      const allCats = ["All", ...NEWS_CATEGORIES];
      pillsContainer.innerHTML = allCats
        .map(
          (cat) => `
          <button type="button" class="filter-pill ${cat === activeCategory ? "active" : ""}" data-category="${cat}">
            ${cat}
          </button>
        `
        )
        .join("");

      pillsContainer.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-pill");
        if (!btn) return;
        activeCategory = btn.dataset.category;
        currentPage = 1;
        pillsContainer.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        renderNewsList();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchQuery = searchInput.value.trim();
        currentPage = 1;
        renderNewsList();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        sortOrder = sortSelect.value;
        currentPage = 1;
        renderNewsList();
      });
    }

    function renderNewsList() {
      const qLower = searchQuery.toLowerCase();
      let filtered = NEWS_ARTICLES.filter((article) => {
        const matchesCat = activeCategory === "All" || article.category.toLowerCase() === activeCategory.toLowerCase();
        const matchesSearch =
          !qLower ||
          article.title.toLowerCase().includes(qLower) ||
          article.summary.toLowerCase().includes(qLower) ||
          article.author.toLowerCase().includes(qLower) ||
          article.category.toLowerCase().includes(qLower);
        return matchesCat && matchesSearch;
      });

      filtered = sortArticles(filtered, sortOrder);

      const totalItems = filtered.length;
      const totalPages = Math.max(1, Math.ceil(totalItems / ARTICLES_PER_PAGE));
      if (currentPage > totalPages) currentPage = totalPages;

      const startIdx = (currentPage - 1) * ARTICLES_PER_PAGE;
      const pageItems = filtered.slice(startIdx, startIdx + ARTICLES_PER_PAGE);

      if (resultsSummary) {
        const catText = activeCategory === "All" ? "all categories" : activeCategory;
        const queryText = searchQuery ? ` matching "${searchQuery}"` : "";
        resultsSummary.textContent = `Showing ${pageItems.length} of ${totalItems} articles in ${catText}${queryText}.`;
      }

      if (pageItems.length === 0) {
        grid.innerHTML = `
          <div style="grid-column: 1 / -1; padding: 40px 24px; background: var(--bg-surface); border: 1px solid var(--border-light); text-align: center;">
            <h3 style="font-family: var(--font-serif); color: var(--bg-navy); margin-bottom: 8px;">No matching articles found</h3>
            <p style="color: var(--text-secondary); margin-bottom: 16px;">Try clearing your search term or selecting another news category.</p>
            <button type="button" id="reset-filters-btn" class="btn-primary">Reset All Filters</button>
          </div>
        `;
        const resetBtn = document.getElementById("reset-filters-btn");
        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            activeCategory = "All";
            searchQuery = "";
            if (searchInput) searchInput.value = "";
            if (pillsContainer) {
              pillsContainer.querySelectorAll(".filter-pill").forEach((p) => {
                p.classList.toggle("active", p.dataset.category === "All");
              });
            }
            renderNewsList();
          });
        }
      } else {
        grid.innerHTML = pageItems.map(createArticleCardHTML).join("");
      }

      renderPagination(totalPages);
    }

    function renderPagination(totalPages) {
      if (!paginationEl) return;
      if (totalPages <= 1) {
        paginationEl.innerHTML = "";
        return;
      }

      let html = `<button type="button" class="page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? "disabled" : ""}>&larr; Prev</button>`;
      for (let i = 1; i <= totalPages; i++) {
        html += `<button type="button" class="page-btn ${i === currentPage ? "active" : ""}" data-page="${i}">${i}</button>`;
      }
      html += `<button type="button" class="page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? "disabled" : ""}>Next &rarr;</button>`;

      paginationEl.innerHTML = html;
      paginationEl.querySelectorAll(".page-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetPage = Number(btn.dataset.page);
          if (targetPage >= 1 && targetPage <= totalPages && targetPage !== currentPage) {
            currentPage = targetPage;
            renderNewsList();
            window.scrollTo({ top: 180, behavior: "smooth" });
          }
        });
      });
    }

    renderNewsList();
  }

  /* ------------------------------------------------------------------------
     6. Article Details Page (article.html)
     ------------------------------------------------------------------------ */
  function initArticleDetailPage() {
    const container = document.getElementById("article-detail-container");
    const relatedGrid = document.getElementById("related-articles-grid");
    if (!container || typeof NEWS_ARTICLES === "undefined") return;

    const id = getQueryParam("id");
    const article = NEWS_ARTICLES.find((a) => a.id === id) || NEWS_ARTICLES[0];

    document.title = `${article.title} — NEWS PORTAL`;

    container.innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="index.html">Home</a>
        <span>/</span>
        <a href="news.html?category=${encodeURIComponent(article.category)}">${article.category}</a>
        <span>/</span>
        <span>Article</span>
      </nav>

      <span class="category-tag">${article.category}</span>
      <h1 class="article-detail-title">${article.title}</h1>
      <p class="article-detail-subtitle">${article.subtitle}</p>

      <div class="article-byline-bar">
        <div class="author-info">
          <span class="author-name">By ${article.author}</span>
          <span style="color: var(--text-muted);"> (${article.authorRole})</span>
          <div class="article-meta" style="margin-top: 4px;">
            <span>Published ${article.publishedAt}</span>
            <span>&bull;</span>
            <span>${article.readTime}</span>
          </div>
        </div>
        <div class="share-actions">
          <button type="button" class="share-btn" id="copy-link-btn">Copy Link</button>
          <a class="share-btn" href="mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(window.location.href)}">Email</a>
        </div>
      </div>

      <figure class="article-hero-figure">
        <img src="${article.image}" alt="${article.imageAlt}">
        <figcaption>${article.caption}</figcaption>
      </figure>

      <div class="article-body">
        ${article.content.map((para) => `<p>${para}</p>`).join("")}
      </div>

      <div class="article-back-wrap">
        <a href="news.html" class="btn-outline">&larr; Back to All News</a>
      </div>
    `;

    const copyBtn = document.getElementById("copy-link-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(window.location.href).catch(() => {});
        }
        copyBtn.textContent = "Link Copied";
        setTimeout(() => {
          copyBtn.textContent = "Copy Link";
        }, 2000);
      });
    }

    if (relatedGrid) {
      const sameCategory = NEWS_ARTICLES.filter(
        (a) => a.id !== article.id && a.category === article.category
      );
      const fallback = NEWS_ARTICLES.filter(
        (a) => a.id !== article.id && a.category !== article.category
      );
      const related = [...sameCategory, ...fallback].slice(0, 3);
      relatedGrid.innerHTML = related.map(createArticleCardHTML).join("");
    }
  }

  /* ------------------------------------------------------------------------
     7. Contact Form Validation (contact.html)
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const subjectSelect = document.getElementById("contact-subject");
    const messageInput = document.getElementById("contact-message");
    const successBanner = document.getElementById("contact-success-banner");

    const nameError = document.getElementById("error-name");
    const emailError = document.getElementById("error-email");
    const subjectError = document.getElementById("error-subject");
    const messageError = document.getElementById("error-message");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // Reset errors
      [nameError, emailError, subjectError, messageError].forEach((el) => {
        if (el) el.textContent = "";
      });
      if (successBanner) successBanner.classList.remove("success");

      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        if (nameError) nameError.textContent = "Please enter your full name (at least 2 characters).";
        isValid = false;
      }

      if (!emailRegex.test(emailInput.value.trim())) {
        if (emailError) emailError.textContent = "Please enter a valid email address.";
        isValid = false;
      }

      if (!subjectSelect.value) {
        if (subjectError) subjectError.textContent = "Please select an inquiry subject.";
        isValid = false;
      }

      if (!messageInput.value.trim() || messageInput.value.trim().length < 15) {
        if (messageError) messageError.textContent = "Please enter a detailed message (minimum 15 characters).";
        isValid = false;
      }

      if (isValid) {
        if (successBanner) {
          successBanner.textContent = `Thank you, ${nameInput.value.trim()}. Your message regarding "${subjectSelect.options[subjectSelect.selectedIndex].text}" has been logged by our editorial desk.`;
          successBanner.classList.add("success");
        }
        form.reset();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap on DOMContentLoaded
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initGlobalShell();
    initBreakingTicker();
    initNewsletterForm();
    initHomePage();
    initNewsListingPage();
    initArticleDetailPage();
    initContactForm();
  });
})();

