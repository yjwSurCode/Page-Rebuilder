<template>
  <div class="page">

    <!-- ── Navbar ── -->
    <header class="navbar">
      <nav class="nav-links">
        <a v-for="link in nav.links" :key="link.label" href="#" class="nav-link">
          {{ link.label }}
        </a>
      </nav>

      <a href="#" class="nav-logo">{{ nav.logo }}</a>

      <div class="nav-right">
        <a href="#" class="btn-auth">{{ nav.authLabel }}</a>
      </div>
    </header>

    <!-- ── Hero ── -->
    <section class="hero" :style="{ backgroundImage: `url(${heroImage})` }">
      <div class="hero-inner">
        <div class="hero-text">
          <h1 class="hero-title">{{ hero.title }}</h1>
          <p class="hero-tagline">{{ hero.tagline }}</p>
        </div>
        <div class="hero-search">
          <input
            v-model="searchQuery"
            type="search"
            :placeholder="hero.searchPlaceholder"
            class="search-input"
          />
          <button class="search-btn" aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="8" cy="8" r="6" stroke="#555" stroke-width="1.6"/>
              <path d="M13 13l3.5 3.5" stroke="#555" stroke-width="1.6" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>

    <!-- ── Section 1: Musicology from Ancient to Modern ── -->
    <section class="section about-section">
      <div class="container about-grid">
        <div class="about-left">
          <h2 class="section-title">{{ about.title }}</h2>
          <p class="about-desc">{{ about.description }}</p>
          <a href="#" class="btn-outline">{{ about.btnLabel }}</a>
        </div>
        <div class="about-right">
          <div class="char-grid">
            <div
              v-for="item in about.charItems"
              :key="item.char"
              class="char-item"
              :class="{ 'char-large': item.large }"
            >
              <span class="char">{{ item.char }}</span>
              <span class="char-label">{{ item.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Section 2: 400+ Terms ── -->
    <section class="section terms-section">
      <div class="container terms-grid">
        <div class="terms-left">
          <div class="book-stack">
            <div
              v-for="book in terms.books"
              :key="book.title"
              class="book-cover"
              :style="{ background: book.bg, transform: book.transform }"
            >
              <span class="book-title-text">{{ book.title }}</span>
            </div>
          </div>
        </div>
        <div class="terms-right">
          <h2 class="terms-count">{{ terms.count }}</h2>
          <p class="terms-desc">{{ terms.description }}</p>
        </div>
      </div>
    </section>

    <!-- ── Section 3: Field Study ── -->
    <section class="section field-section">
      <div class="container field-grid">
        <div class="field-left">
          <h2 class="section-title">{{ fieldStudy.title }}</h2>
          <p
            v-for="(para, i) in fieldStudy.paragraphs"
            :key="i"
            class="field-para"
          >
            {{ para }}
          </p>
        </div>
        <div class="field-right">
          <figure class="field-figure">
            <div class="field-photo">
              <div class="photo-placeholder">
                <span class="photo-icon">🎭</span>
              </div>
            </div>
            <figcaption class="field-caption">
              <span
                v-for="(line, i) in fieldStudy.captionLines"
                :key="i"
                class="caption-line"
              >{{ line }}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- ── Footer ── -->
    <footer class="footer">
      <p class="footer-name">{{ footer.name }}</p>
      <p class="footer-copy">{{ footer.copyright }}</p>
    </footer>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import heroImage from '@assets/image_1774491939227.png'

// ── Nav ────────────────────────────────────────────────────────────
const nav = {
  links: [
    { label: 'Home' },
    { label: 'About' },
    { label: 'Glossary' },
  ],
  logo: '樂',
  authLabel: 'Sign up / Log in',
}

// ── Hero ───────────────────────────────────────────────────────────
const searchQuery = ref('')
const hero = {
  title: 'Chinese Musicology Dictionary',
  tagline: 'connect · empower · inherit',
  searchPlaceholder: 'Search in Pinyin or Chinese',
}

// ── About Section ──────────────────────────────────────────────────
const about = {
  title: 'Musicology from\nAncient to modern',
  description:
    'The Chinese Musicology Dictionary covers terms from Chinese ancient music theory, including modality, tonality, musical temperament, music notation, to modern music genres, such as Chinese opera. All the music terms are systematically classifies into corresponding categories for better understanding.',
  btnLabel: 'view the glossary',
  charItems: [
    { char: '律', label: 'study of Lyu (musical temperament)', large: false },
    { char: '樂', label: 'Study of Yue', large: true },
    { char: '總', label: 'General Concept', large: false },
    { char: '譜', label: 'Music Notation', large: true },
  ],
}

// ── Terms Section ──────────────────────────────────────────────────
const terms = {
  count: '400+ terms',
  description:
    'All the translations are edited based on the Chinese Music Dictionary and billingual Chinese musicology journals, and proofread by the academic advisors. Welcome to contact us, give us advise to improve on our translation.',
  books: [
    { title: '中国音乐词典', bg: '#e8e0d4', transform: 'rotate(-4deg) translateX(-10px)' },
    { title: '中国音乐词典', bg: '#d0c8bc', transform: 'rotate(2deg)' },
  ],
}

// ── Field Study ────────────────────────────────────────────────────
const fieldStudy = {
  title: 'Field Study: Audio and Visual\nMaterials',
  paragraphs: [
    'In the past few years, our editor teams went on ethnomusicology field studies in China, and collected numerous visual and audio materials to better illustrate the Chinese musicology terms.',
    'Starting from 2020, we have visited Zhao Zhou and Yun Nan, collected Naxi minority music and Hebei Bangzi, a genre of Chinese opera. Hopefully, we will resume our field study after the pandemic.',
  ],
  captionLines: [
    'Hebei Bangzi (Chinese Opera)',
    '| field study in 2021 July',
  ],
}

// ── Footer ─────────────────────────────────────────────────────────
const footer = {
  name: 'Chinese Musicology Dictionary',
  copyright: '2020-2021 ©',
}
</script>

<style scoped>
/* ── CSS Custom Properties ── */
.page {
  --color-text: #1a1a1a;
  --color-muted: #555555;
  --color-light: #888888;
  --color-bg: #ffffff;
  --color-footer-bg: #efefef;
  --color-border: #cccccc;
  --font-serif: 'Georgia', 'Times New Roman', serif;
  --font-sans: 'Helvetica Neue', Arial, sans-serif;
  --max-w: 760px;
  --section-py: 64px;
}

/* ── Reset ── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
a { text-decoration: none; color: inherit; }
img { max-width: 100%; display: block; }

.page {
  font-family: var(--font-sans);
  color: var(--color-text);
  background: var(--color-bg);
  min-height: 100vh;
}

/* ── Navbar ── */
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 40px;
  background: var(--color-bg);
  border-bottom: 1px solid transparent;
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255,255,255,0.96);
  backdrop-filter: blur(4px);
}

