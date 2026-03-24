<template>
  <div class="page">
    <!-- Banner -->
    <div class="banner">
      <span>{{ banner.text }}</span>
      <a href="#" class="banner-link">{{ banner.linkText }}</a>
    </div>

    <!-- Navbar -->
    <nav class="navbar">
      <div class="nav-left">
        <!-- Logo -->
        <a href="#" class="logo">
          <svg width="26" height="30" viewBox="0 0 26 30" fill="none">
            <rect x="0" y="0" width="11" height="11" rx="2" fill="#F26207" />
            <rect x="13" y="0" width="11" height="11" rx="2" fill="#F26207" />
            <rect x="0" y="13" width="11" height="11" rx="2" fill="#F26207" />
            <rect x="13" y="13" width="11" height="4" rx="2" fill="#F26207" />
            <rect x="13" y="21" width="11" height="4" rx="2" fill="#F26207" />
          </svg>
          <span class="logo-text">{{ brand.name }}</span>
        </a>

        <!-- Desktop Nav Links -->
        <div class="nav-links desktop-only">
          <a v-for="item in navItems" :key="item.label" href="#" class="nav-item">
            {{ item.label }}
            <svg v-if="item.hasDropdown" width="12" height="12" viewBox="0 0 12 12" fill="none" class="chevron">
              <path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>

        <!-- Agent badge -->
        <div class="agent-badge desktop-only">
          <span>{{ agentBadge.label }}</span>
          <span class="agent-count">{{ agentBadge.count }}</span>
        </div>
      </div>

      <!-- Right: auth -->
      <div class="nav-right desktop-only">
        <a v-for="link in authLinks" :key="link.label" href="#"
          :class="['auth-link', link.variant]">
          {{ link.label }}
        </a>
      </div>

      <!-- Mobile menu toggle -->
      <button class="mobile-menu-btn mobile-only" @click="mobileMenuOpen = !mobileMenuOpen">
        <svg v-if="!mobileMenuOpen" width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M3 6h16M3 11h16M3 16h16" stroke="#374151" stroke-width="2" stroke-linecap="round" />
        </svg>
        <svg v-else width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M5 5l12 12M17 5L5 17" stroke="#374151" stroke-width="2" stroke-linecap="round" />
        </svg>
      </button>
    </nav>

    <!-- Mobile dropdown menu -->
    <div v-if="mobileMenuOpen" class="mobile-menu mobile-only">
      <a v-for="item in navItems" :key="item.label" href="#" class="mobile-nav-item">{{ item.label }}</a>
      <div class="mobile-menu-divider"></div>
      <a v-for="link in authLinks" :key="link.label" href="#" class="mobile-nav-item">{{ link.label }}</a>
    </div>

    <!-- Hero Section -->
    <main class="hero">
      <h1 class="hero-title">{{ hero.title }}</h1>
      <p class="hero-subtitle">{{ hero.subtitle }}</p>

      <!-- Prompt Box -->
      <div class="prompt-box">
        <textarea
          v-model="promptText"
          :placeholder="promptConfig.placeholder"
          class="prompt-input"
          rows="2"
        />
        <div class="prompt-footer">
          <div class="prompt-footer-left">
            <button class="add-btn" aria-label="Add">+</button>
            <div class="tag">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="6" stroke="#3730a3" stroke-width="1.2" />
                <ellipse cx="7" cy="7" rx="2.5" ry="6" stroke="#3730a3" stroke-width="1.2" />
                <line x1="1" y1="7" x2="13" y2="7" stroke="#3730a3" stroke-width="1.2" />
              </svg>
              <span>{{ selectedCategory }}</span>
              <button class="tag-remove" @click="selectedCategory = ''">×</button>
            </div>
          </div>
          <button class="submit-btn" :disabled="!promptText.trim()">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Category Pills -->
      <div class="categories">
        <button class="cat-arrow" @click="scrollCats(-1)">‹</button>
        <div class="cat-list">
          <button
            v-for="cat in categories"
            :key="cat.label"
            class="cat-item"
            :class="{ active: selectedCategory === cat.label }"
            @click="selectedCategory = cat.label"
          >
            <div class="cat-icon" v-html="cat.svg"></div>
            <span class="cat-label">{{ cat.label }}</span>
          </button>
        </div>
        <button class="cat-arrow" @click="scrollCats(1)">›</button>
      </div>

      <!-- Example Prompts -->
      <div class="examples">
        <p class="examples-title">{{ promptConfig.examplesLabel }}</p>
        <div class="example-chips">
          <button
            v-for="example in promptConfig.examples"
            :key="example"
            class="chip"
            @click="promptText = example"
          >
            {{ example }}
          </button>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

