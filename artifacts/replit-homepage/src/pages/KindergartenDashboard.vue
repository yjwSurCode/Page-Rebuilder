<template>
  <div class="app-shell">
    <!-- ── Sidebar ──────────────────────────────────── -->
    <aside class="sidebar">
      <div class="logo-area">
        <div class="logo-icon">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="14" fill="#FF8C3F"/>
            <path d="M7 18 Q14 8 21 18" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
            <circle cx="10" cy="13" r="1.5" fill="white"/>
            <circle cx="18" cy="13" r="1.5" fill="white"/>
          </svg>
        </div>
        <span class="logo-text">{{ siteInfo.name }}</span>
      </div>

      <nav class="sidebar-nav">
        <a
          v-for="item in sidebarMenu"
          :key="item.label"
          href="#"
          :class="['nav-link', { active: item.active }]"
          @click.prevent="setActive(item)"
        >
          <span class="nav-icon" v-html="item.svg"></span>
          <span class="nav-label">{{ item.label }}</span>
          <svg v-if="item.hasArrow" class="nav-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M4 2l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </nav>
    </aside>

    <!-- ── Main ──────────────────────────────────────── -->
    <div class="main">

      <!-- Header -->
      <header class="header">
        <div class="header-left">
          <span class="breadcrumb">{{ pageTitle }}</span>
        </div>
        <div class="header-right">
          <div class="search-box">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="search-icon">
              <circle cx="7" cy="7" r="5" stroke="#aaa" stroke-width="1.4"/>
              <path d="M11 11l3 3" stroke="#aaa" stroke-width="1.4" stroke-linecap="round"/>
            </svg>
            <input type="text" :placeholder="searchPlaceholder" class="search-input" />
          </div>
          <div class="header-icons">
            <button class="icon-btn" v-for="icon in headerIcons" :key="icon.label" :title="icon.label">
              <span v-html="icon.svg"></span>
              <span v-if="icon.badge" class="badge">{{ icon.badge }}</span>
            </button>
          </div>
          <div class="user-info">
            <div class="user-avatar">{{ currentUser.initial }}</div>
            <span class="user-name">{{ currentUser.name }}</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" class="settings-icon">
              <circle cx="7" cy="7" r="2.5" stroke="#888" stroke-width="1.3"/>
              <path d="M7 1v1.5M7 11.5V13M1 7h1.5M11.5 7H13M2.93 2.93l1.06 1.06M10.01 10.01l1.06 1.06M2.93 11.07l1.06-1.06M10.01 3.99l1.06-1.06" stroke="#888" stroke-width="1.3" stroke-linecap="round"/>
            </svg>
          </div>
        </div>
      </header>

      <!-- Content -->
      <div class="content">
        <!-- Top Row -->
        <div class="top-row">

          <!-- 班级信息 -->
          <div class="card card-class">
            <div class="card-title">
              <span class="card-title-icon">🏆</span>
              <span>{{ classCard.title }}</span>
            </div>
            <div class="teachers-row">
              <div class="teacher-item" v-for="t in classCard.teachers" :key="t.name + t.role">
                <div class="teacher-avatar" :style="{ background: t.avatarColor }">{{ t.initial }}</div>
                <div class="teacher-info">
                  <div class="teacher-name">{{ t.name }}</div>
                  <div class="teacher-role">{{ t.role }}</div>
                  <div class="teacher-dots">
                    <span v-for="i in 3" :key="i" class="dot" :class="{ filled: i <= t.rating }"></span>
                  </div>
                </div>
              </div>
            </div>
            <div class="stats-row">
              <div class="stat-item" v-for="s in classCard.stats" :key="s.label">
                <div class="stat-value">{{ s.value }}</div>
                <div class="stat-label">{{ s.label }}</div>
              </div>
            </div>
          </div>

          <!-- 出勤信息 -->
          <div class="card card-attendance">
            <div class="card-title-row">
              <div class="card-title">
                <span class="card-title-icon">📋</span>
                <span>{{ attendanceCard.title }}</span>
              </div>
              <div class="date-selector">
                <span>{{ attendanceCard.dateRange }}</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="1" y="2" width="12" height="11" rx="1.5" stroke="#aaa" stroke-width="1.2"/>
                  <path d="M4 1v2M10 1v2M1 6h12" stroke="#aaa" stroke-width="1.2" stroke-linecap="round"/>
                </svg>
              </div>
            </div>
            <div class="attend-main-stats">
              <div class="attend-big-stat" v-for="s in attendanceCard.mainStats" :key="s.label">
                <div class="big-num">{{ s.value }}<span class="big-unit">{{ s.unit }}</span></div>
                <div class="big-label">{{ s.label }}</div>
              </div>
            </div>
            <div class="attend-sub-stats">
              <div class="attend-sub-item" v-for="s in attendanceCard.subStats" :key="s.label">
                <div class="sub-icon" :style="{ background: s.color }">{{ s.icon }}</div>
                <div>
                  <div class="sub-value">{{ s.value }} <span class="sub-unit">{{ s.unit }}</span></div>
                  <div class="sub-label">{{ s.label }}</div>
                </div>
              </div>
            </div>
          </div>

          <!-- 消息提醒 + Photo -->
          <div class="right-panel">
            <div class="notification-card">
              <div class="notif-header">
                <span class="notif-title">{{ notificationPanel.title }}</span>
              </div>
              <ul class="notif-list">
                <li v-for="item in notificationPanel.items" :key="item" class="notif-item">
                  <span class="notif-dot">•</span>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>
            <div class="photo-card">
              <div class="photo-placeholder">
                <div class="photo-inner">
                  <div class="photo-children">👶🏫📚</div>
                  <div class="photo-caption">{{ photoPanel.caption }}</div>
                </div>
                <!-- Prev/Next arrows -->
                <button class="photo-arrow left">‹</button>
                <button class="photo-arrow right">›</button>
              </div>
            </div>
          </div>
        </div>

        <!-- 个性化备课 -->
        <div class="section">
          <div class="section-header">
            <div class="section-title">
              <span class="section-icon">📖</span>
              <span>{{ resourcesSection.title }}</span>
            </div>
            <a href="#" class="see-more">{{ resourcesSection.moreText }}</a>
          </div>
          <div class="resources-grid">
            <div class="resource-card" v-for="res in resourcesSection.items" :key="res.title">
              <div class="resource-thumb" :style="{ background: res.bg }">
                <div class="thumb-content" :style="{ color: res.textColor }">{{ res.thumbText }}</div>
              </div>
              <div class="resource-info">
                <div class="resource-title">{{ res.title }}</div>
                <div class="resource-meta">{{ res.subtitle }}</div>
                <div class="resource-footer">
                  <span class="resource-author">{{ res.author }}</span>
                  <span class="resource-date">{{ res.date }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

// ─── Site Info ────────────────────────────────────────────────────────────────
const siteInfo = { name: "蓝天幼儿园" };
const pageTitle = "首页";
const searchPlaceholder = "搜索入某某内容";

// ─── Current User ─────────────────────────────────────────────────────────────
const currentUser = {
  name: "主班老师-李老师",
  initial: "李",
};

// ─── Header Icons ─────────────────────────────────────────────────────────────
const headerIcons = [
  {
    label: "通知",
    badge: "8",
    svg: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2a5 5 0 015 5v3l1.5 2.5H2.5L4 10V7a5 5 0 015-5z" stroke="#F5923E" stroke-width="1.4" fill="none"/><path d="M7.5 14.5a1.5 1.5 0 003 0" stroke="#F5923E" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  },
  {
    label: "消息",
    badge: "3",
    svg: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="14" height="10" rx="2" stroke="#F5923E" stroke-width="1.4"/><path d="M5 8h8M5 11h5" stroke="#F5923E" stroke-width="1.2" stroke-linecap="round"/></svg>`,
  },
  {
    label: "全屏",
    badge: "",
    svg: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 7V3h4M11 3h4v4M15 11v4h-4M7 15H3v-4" stroke="#666" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  },
  {
    label: "切换",
    badge: "",
    svg: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="6" height="6" rx="1" stroke="#666" stroke-width="1.4"/><rect x="10" y="2" width="6" height="6" rx="1" stroke="#666" stroke-width="1.4"/><rect x="2" y="10" width="6" height="6" rx="1" stroke="#666" stroke-width="1.4"/><rect x="10" y="10" width="6" height="6" rx="1" stroke="#666" stroke-width="1.4"/></svg>`,
  },
];

// ─── Sidebar Menu ─────────────────────────────────────────────────────────────
const sidebarMenu = ref([
  { label: "首页", hasArrow: false, active: true, svg: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 7L8 2l6 5v7H2V7z" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linejoin="round"/><rect x="6" y="10" width="4" height="4" rx="0.5" stroke="currentColor" stroke-width="1.2"/></svg>` },
  { label: "教学计划", hasArrow: true, active: false, svg: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.4"/><path d="M5 6h6M5 9h4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>` },
  { label: "班级管理", hasArrow: true, active: false, svg: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="6" cy="6" r="2.5" stroke="currentColor" stroke-width="1.3"/><path d="M2 13c0-2.5 1.8-4 4-4s4 1.5 4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><path d="M10.5 5a2 2 0 110 4" stroke="currentColor" stroke-width="1.3"/><path d="M12 12c1 0 2 .7 2 2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>` },
  { label: "保育与安全", hasArrow: true, active: false, svg: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2L3 4.5v4C3 11 5.5 13.5 8 14c2.5-.5 5-3 5-5.5v-4L8 2z" stroke="currentColor" stroke-width="1.3" fill="none"/></svg>` },
  { label: "家园共育", hasArrow: true, active: false, svg: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 9L6 4l3 3 2-2 3 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><rect x="1" y="12" width="14" height="2" rx="1" fill="currentColor" opacity="0.4"/></svg>` },
  { label: "教师资源库", hasArrow: true, active: false, svg: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 3h5l1 1h4v9H3V3z" stroke="currentColor" stroke-width="1.3"/><path d="M5 9h6M5 12h4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>` },
  { label: "园本教研", hasArrow: true, active: false, svg: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="3" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.3" opacity="0.4"/><path d="M8 2v2M8 12v2M2 8h2M12 8h2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>` },
  { label: "环境创设", hasArrow: true, active: false, svg: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="5" stroke="currentColor" stroke-width="1.3"/><path d="M5.5 8c0-2 1-3.5 2.5-3.5S10.5 6 10.5 8" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>` },
  { label: "灵感坊", hasArrow: false, active: false, svg: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2a4 4 0 014 4c0 1.5-.8 2.8-2 3.5V11H6v-1.5C4.8 8.8 4 7.5 4 6a4 4 0 014-4z" stroke="currentColor" stroke-width="1.3" fill="none"/><path d="M6 13h4M6.5 15h3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>` },
  { label: "招呼语管理", hasArrow: false, active: false, svg: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 4h9a2 2 0 012 2v4a2 2 0 01-2 2H5l-3 2V6a2 2 0 012-2z" stroke="currentColor" stroke-width="1.3" fill="none"/></svg>` },
]);

function setActive(item: (typeof sidebarMenu.value)[0]) {
  sidebarMenu.value.forEach((m) => (m.active = false));
  item.active = true;
}

// ─── 班级信息 Card ────────────────────────────────────────────────────────────
const classCard = {
  title: "班级信息",
  teachers: [
    { name: "李老师", role: "主班", initial: "李", avatarColor: "#FFB8A0", rating: 3 },
    { name: "李老师", role: "副班", initial: "李", avatarColor: "#A0C8FF", rating: 3 },
    { name: "钱老师", role: "保育", initial: "钱", avatarColor: "#B8EDCC", rating: 3 },
  ],
  stats: [
    { value: 20, label: "幼儿总人数" },
    { value: 12, label: "男" },
    { value: 8, label: "女" },
  ],
};

// ─── 出勤信息 Card ────────────────────────────────────────────────────────────
const attendanceCard = {
  title: "出勤信息",
  dateRange: "2025/08/04-2025/08/05",
  mainStats: [
    { value: 40, unit: "次", label: "考勤幼儿总次数" },
    { value: 20, unit: "人", label: "当前幼儿总人数" },
  ],
  subStats: [
    { value: 32, unit: "人次", label: "出勤", icon: "✓", color: "#E8F5E9" },
    { value: 8, unit: "人次", label: "缺勤", icon: "✗", color: "#FDECEA" },
  ],
};

// ─── 消息提醒 ─────────────────────────────────────────────────────────────────
const notificationPanel = {
  title: "消息提醒",
  items: [
    "教研报告",
    "班级分析",
    "托班型情况框架",
    "社会主义核心价值观",
    "教育提示",
    "家庭沟通记录状况",
  ],
};

// ─── Photo Panel ──────────────────────────────────────────────────────────────
const photoPanel = {
  caption: "班级活动照片",
};

// ─── 个性化备课 ───────────────────────────────────────────────────────────────
const resourcesSection = {
  title: "个性化备课",
  moreText: "查看更多 >",
  items: [
    { title: "欢迎小朋友", subtitle: "托班-班级1班", author: "李老师", date: "2025/03/15 12:00", bg: "linear-gradient(135deg,#FDE8C8,#FAC87A)", textColor: "#C55A00", thumbText: "欢迎小朋友" },
    { title: "黄油通用PPT模板", subtitle: "托班-班级1班", author: "李老师", date: "2025/03/15 12:00", bg: "linear-gradient(135deg,#FFFDE7,#FFE082)", textColor: "#E65100", thumbText: "黄油小个通用PPT模板" },
    { title: "可爱卡通教育PPT模板", subtitle: "托班-班级1班", author: "李老师", date: "2025/03/15 12:00", bg: "linear-gradient(135deg,#F1F8E9,#DCEDC8)", textColor: "#388E3C", thumbText: "可爱卡通教育PPT模板" },
    { title: "卡皮巴", subtitle: "托班-班级1班", author: "李老师", date: "2025/03/15 12:00", bg: "linear-gradient(135deg,#FBE9E7,#FFCCBC)", textColor: "#BF360C", thumbText: "卡皮巴拉" },
    { title: "成长相册", subtitle: "托班-班级1班", author: "李老师", date: "2025/03/15 12:00", bg: "linear-gradient(135deg,#E8EAF6,#C5CAE9)", textColor: "#283593", thumbText: "成长相册" },
    { title: "卡皮巴拉", subtitle: "托班-班级1班", author: "李老师", date: "2025/03/15 12:00", bg: "linear-gradient(135deg,#FBE9E7,#FFCCBC)", textColor: "#BF360C", thumbText: "卡皮巴拉" },
    { title: "秋季可爱卡通教学通用模板", subtitle: "托班-班级1班", author: "李老师", date: "2025/03/15 12:00", bg: "linear-gradient(135deg,#FFF3E0,#FFE0B2)", textColor: "#E65100", thumbText: "秋季可爱卡通教学通用模板" },
    { title: "童心放暑", subtitle: "托班-班级1班", author: "李老师", date: "2025/03/15 12:00", bg: "linear-gradient(135deg,#E1F5FE,#B3E5FC)", textColor: "#01579B", thumbText: "童心放暑 六一儿童节快乐" },
    { title: "可爱卡通教育PPT模板", subtitle: "托班-班级1班", author: "李老师", date: "2025/03/15 12:00", bg: "linear-gradient(135deg,#F3E5F5,#E1BEE7)", textColor: "#6A1B9A", thumbText: "可爱卡通教育PPT模板" },
    { title: "黄油小个通用PPT模板", subtitle: "托班-班级1班", author: "李老师", date: "2025/03/15 12:00", bg: "linear-gradient(135deg,#FFFDE7,#FFE082)", textColor: "#E65100", thumbText: "黄油小个通用PPT模板" },
  ],
};
</script>

<style scoped>
/* ─── Reset / Base ───────────────────────────────────────────────────────────── */
* { box-sizing: border-box; margin: 0; padding: 0; }
a { text-decoration: none; color: inherit; }
button { cursor: pointer; border: none; background: none; }

.app-shell {
  display: flex;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  font-family: 'PingFang SC', 'Microsoft YaHei', -apple-system, BlinkMacSystemFont, sans-serif;
  background: #FFF6EE;
  font-size: 13px;
}

/* ─── Sidebar ─────────────────────────────────────────────────────────────────── */
.sidebar {
  width: 140px;
  min-width: 140px;
  background: white;
  display: flex;
  flex-direction: column;
  box-shadow: 2px 0 8px rgba(0,0,0,0.06);
  z-index: 10;
  overflow-y: auto;
  scrollbar-width: none;
}
.sidebar::-webkit-scrollbar { display: none; }

.logo-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 20px 12px 16px;
  border-bottom: 1px solid #f0e8e0;
}
.logo-icon { flex-shrink: 0; }
.logo-text {
  font-size: 13px;
  font-weight: 700;
  color: #FF8C3F;
  text-align: center;
  line-height: 1.3;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  padding: 8px 0;
  flex: 1;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 14px;
  font-size: 13px;
  color: #555;
  border-radius: 0 20px 20px 0;
  margin: 1px 8px 1px 0;
  transition: all 0.15s;
  position: relative;
}
.nav-link:hover { background: #FFF3EA; color: #FF8C3F; }
.nav-link.active {
  background: #FF8C3F;
  color: white;
}
.nav-link.active .nav-icon { opacity: 1; }
.nav-icon { display: flex; align-items: center; opacity: 0.7; flex-shrink: 0; }
.nav-link.active .nav-icon { opacity: 1; }
.nav-label { flex: 1; font-size: 12.5px; }
.nav-arrow { opacity: 0.5; flex-shrink: 0; }
.nav-link.active .nav-arrow { opacity: 0.8; }

/* ─── Main ────────────────────────────────────────────────────────────────────── */
.main {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-width: 0;
}

/* Header */
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  height: 52px;
  background: white;
  border-bottom: 1px solid #f0e8e0;
  flex-shrink: 0;
  gap: 12px;
}
.header-left { flex-shrink: 0; }
.breadcrumb { font-size: 15px; font-weight: 600; color: #333; }
.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}
.search-box {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #F7F7F7;
  border-radius: 20px;
  padding: 6px 14px;
  flex: 1;
  min-width: 120px;
  max-width: 240px;
}
.search-input {
  border: none;
  background: transparent;
  outline: none;
  font-size: 13px;
  color: #666;
  width: 100%;
  font-family: inherit;
}
.search-input::placeholder { color: #bbb; }
.header-icons {
  display: flex;
  align-items: center;
  gap: 4px;
}
.icon-btn {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  transition: background 0.15s;
  flex-shrink: 0;
}
.icon-btn:hover { background: #F5F5F5; }
.badge {
  position: absolute;
  top: 2px;
  right: 2px;
  background: #FF4D4F;
  color: white;
  font-size: 9px;
  font-weight: 700;
  border-radius: 8px;
  padding: 0 3px;
  min-width: 14px;
  height: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.user-info {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}
.user-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #FF8C3F;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
}
.user-name { font-size: 12.5px; color: #444; white-space: nowrap; }
.settings-icon { opacity: 0.5; flex-shrink: 0; }

/* Content */
.content {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  scrollbar-width: thin;
  scrollbar-color: #e5d5c5 transparent;
}

/* ─── Top Row ─────────────────────────────────────────────────────────────────── */
.top-row {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 14px;
  min-height: 0;
}

/* Card base */
.card {
  background: white;
  border-radius: 12px;
  padding: 14px;
  box-shadow: 0 1px 6px rgba(0,0,0,0.06);
}
.card-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}
.card-title-icon { font-size: 16px; }

/* 班级信息 */
.teachers-row {
  display: flex;
  gap: 12px;
  margin-bottom: 14px;
}
.teacher-item {
  display: flex;
  gap: 8px;
  align-items: flex-start;
  flex: 1;
  min-width: 0;
}
.teacher-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  color: white;
  flex-shrink: 0;
}
.teacher-info { min-width: 0; }
.teacher-name { font-size: 12.5px; font-weight: 600; color: #333; }
.teacher-role { font-size: 11px; color: #888; margin-top: 1px; }
.teacher-dots { display: flex; gap: 3px; margin-top: 4px; }
.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #E0E0E0;
}
.dot.filled { background: #FF8C3F; }

.stats-row {
  display: flex;
  gap: 0;
  border-top: 1px solid #F5F0E8;
  padding-top: 12px;
}
.stat-item {
  flex: 1;
  text-align: center;
  border-right: 1px solid #F5F0E8;
}
.stat-item:last-child { border-right: none; }
.stat-value { font-size: 22px; font-weight: 700; color: #FF8C3F; line-height: 1.2; }
.stat-label { font-size: 11px; color: #888; margin-top: 2px; }

/* 出勤信息 */
.card-title-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 12px;
}
.card-title-row .card-title { margin-bottom: 0; }
.date-selector {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: #888;
  background: #F7F7F7;
  border-radius: 6px;
  padding: 3px 8px;
}
.attend-main-stats {
  display: flex;
  gap: 12px;
  margin-bottom: 14px;
}
.attend-big-stat { flex: 1; }
.big-num {
  font-size: 28px;
  font-weight: 700;
  color: #FF8C3F;
  line-height: 1.1;
}
.big-unit { font-size: 13px; font-weight: 400; color: #aaa; margin-left: 2px; }
.big-label { font-size: 11px; color: #888; margin-top: 2px; }

.attend-sub-stats {
  display: flex;
  gap: 10px;
  border-top: 1px solid #F5F0E8;
  padding-top: 12px;
}
.attend-sub-item {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
}
.sub-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  color: #555;
  flex-shrink: 0;
}
.sub-value { font-size: 16px; font-weight: 700; color: #333; }
.sub-unit { font-size: 11px; color: #aaa; font-weight: 400; }
.sub-label { font-size: 11px; color: #888; }

/* Right Panel */
.right-panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.notification-card {
  background: white;
  border-radius: 12px;
  padding: 12px 14px;
  box-shadow: 0 1px 6px rgba(0,0,0,0.06);
}
.notif-header {
  margin-bottom: 8px;
}
.notif-title {
  font-size: 13px;
  font-weight: 600;
  color: #333;
}
.notif-list { list-style: none; display: flex; flex-direction: column; gap: 4px; }
.notif-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #555;
  padding: 2px 0;
}
.notif-dot { color: #FF8C3F; font-size: 14px; line-height: 1; flex-shrink: 0; }

.photo-card {
  flex: 1;
  border-radius: 12px;
  overflow: hidden;
  min-height: 80px;
}
.photo-placeholder {
  width: 100%;
  height: 100%;
  min-height: 80px;
  background: linear-gradient(135deg, #FFE0B2, #FFCC80, #FFB74D);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  border-radius: 12px;
}
.photo-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.photo-children { font-size: 28px; }
.photo-caption { font-size: 11px; color: rgba(255,255,255,0.9); font-weight: 500; }
.photo-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: rgba(255,255,255,0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  color: #555;
  box-shadow: 0 1px 4px rgba(0,0,0,0.15);
  transition: background 0.15s;
}
.photo-arrow:hover { background: white; }
.photo-arrow.left { left: 6px; }
.photo-arrow.right { right: 6px; }

/* ─── 个性化备课 ──────────────────────────────────────────────────────────────── */
.section {}
.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.section-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 15px;
  font-weight: 600;
  color: #333;
}
.section-icon { font-size: 18px; }
.see-more {
  font-size: 12px;
  color: #FF8C3F;
  cursor: pointer;
}
.see-more:hover { text-decoration: underline; }

.resources-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
}

.resource-card {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 1px 5px rgba(0,0,0,0.07);
  transition: transform 0.15s, box-shadow 0.15s;
  cursor: pointer;
}
.resource-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 14px rgba(0,0,0,0.12);
}
.resource-thumb {
  width: 100%;
  aspect-ratio: 16 / 9;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
}
.thumb-content {
  font-size: 10px;
  font-weight: 700;
  text-align: center;
  line-height: 1.4;
  max-width: 90%;
  word-break: break-all;
}
.resource-info { padding: 8px 10px 10px; }
.resource-title {
  font-size: 12.5px;
  font-weight: 600;
  color: #333;
  margin-bottom: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.resource-meta {
  font-size: 11px;
  color: #aaa;
  margin-bottom: 6px;
}
.resource-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.resource-author { font-size: 11px; color: #888; }
.resource-date { font-size: 10px; color: #bbb; }

/* ─── Responsive ──────────────────────────────────────────────────────────────── */
@media (max-width: 1100px) {
  .resources-grid { grid-template-columns: repeat(4, 1fr); }
  .top-row { grid-template-columns: 1fr 1fr; }
  .right-panel { grid-column: 1 / -1; flex-direction: row; }
  .photo-card { min-height: 100px; }
}

@media (max-width: 820px) {
  .sidebar { width: 110px; min-width: 110px; }
  .nav-label { font-size: 11.5px; }
  .resources-grid { grid-template-columns: repeat(3, 1fr); }
  .top-row { grid-template-columns: 1fr; }
  .right-panel { flex-direction: row; }
}

@media (max-width: 600px) {
  .sidebar { width: 48px; min-width: 48px; }
  .logo-text, .nav-label, .nav-arrow { display: none; }
  .logo-area { padding: 14px 0; }
  .nav-link { justify-content: center; padding: 10px 0; margin: 1px 4px; border-radius: 8px; }
  .resources-grid { grid-template-columns: repeat(2, 1fr); }
  .user-name { display: none; }
  .search-box { min-width: 80px; }
}
</style>