.nav-links {
  display: flex;
  gap: 28px;
  align-items: center;
}
.nav-link {
  font-size: 14px;
  color: var(--color-text);
  font-family: var(--font-sans);
  letter-spacing: 0.01em;
}
.nav-link:hover { text-decoration: underline; }

.nav-logo {
  font-family: var(--font-serif);
  font-size: 32px;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}

.nav-right { display: flex; align-items: center; }

.btn-auth {
  background: var(--color-text);
  color: #ffffff;
  font-size: 13px;
  padding: 8px 16px;
  border-radius: 2px;
  letter-spacing: 0.02em;
  transition: opacity 0.15s;
}
.btn-auth:hover { opacity: 0.8; }

/* ── Hero ── */
.hero {
  width: 100%;
  min-height: 280px;
  background-size: cover;
  background-position: center top;
  background-color: #d4cec8;
  position: relative;
  display: flex;
  align-items: flex-end;
}

.hero-inner {
  width: 100%;
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 32px 40px 28px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.hero-text { flex: 1; min-width: 0; }

.hero-title {
  font-family: var(--font-serif);
  font-size: clamp(22px, 4vw, 34px);
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.2;
  margin-bottom: 8px;
  word-break: break-word;
  text-shadow: 0 1px 6px rgba(255,255,255,0.8);
}

.hero-tagline {
  font-size: 14px;
  font-style: italic;
  color: var(--color-text);
  letter-spacing: 0.04em;
  text-shadow: 0 1px 4px rgba(255,255,255,0.7);
}

.hero-search {
  display: flex;
  align-items: center;
  background: rgba(255,255,255,0.92);
  border: 1px solid var(--color-border);
  border-radius: 2px;
  overflow: hidden;
  min-width: 220px;
  max-width: 280px;
  flex-shrink: 0;
  box-shadow: 0 1px 4px rgba(0,0,0,0.1);
}
.search-input {
  flex: 1;
  border: none;
  outline: none;
  padding: 10px 12px;
  font-size: 13px;
  color: var(--color-text);
  background: transparent;
  font-family: var(--font-sans);
  min-width: 0;
}
.search-input::placeholder { color: #aaa; }
.search-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.7;
  transition: opacity 0.15s;
}
.search-btn:hover { opacity: 1; }

/* ── Section Common ── */
.section {
  padding: var(--section-py) 40px;
}
.container {
  max-width: var(--max-w);
  margin: 0 auto;
  width: 100%;
}
.section-title {
  font-family: var(--font-serif);
  font-size: clamp(18px, 3vw, 26px);
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.35;
  margin-bottom: 20px;
  white-space: pre-line;
}

/* ── About Section ── */
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: start;
}
.about-left { display: flex; flex-direction: column; gap: 20px; }
.about-desc {
  font-size: 13.5px;
  color: var(--color-muted);
  line-height: 1.7;
  word-break: break-word;
}
.btn-outline {
  display: inline-block;
  border: 1.5px solid var(--color-text);
  color: var(--color-text);
  font-size: 13px;
  padding: 10px 22px;
  background: transparent;
  cursor: pointer;
  letter-spacing: 0.02em;
  align-self: flex-start;
  transition: background 0.15s, color 0.15s;
}
.btn-outline:hover { background: var(--color-text); color: #fff; }

.about-right { }
.char-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
}
.char-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 12px 16px;
  border: 0.5px solid #e0e0e0;
}
.char {
  font-family: var(--font-serif);
  font-size: clamp(36px, 6vw, 64px);
  font-weight: 700;
  color: var(--color-text);
  line-height: 1;
  margin-bottom: 4px;
}
.char-large .char {
  font-size: clamp(40px, 7vw, 72px);
}
.char-label {
  font-size: 11px;
  color: var(--color-muted);
  line-height: 1.4;
  word-break: break-word;
}