// ─── Data / Copy ────────────────────────────────────────────────────────────

const brand = {
  name: "Replit",
};

const banner = {
  text: "Limited time: Get a free month of Replit Core when you invite a friend. ",
  linkText: "Claim now",
};

const navItems = [
  { label: "Products", hasDropdown: true },
  { label: "For Work", hasDropdown: true },
  { label: "Resources", hasDropdown: true },
  { label: "Pricing", hasDropdown: false },
  { label: "Careers", hasDropdown: false },
];

const agentBadge = {
  label: "Agent",
  count: 4,
};

const authLinks = [
  { label: "Contact sales", variant: "plain" },
  { label: "Log in", variant: "plain" },
  { label: "Create account", variant: "outline" },
];

const hero = {
  title: "What will you build?",
  subtitle: "Turn ideas into apps in minutes — no coding needed",
};

const promptConfig = {
  placeholder: "Describe your idea, Agent will bring it to life...",
  examplesLabel: "Try an example prompt",
  examples: [
    "B2B project management app",
    "Freelance client portal",
    "AI sales assistant",
  ],
};

const categories = [
  {
    label: "Website",
    svg: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="2" y="4" width="18" height="14" rx="2.5" stroke="#374151" stroke-width="1.5"/><line x1="2" y1="8" x2="20" y2="8" stroke="#374151" stroke-width="1.5"/><circle cx="5" cy="6" r="0.8" fill="#374151"/><circle cx="8" cy="6" r="0.8" fill="#374151"/></svg>`,
  },
  {
    label: "Mobile",
    svg: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="6" y="2" width="10" height="18" rx="2.5" stroke="#374151" stroke-width="1.5"/><circle cx="11" cy="17" r="1" fill="#374151"/><line x1="9" y1="5" x2="13" y2="5" stroke="#374151" stroke-width="1.2" stroke-linecap="round"/></svg>`,
  },
  {
    label: "Design",
    svg: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="7.5" cy="7.5" r="3.5" stroke="#374151" stroke-width="1.5"/><circle cx="14.5" cy="7.5" r="3.5" stroke="#374151" stroke-width="1.5"/><circle cx="11" cy="14" r="3.5" stroke="#374151" stroke-width="1.5"/></svg>`,
  },
  {
    label: "Slides",
    svg: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="2" y="4" width="18" height="14" rx="2.5" stroke="#374151" stroke-width="1.5"/><path d="M9.5 8.5l4 2.5-4 2.5V8.5z" fill="#374151"/></svg>`,
  },
  {
    label: "Animation",
    svg: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="11" cy="11" r="8" stroke="#374151" stroke-width="1.5"/><circle cx="11" cy="11" r="3" stroke="#374151" stroke-width="1.5"/><line x1="11" y1="3" x2="11" y2="1" stroke="#374151" stroke-width="1.5" stroke-linecap="round"/><line x1="11" y1="21" x2="11" y2="19" stroke="#374151" stroke-width="1.5" stroke-linecap="round"/><line x1="19" y1="11" x2="21" y2="11" stroke="#374151" stroke-width="1.5" stroke-linecap="round"/><line x1="1" y1="11" x2="3" y2="11" stroke="#374151" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  },
];

// ─── State ───────────────────────────────────────────────────────────────────

const promptText = ref("");
const selectedCategory = ref("Website");
const mobileMenuOpen = ref(false);

function scrollCats(dir: number) {
  const idx = categories.findIndex((c) => c.label === selectedCategory.value);
  const next = (idx + dir + categories.length) % categories.length;
  selectedCategory.value = categories[next].label;
}
</script>

<style scoped>
/* ─── Base ─────────────────────────────────────────────────────────────────── */
.page {
  min-height: 100vh;
  background: #f5f0eb;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  color: #111827;
}

/* ─── Banner ─────────────────────────────────────────────────────────────────── */
.banner {
  background: #e8eef7;
  padding: 10px 16px;
  text-align: center;
  font-size: 13px;
  color: #374151;
  line-height: 1.5;
}
.banner-link {
  color: #1a56db;
  font-weight: 600;
  text-decoration: none;
  margin-left: 2px;
}
.banner-link:hover { text-decoration: underline; }

/* ─── Navbar ─────────────────────────────────────────────────────────────────── */
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  height: 60px;
  background: #f5f0eb;
}
.nav-left {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: nowrap;
  min-width: 0;
}
.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  flex-shrink: 0;
}
.logo-text {
  font-size: 18px;
  font-weight: 700;
  color: #111827;
}
.nav-links {
  display: flex;
  align-items: center;
  gap: 16px;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  color: #374151;
  text-decoration: none;
  font-weight: 500;
  white-space: nowrap;
}
.nav-item:hover { color: #111827; }
.chevron { opacity: 0.6; }
.agent-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #F26207;
  color: white;
  border-radius: 20px;
  padding: 5px 12px;
  font-size: 13px;
  font-weight: 600;
  flex-shrink: 0;
}
.agent-count {
  background: rgba(255,255,255,0.25);
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
}
.nav-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}
.auth-link {
  font-size: 14px;
  color: #374151;
  text-decoration: none;
  font-weight: 500;
  white-space: nowrap;
}
.auth-link.outline {
  padding: 7px 14px;
  border: 1.5px solid #d1d5db;
  border-radius: 8px;
  color: #111827;
}
.auth-link.outline:hover { background: rgba(0,0,0,0.04); }

/* Mobile menu button */
.mobile-menu-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
}
.mobile-menu {
  background: #f5f0eb;
  border-top: 1px solid #e5e7eb;
  padding: 8px 0 12px;
  display: flex;
  flex-direction: column;
}
.mobile-nav-item {
  display: block;
  padding: 10px 24px;
  font-size: 15px;
  color: #374151;
  text-decoration: none;
  font-weight: 500;
}
.mobile-nav-item:hover { background: rgba(0,0,0,0.04); }
.mobile-menu-divider {
  height: 1px;
  background: #e5e7eb;
  margin: 6px 0;
}

/* ─── Responsive visibility ──────────────────────────────────────────────────── */
.desktop-only { display: flex; }
.mobile-only { display: none; }

@media (max-width: 768px) {
  .desktop-only { display: none !important; }
  .mobile-only { display: flex !important; }
  .navbar { padding: 0 16px; }
}

/* ─── Hero ────────────────────────────────────────────────────────────────────── */
.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 72px 16px 60px;
  text-align: center;
}
.hero-title {
  font-size: clamp(36px, 6vw, 72px);
  font-weight: 700;
  color: #111827;
  margin: 0 0 16px;
  letter-spacing: -1.5px;
  line-height: 1.08;
}
.hero-subtitle {
  font-size: 16px;
  color: #6b7280;
  margin: 0 0 36px;
  max-width: 400px;
}