/* ── Terms Section ── */
.terms-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
}
.terms-left {
  display: flex;
  align-items: center;
  justify-content: center;
}
.book-stack {
  position: relative;
  width: 160px;
  height: 220px;
}
.book-cover {
  position: absolute;
  width: 130px;
  height: 190px;
  border-radius: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 16px rgba(0,0,0,0.15);
  padding: 12px;
  left: 0;
  top: 10px;
}
.book-title-text {
  font-family: var(--font-serif);
  font-size: 13px;
  color: #333;
  writing-mode: vertical-rl;
  text-orientation: mixed;
  letter-spacing: 0.08em;
}
.terms-right { }
.terms-count {
  font-family: var(--font-serif);
  font-size: clamp(22px, 4vw, 32px);
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 16px;
}
.terms-desc {
  font-size: 13.5px;
  color: var(--color-muted);
  line-height: 1.7;
  word-break: break-word;
}

/* ── Field Study ── */
.field-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: start;
}
.field-left { display: flex; flex-direction: column; gap: 16px; }
.field-para {
  font-size: 13.5px;
  color: var(--color-muted);
  line-height: 1.75;
  word-break: break-word;
}
.field-right { display: flex; justify-content: flex-end; }
.field-figure { display: flex; flex-direction: column; gap: 8px; }
.field-photo {
  width: 100%;
  max-width: 260px;
  aspect-ratio: 4 / 3;
  border: 1px solid #ddd;
  overflow: hidden;
  background: #c8c0b8;
}
.photo-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #b0a89a, #c8c0b8);
  min-height: 180px;
}
.photo-icon { font-size: 48px; opacity: 0.6; }
.field-caption {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.caption-line {
  font-size: 12px;
  color: var(--color-muted);
  font-style: italic;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ── Footer ── */
.footer {
  background: var(--color-footer-bg);
  padding: 32px 40px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.footer-name {
  font-family: var(--font-serif);
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text);
}
.footer-copy {
  font-size: 12px;
  color: var(--color-muted);
}

/* ── Responsive ── */
@media (max-width: 680px) {
  .navbar { padding: 14px 20px; }
  .nav-logo { font-size: 26px; }
  .section { padding: 40px 20px; }
  .hero-inner { padding: 24px 20px 20px; flex-direction: column; align-items: flex-start; }
  .hero-search { max-width: 100%; width: 100%; }
  .about-grid,
  .terms-grid,
  .field-grid { grid-template-columns: 1fr; gap: 32px; }
  .char-grid { grid-template-columns: 1fr 1fr; }
  .field-right { justify-content: flex-start; }
  .field-photo { max-width: 100%; }
  .footer { padding: 24px 20px; }
  .nav-links { gap: 16px; }
}

@media (max-width: 420px) {
  .nav-links { gap: 10px; }
  .nav-link { font-size: 12px; }
  .btn-auth { font-size: 11px; padding: 6px 10px; }
}
</style>

<!-- Self-Check Report
✅ All static text extracted to reactive variables (nav, hero, about, terms, fieldStudy, footer)
✅ Lists use v-for with :key (nav links, char items, books, paragraphs, caption lines)
✅ Layout is responsive (CSS Grid with single-column fallback at 680px, flex-wrap on hero)
✅ Text overflow handled (word-break: break-word on descriptions, ellipsis on captions)
✅ No unintended scroll or fixed-position overlap (sticky navbar with backdrop-filter)
✅ Full SFC: <template> + <script setup lang="ts"> + <style scoped>
✅ Hero uses attached image via @assets alias import
✅ Design fidelity: serif font hierarchy, near-black color palette, sparse minimal aesthetic
✅ CSS custom properties for repeated values
⚠️ Book and field study photo use styled placeholders (original images not provided)
⚠️ Figma URL referenced but final output based on provided screenshot for pixel accuracy
-->