/* ─── Prompt Box ─────────────────────────────────────────────────────────────── */
.prompt-box {
  width: 100%;
  max-width: 520px;
  background: white;
  border: 1.5px solid #f9a8d4;
  border-radius: 16px;
  padding: 14px 16px;
  box-shadow: 0 1px 8px rgba(0,0,0,0.06);
}
.prompt-input {
  width: 100%;
  background: transparent;
  border: none;
  outline: none;
  font-size: 15px;
  color: #374151;
  resize: none;
  font-family: inherit;
  line-height: 1.55;
  min-height: 42px;
  box-sizing: border-box;
}
.prompt-input::placeholder { color: #9ca3af; }
.prompt-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
  gap: 8px;
}
.prompt-footer-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.add-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 20px;
  color: #9ca3af;
  line-height: 1;
  padding: 0 4px;
}
.add-btn:hover { color: #374151; }
.tag {
  display: flex;
  align-items: center;
  gap: 5px;
  background: #e0e7ff;
  border-radius: 20px;
  padding: 4px 10px;
  font-size: 13px;
  color: #3730a3;
  font-weight: 500;
}
.tag-remove {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  color: #3730a3;
  padding: 0;
  line-height: 1;
  margin-left: 2px;
}
.submit-btn {
  width: 36px;
  height: 36px;
  background: #F26207;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.15s;
}
.submit-btn:disabled { background: #fbbf7a; cursor: default; }
.submit-btn:not(:disabled):hover { background: #d95400; }

/* ─── Categories ─────────────────────────────────────────────────────────────── */
.categories {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 28px;
  max-width: 100%;
  overflow: hidden;
}
.cat-arrow {
  background: none;
  border: none;
  cursor: pointer;
  color: #9ca3af;
  font-size: 20px;
  padding: 4px 8px;
  line-height: 1;
  flex-shrink: 0;
}
.cat-arrow:hover { color: #374151; }
.cat-list {
  display: flex;
  align-items: center;
  gap: 8px;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
  padding: 2px 0;
}
.cat-list::-webkit-scrollbar { display: none; }
.cat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 6px 10px;
  border-radius: 12px;
  flex-shrink: 0;
  transition: background 0.1s;
}
.cat-item:hover { background: rgba(0,0,0,0.04); }
.cat-icon {
  width: 46px;
  height: 46px;
  background: white;
  border: 1.5px solid #e5e7eb;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.15s, box-shadow 0.15s;
}
.cat-item.active .cat-icon {
  border-color: #d1d5db;
  box-shadow: 0 1px 6px rgba(0,0,0,0.10);
}
.cat-label {
  font-size: 12px;
  color: #374151;
  font-weight: 500;
}

/* ─── Example prompts ────────────────────────────────────────────────────────── */
.examples {
  margin-top: 24px;
}
.examples-title {
  font-size: 13px;
  color: #9ca3af;
  margin: 0 0 12px;
}
.example-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}
.chip {
  background: white;
  border: 1.5px solid #e5e7eb;
  border-radius: 20px;
  padding: 6px 16px;
  font-size: 13px;
  color: #374151;
  cursor: pointer;
  font-weight: 500;
  font-family: inherit;
  transition: border-color 0.15s, background 0.15s;
}
.chip:hover {
  border-color: #c7c8ca;
  background: #fafafa;
}

/* ─── Responsive tweaks ──────────────────────────────────────────────────────── */
@media (max-width: 600px) {
  .hero { padding: 48px 16px 48px; }
  .hero-title { letter-spacing: -1px; }
  .hero-subtitle { font-size: 15px; }
  .prompt-box { border-radius: 14px; }
  .cat-icon { width: 42px; height: 42px; border-radius: 10px; }
  .cat-item { padding: 6px 6px; }
}

@media (max-width: 380px) {
  .navbar { padding: 0 12px; }
  .logo-text { font-size: 16px; }
  .hero-title { margin-bottom: 12px; }
}
</style>
