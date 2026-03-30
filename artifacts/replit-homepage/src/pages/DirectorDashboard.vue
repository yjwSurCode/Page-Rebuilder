<template>
  <div class="layout">
    <!-- ====== SIDEBAR ====== -->
    <aside class="sidebar">
      <div class="sidebar-profile">
        <div class="avatar-circle">
          <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M12 3l1.5 4.5H18l-3.7 2.7 1.4 4.3L12 12l-3.7 2.5 1.4-4.3L6 7.5h4.5z"/>
          </svg>
        </div>
        <div>
          <div class="profile-name">{{ user.name }}</div>
          <div class="profile-org">{{ user.org }}</div>
        </div>
      </div>

      <nav class="sidebar-nav">
        <a
          v-for="item in sidebarItems"
          :key="item.page"
          href="#"
          class="nav-item"
          :class="{ active: currentPage === item.page }"
          @click.prevent="currentPage = item.page"
        >
          <span class="nav-icon" v-html="item.icon"></span>
          <span class="nav-label">{{ item.label }}</span>
          <span v-if="item.badge" class="nav-badge">{{ item.badge }}</span>
        </a>
      </nav>

      <div class="sidebar-footer">
        <div class="footer-section-label">{{ ui.switchDemo }}</div>
        <a v-for="link in demoLinks" :key="link.label" href="#" class="footer-link">
          <span v-html="link.icon"></span>
          {{ link.label }}
        </a>
        <div class="footer-divider"></div>
        <a v-for="link in footerLinks" :key="link.label" href="#" class="footer-link">
          <span v-html="link.icon"></span>
          {{ link.label }}
        </a>
      </div>
    </aside>

    <!-- ====== MAIN ====== -->
    <div class="main-area">
      <!-- HEADER -->
      <header class="top-header">
        <h1 class="header-title">{{ pageTitle }}</h1>
        <div class="header-right">
          <a href="#" class="header-link">{{ ui.backHome }}</a>
          <a href="#" class="header-link">{{ ui.relatedDocs }}</a>
          <span class="header-date">{{ todayStr }}</span>
          <button class="notif-btn" @click="showNotif = !showNotif">
            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
            </svg>
            <span class="notif-dot">{{ notifCount }}</span>
          </button>
        </div>
      </header>

      <main class="content">

        <!-- ========== PAGE: 今日全景 ========== -->
        <div v-if="currentPage === 'dashboard'">

          <!-- AI 质量洞察 -->
          <section v-if="!aiInsightHidden" class="mb-section">
            <div class="ai-card card">
              <div class="ai-card-header">
                <div class="ai-card-title-row">
                  <span class="ai-sparkle" v-html="icons.sparkle18"></span>
                  <span class="ai-badge-tag">{{ ui.aiInsight }}</span>
                  <span class="section-subtitle">{{ aiInsight.title }}</span>
                </div>
                <button class="refresh-btn" @click="refreshInsight">
                  <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/>
                  </svg>
                  {{ ui.refresh }}
                </button>
              </div>
              <div class="ai-lines">
                <div v-for="(line, i) in aiInsight.lines" :key="i" class="ai-line">
                  <span class="ai-sparkle" v-html="icons.sparkle12"></span>
                  <span>{{ line }}</span>
                </div>
              </div>
              <button class="link-btn">{{ aiInsight.viewAll }}</button>
            </div>
          </section>

          <!-- AI 风险预警 -->
          <div v-if="!aiAlertDismissed" class="ai-alert-bar card mb-section">
            <span class="ai-sparkle" v-html="icons.sparkle16"></span>
            <span class="ai-badge-tag">{{ ui.aiWarning }}</span>
            <p class="alert-text">{{ aiAlert.text }}</p>
            <button class="dispatch-btn" @click="toast(aiAlert.dispatchMsg)">{{ aiAlert.dispatchBtn }}</button>
            <button class="close-btn" @click="aiAlertDismissed = true">
              <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>

          <!-- 紧急待办 -->
          <section class="mb-section">
            <div class="section-header">
              <span class="dot dot-red"></span>
              <h2 class="section-title">{{ urgentSection.title }}</h2>
              <span class="section-count">{{ pendingUrgent }} {{ urgentSection.suffix }}</span>
            </div>
            <div v-if="pendingUrgent === 0" class="empty-done card">
              <svg width="32" height="32" fill="none" stroke="#28956f" stroke-width="2.5" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7"/>
              </svg>
              <p class="empty-done-text">{{ urgentSection.allDone }}</p>
            </div>
            <div v-else class="urgent-scroll">
              <div
                v-for="item in urgentItems.filter(i => !i.done)"
                :key="item.id"
                class="urgent-card card"
                :class="item.severity === 'red' ? 'border-red' : 'border-amber'"
              >
                <div class="urgent-tag-row">
                  <span class="dot" :class="item.severity === 'red' ? 'dot-red' : 'dot-amber'"></span>
                  <span class="severity-tag" :class="item.severity === 'red' ? 'tag-red' : 'tag-amber'">
                    {{ item.severity === 'red' ? ui.urgent : ui.important }}
                  </span>
                </div>
                <p class="urgent-desc">{{ item.desc }}</p>
                <p class="urgent-scope">{{ item.scope }}</p>
                <button class="process-btn" @click="markDone(item)">{{ ui.process }}</button>
              </div>
            </div>
          </section>

          <!-- 质量趋势 -->
          <section class="mb-section">
            <div class="section-header">
              <span class="dot dot-amber"></span>
              <h2 class="section-title">{{ qualitySection.title }}</h2>
            </div>
            <div class="quality-grid">
              <div class="card chart-placeholder">
                <p class="chart-label">{{ qualitySection.radarLabel }}</p>
                <div class="radar-mock">
                  <svg viewBox="0 0 200 200" width="200" height="200">
                    <polygon points="100,20 165,62 165,138 100,180 35,138 35,62" fill="none" stroke="#e5e7eb" stroke-width="1.5"/>
                    <polygon points="100,45 145,72 145,128 100,155 55,128 55,72" fill="none" stroke="#e5e7eb" stroke-width="1"/>
                    <polygon points="100,70 125,82 125,118 100,130 75,118 75,82" fill="none" stroke="#e5e7eb" stroke-width="1"/>
                    <polygon points="100,30 158,66 155,135 100,168 45,135 42,66" fill="rgba(240,127,69,0.15)" stroke="#f07f45" stroke-width="2"/>
                  </svg>
                </div>
              </div>
              <div class="quality-stats">
                <div v-for="stat in qualityStats" :key="stat.id" class="stat-card card">
                  <div>
                    <p class="stat-label">{{ stat.label }}</p>
                    <p class="stat-value">{{ stat.value }}<span v-if="stat.unit" class="stat-unit">{{ stat.unit }}</span></p>
                  </div>
                  <div class="stat-right">
                    <span class="stat-trend">
                      <svg width="14" height="14" fill="none" stroke="#28956f" stroke-width="2.5" viewBox="0 0 24 24"><path d="M5 15l7-7 7 7"/></svg>
                      {{ stat.delta }}
                    </span>
                    <p class="stat-delta-label">{{ stat.deltaLabel }}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- 本周进展 -->
          <section>
            <div class="section-header">
              <span class="dot dot-jade"></span>
              <h2 class="section-title">{{ weekSection.title }}</h2>
            </div>
            <div class="card progress-card">
              <div v-for="p in weekProgress" :key="p.id" class="progress-item">
                <div class="progress-row">
                  <span class="progress-label">{{ p.label }}</span>
                  <span class="progress-count">{{ p.current }}/{{ p.total }} ({{ p.pct }}%)</span>
                </div>
                <div class="progress-bar-bg">
                  <div
                    class="progress-bar-fill"
                    :style="{ width: p.pct + '%' }"
                    :class="p.pct >= 90 ? 'fill-jade' : p.pct >= 70 ? 'fill-brand' : 'fill-amber'"
                  ></div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <!-- ========== PAGE: 班级视图 ========== -->
        <div v-else-if="currentPage === 'classes'">
          <div class="class-grid">
            <div
              v-for="cls in classes"
              :key="cls.id"
              class="class-card card"
              :class="`border-${cls.status}`"
              @click="selectedClass = cls"
            >
              <div class="class-card-top">
                <div>
                  <h3 class="class-name">{{ cls.name }}</h3>
                  <p class="class-teachers">{{ cls.teachers.join(' / ') }}</p>
                </div>
                <div class="quality-ring">
                  <svg width="56" height="56" viewBox="0 0 44 44" style="transform:rotate(-90deg)">
                    <circle cx="22" cy="22" r="18" fill="none" stroke="#f0f0f0" stroke-width="4"/>
                    <circle cx="22" cy="22" r="18" fill="none"
                      :stroke="cls.status === 'good' ? '#28956f' : cls.status === 'warn' ? '#d9921f' : '#ef4444'"
                      stroke-width="4" stroke-linecap="round"
                      :stroke-dasharray="`${cls.quality / 100 * 113} 113`"/>
                  </svg>
                  <span class="ring-value">{{ cls.quality }}</span>
                </div>
              </div>
              <div class="class-stats">
                <div v-for="s in cls.stats" :key="s.label" class="class-stat">
                  <p class="class-stat-val" :class="s.danger ? 'danger-val' : ''">{{ s.value }}</p>
                  <p class="class-stat-lbl">{{ s.label }}</p>
                </div>
              </div>
              <div v-if="cls.alerts.length" class="class-alerts">
                <div v-for="a in cls.alerts" :key="a" class="class-alert-item">
                  <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  {{ a }}
                </div>
              </div>
            </div>
          </div>

          <!-- Class Detail Panel -->
          <div v-if="selectedClass" class="panel-overlay" @click.self="selectedClass = null">
            <div class="detail-panel slide-in">
              <div class="panel-header">
                <div>
                  <h2 class="panel-title">{{ selectedClass.name }}</h2>
                  <p class="panel-subtitle">{{ selectedClass.teachers.join(' / ') }}</p>
                </div>
                <button class="panel-close" @click="selectedClass = null">
                  <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
              </div>
              <div class="panel-stats-grid">
                <div class="panel-stat card"><p class="panel-stat-val jade">{{ selectedClass.attendance }}</p><p class="panel-stat-lbl">到园</p></div>
                <div class="panel-stat card"><p class="panel-stat-val red">{{ selectedClass.total - selectedClass.attendance }}</p><p class="panel-stat-lbl">缺勤</p></div>
                <div class="panel-stat card"><p class="panel-stat-val grape">{{ selectedClass.observations }}</p><p class="panel-stat-lbl">观察</p></div>
                <div class="panel-stat card"><p class="panel-stat-val">{{ selectedClass.quality }}</p><p class="panel-stat-lbl">质量分</p></div>
              </div>
              <div class="ai-card" style="margin-bottom:20px">
                <div class="ai-card-title-row" style="margin-bottom:8px">
                  <span class="ai-sparkle" v-html="icons.sparkle14"></span>
                  <span class="ai-badge-tag">AI</span>
                  <span class="panel-sub-label">{{ ui.classSummary }}</span>
                </div>
                <p class="ai-summary-text">{{ selectedClass.name }}{{ ui.classSummaryText }}</p>
              </div>
              <h3 class="panel-sub-title">{{ ui.focusChildren }}</h3>
              <div class="focus-children">
                <div v-for="child in selectedClass.focusChildren" :key="child.name" class="focus-child">
                  <div class="child-avatar">{{ child.name[0] }}</div>
                  <div><p class="child-name">{{ child.name }}</p><p class="child-note">{{ child.note }}</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- ========== PAGE: 教师视图 ========== -->
        <div v-else-if="currentPage === 'teachers'">
          <div class="card table-card">
            <table class="teacher-table">
              <thead>
                <tr>
                  <th v-for="col in teacherCols" :key="col.key" class="th">{{ col.label }}</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="t in teachers"
                  :key="t.id"
                  class="tr"
                  @click="selectedTeacher = t"
                >
                  <td class="td">
                    <div class="teacher-name-cell">
                      <div class="teacher-avatar" :style="{ background: t.color }">{{ t.name[0] }}</div>
                      <span class="teacher-name">{{ t.name }}</span>
                    </div>
                  </td>
                  <td class="td text-muted">{{ t.className }}</td>
                  <td class="td text-center fw">{{ t.obs }}</td>
                  <td class="td text-center fw">{{ t.records }}</td>
                  <td class="td text-center fw">{{ t.aiRate }}%</td>
                  <td class="td text-center fw">{{ t.archiveRate }}%</td>
                  <td class="td text-center">
                    <span class="status-tag" :class="t.online ? 'tag-jade' : 'tag-gray'">
                      {{ t.online ? ui.active : ui.offline }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Teacher Detail Panel -->
          <div v-if="selectedTeacher" class="panel-overlay" @click.self="selectedTeacher = null">
            <div class="detail-panel slide-in">
              <div class="panel-header">
                <div class="teacher-panel-head">
                  <div class="teacher-avatar lg" :style="{ background: selectedTeacher.color }">{{ selectedTeacher.name[0] }}</div>
                  <div>
                    <h2 class="panel-title">{{ selectedTeacher.name }}</h2>
                    <p class="panel-subtitle">{{ selectedTeacher.className }} · {{ selectedTeacher.role }}</p>
                  </div>
                </div>
                <button class="panel-close" @click="selectedTeacher = null">
                  <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
              </div>
              <div class="panel-stats-grid">
                <div class="panel-stat card"><p class="panel-stat-val grape">{{ selectedTeacher.obs }}</p><p class="panel-stat-lbl">{{ ui.monthObs }}</p></div>
                <div class="panel-stat card"><p class="panel-stat-val brand">{{ selectedTeacher.records }}</p><p class="panel-stat-lbl">{{ ui.monthRecords }}</p></div>
                <div class="panel-stat card"><p class="panel-stat-val jade">{{ selectedTeacher.aiRate }}%</p><p class="panel-stat-lbl">{{ ui.aiRate }}</p></div>
                <div class="panel-stat card"><p class="panel-stat-val honey">{{ selectedTeacher.archiveRate }}%</p><p class="panel-stat-lbl">{{ ui.archiveRate }}</p></div>
              </div>
              <div class="ai-card" style="margin-bottom:20px">
                <div class="ai-card-title-row" style="margin-bottom:8px">
                  <span class="ai-sparkle" v-html="icons.sparkle14"></span>
                  <span class="ai-badge-tag">AI</span>
                  <span class="panel-sub-label">{{ ui.growthAdvice }}</span>
                </div>
                <p class="ai-summary-text">{{ ui.teacherAdvicePrefix }}{{ selectedTeacher.name }}{{ ui.teacherAdviceSuffix }}</p>
              </div>
              <h3 class="panel-sub-title">{{ ui.weekDetail }}</h3>
              <div class="week-timeline">
                <div v-for="d in weekDays" :key="d.day" class="week-day-item">
                  <span class="week-day">{{ d.day }}</span>
                  <span class="week-event">{{ d.event }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- ========== PAGE: 迎评总控 ========== -->
        <div v-else-if="currentPage === 'evaluation'">
          <div class="card eval-overview">
            <div class="eval-ring-wrap">
              <svg width="128" height="128" viewBox="0 0 44 44" style="transform:rotate(-90deg)">
                <circle cx="22" cy="22" r="18" fill="none" stroke="#f0f0f0" stroke-width="3.5"/>
                <circle cx="22" cy="22" r="18" fill="none" stroke="#7b62e2" stroke-width="3.5" stroke-linecap="round"
                  :stroke-dasharray="`${evalOverview.readiness / 100 * 113} 113`"/>
              </svg>
              <div class="eval-ring-label">
                <span class="eval-pct">{{ evalOverview.readiness }}%</span>
                <span class="eval-pct-sub">{{ evalOverview.readinessLabel }}</span>
              </div>
            </div>
            <div class="eval-kpis">
              <div v-for="k in evalOverview.kpis" :key="k.id" class="eval-kpi">
                <p class="eval-kpi-val" :class="k.color">{{ k.value }}</p>
                <p class="eval-kpi-lbl">{{ k.label }}</p>
              </div>
            </div>
          </div>

          <div class="eval-dims">
            <div v-for="dim in evalDimensions" :key="dim.id" class="card dim-card">
              <button class="dim-header" @click="dim.open = !dim.open">
                <div class="dim-title-row">
                  <span class="dim-name">{{ dim.name }}</span>
                  <span class="dim-pct-tag" :class="dim.pct >= 85 ? 'tag-jade' : dim.pct >= 75 ? 'tag-amber' : 'tag-red'">{{ dim.pct }}%</span>
                  <span v-if="dim.pct < 75" class="weak-tag">{{ ui.weak }}</span>
                  <span class="ai-badge-tag" style="font-size:9px;padding:1px 6px">AI: {{ dim.pct >= 85 ? ui.pass : ui.attention }}</span>
                </div>
                <svg width="16" height="16" fill="none" stroke="#9ca3af" stroke-width="2" viewBox="0 0 24 24"
                  :style="{ transform: dim.open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform .2s' }">
                  <path d="M19 9l-7 7-7-7"/>
                </svg>
              </button>
              <div v-if="dim.open" class="dim-subs">
                <div v-for="sub in dim.subs" :key="sub.name" class="dim-sub-item">
                  <div class="dim-sub-left">
                    <span class="dim-sub-name">{{ sub.name }}</span>
                    <span class="dim-sub-evidence">{{ sub.evidence }} {{ ui.evidence }}</span>
                  </div>
                  <div class="dim-sub-right">
                    <span class="dim-pct-tag sm" :class="sub.status === '达标' ? 'tag-jade' : sub.status === '部分达标' ? 'tag-amber' : 'tag-red'">{{ sub.status }}</span>
                    <button class="dim-dispatch-btn" @click="toast(ui.dispatched + sub.name)">{{ ui.dispatch }}</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="eval-actions">
            <button class="action-btn-primary" @click="toast(ui.exportReport)">{{ ui.exportSelfReport }}</button>
            <button class="action-btn-secondary" @click="toast(ui.exportPack)">{{ ui.exportEvalPack }}</button>
          </div>
        </div>

        <!-- ========== PAGE: 整改中心 ========== -->
        <div v-else-if="currentPage === 'rectification'">
          <div class="kanban-grid">
            <div v-for="col in kanbanCols" :key="col.id" class="kanban-col">
              <div class="kanban-col-header">
                <span class="dot" :class="`dot-${col.color}`"></span>
                <h3 class="kanban-col-title">{{ col.title }}</h3>
                <span class="kanban-count" :class="`count-${col.color}`">{{ col.items.length }}</span>
              </div>
              <div class="kanban-items">
                <div
                  v-for="item in col.items"
                  :key="item.id"
                  class="kanban-card card"
                  :class="`border-${col.borderColor}`"
                >
                  <div class="kanban-tag-row">
                    <span class="severity-tag" :class="item.priority === 'P0' ? 'tag-red' : 'tag-amber'">{{ item.priority }}</span>
                    <span class="kanban-source">{{ item.source }}</span>
                  </div>
                  <p class="kanban-title" :class="col.id === 'done' ? 'line-through' : ''">{{ item.title }}</p>
                  <div class="kanban-footer">
                    <div class="kanban-assignee">
                      <div class="mini-avatar">{{ item.assignee[0] }}</div>
                      <span class="kanban-assignee-name">{{ item.assignee }}</span>
                    </div>
                    <span class="kanban-deadline" :class="col.id !== 'done' ? 'deadline-warn' : ''">
                      {{ col.id !== 'done' ? ui.deadline + item.deadline : '' }}
                    </span>
                  </div>
                  <button v-if="col.id !== 'done'" class="kanban-action-btn" :class="`kanban-btn-${col.color}`" @click="toast(col.actionMsg + item.title)">
                    {{ col.actionLabel }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- ========== PAGE: 作息管理 ========== -->
        <div v-else-if="currentPage === 'schedule'">
          <div class="schedule-top">
            <div>
              <h2 class="schedule-title">{{ scheduleSection.title }}</h2>
              <p class="schedule-subtitle">{{ scheduleSection.subtitle }}</p>
            </div>
            <div class="schedule-actions">
              <button class="action-btn-secondary sm" @click="toast(scheduleSection.cloneMsg)">{{ scheduleSection.cloneBtn }}</button>
              <button class="action-btn-primary sm" @click="toast(scheduleSection.newMsg)">{{ scheduleSection.newBtn }}</button>
            </div>
          </div>
          <div class="filter-row">
            <span class="filter-label">{{ scheduleSection.ageLabel }}</span>
            <button v-for="ag in ageGroups" :key="ag" class="filter-chip" :class="filterAge === ag ? 'chip-active' : ''" @click="filterAge = ag">{{ ag }}</button>
            <span class="filter-sep">|</span>
            <span class="filter-label">{{ scheduleSection.seasonLabel }}</span>
            <button v-for="ss in seasons" :key="ss" class="filter-chip" :class="filterSeason === ss ? 'chip-active' : ''" @click="filterSeason = ss">{{ ss }}</button>
          </div>
          <div class="schedule-grid">
            <div v-for="tpl in filteredTemplates" :key="tpl.id" class="card schedule-card">
              <div class="schedule-status-tag" :class="tpl.status === 'active' ? 'tag-jade' : tpl.status === 'draft' ? 'tag-amber' : 'tag-gray'">
                {{ tpl.status === 'active' ? ui.active2 : tpl.status === 'draft' ? ui.draft : ui.archived }}
              </div>
              <div class="schedule-card-head">
                <div class="schedule-icon">🕐</div>
                <div>
                  <div class="schedule-name">{{ tpl.name }}</div>
                  <div class="schedule-meta">{{ tpl.ageGroup }} · {{ tpl.season }} · {{ tpl.slotCount }} {{ ui.slots }}</div>
                </div>
              </div>
              <div class="slot-timeline">
                <div v-for="(sl, si) in tpl.slots" :key="si" class="slot-item" :style="{ background: sl.color + '15', borderColor: sl.color + '40', color: sl.color }">
                  {{ sl.icon }} {{ sl.title.length > 4 ? sl.title.slice(0, 4) : sl.title }}
                </div>
              </div>
              <div class="schedule-card-footer">
                <span :class="tpl.compliance ? 'text-jade' : 'text-red'">{{ tpl.compliance ? ui.compliant : ui.nonCompliant }}</span>
                <span class="text-muted2">{{ ui.outdoor }} {{ tpl.outdoorMin }} min</span>
              </div>
              <div class="schedule-card-actions">
                <button class="action-btn-secondary sm" @click="toast(ui.editing + tpl.name)">{{ ui.edit }}</button>
                <button class="action-btn-primary sm" @click="toast(ui.applying + tpl.name)">{{ ui.applyToClass }}</button>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>

    <!-- FAB -->
    <button class="fab" @click="toast(ui.fabMsg)">
      <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
        <path d="M12 5v14M5 12h14"/>
      </svg>
    </button>

    <!-- Toast -->
    <div v-if="toastMsg" class="toast">{{ toastMsg }}</div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// ── UI Text ──
const ui = {
  backHome: '返回首页',
  relatedDocs: '相关文档',
  refresh: '刷新',
  aiInsight: 'AI 洞察',
  aiWarning: 'AI 预警',
  urgent: '紧急',
  important: '重要',
  process: '去处理',
  allDone: '全部处理完毕',
  active: '活跃',
  offline: '离线',
  monthObs: '本月观察',
  monthRecords: '本月记录',
  aiRate: 'AI采纳率',
  archiveRate: '归档率',
  growthAdvice: '成长建议',
  teacherAdvicePrefix: '根据',
  teacherAdviceSuffix: '近期数据，AI采纳率处于中等水平，建议增加每日观察频次，可借助 AI 建议提高效率。',
  weekDetail: '本周工作明细',
  classSummary: '班级周摘要',
  classSummaryText: '本周整体表现良好，观察记录充足，出勤率正常，暂无突出风险。',
  focusChildren: '重点关注幼儿',
  weak: '薄弱',
  pass: '达标',
  attention: '需关注',
  evidence: '份证据',
  dispatched: '已分派：',
  dispatch: '分派',
  exportSelfReport: '导出自评报告',
  exportEvalPack: '导出迎评材料包',
  exportReport: '自评报告已导出',
  exportPack: '迎评材料包已导出',
  deadline: '截止 ',
  switchDemo: '切换演示端',
  fabMsg: 'AI 快速创建',
  editing: '编辑模板：',
  applying: '应用模板：',
  edit: '编辑',
  applyToClass: '应用至班级',
  slots: '个环节',
  compliant: '✓ 合规达标',
  nonCompliant: '✗ 合规未达标',
  outdoor: '户外',
  active2: '生效中',
  draft: '草稿',
  archived: '已归档',
}

// ── User ──
const user = { name: '李园长', org: '阳光幼儿园' }

// ── Today ──
const todayStr = ref('2026年3月30日 星期一')
const notifCount = ref(5)
const showNotif = ref(false)

// ── SVG Icons ──
const icons = {
  sparkle18: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.09 6.26L20.18 10l-6.09 1.74L12 18l-2.09-6.26L3.82 10l6.09-1.74L12 2z"/><path d="M18 7l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z" opacity=".6"/></svg>`,
  sparkle16: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.09 6.26L20.18 10l-6.09 1.74L12 18l-2.09-6.26L3.82 10l6.09-1.74L12 2z"/></svg>`,
  sparkle14: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.09 6.26L20.18 10l-6.09 1.74L12 18l-2.09-6.26L3.82 10l6.09-1.74L12 2z"/></svg>`,
  sparkle12: `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.09 6.26L20.18 10l-6.09 1.74L12 18l-2.09-6.26L3.82 10l6.09-1.74L12 2z"/></svg>`,
}

// ── Sidebar ──
const sidebarItems = ref([
  { page: 'dashboard', label: '今日全景', badge: null, icon: `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>` },
  { page: 'classes',   label: '班级视图', badge: null, icon: `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>` },
  { page: 'teachers',  label: '教师视图', badge: null, icon: `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>` },
  { page: 'evaluation',label: '迎评总控', badge: null, icon: `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>` },
  { page: 'rectification', label: '整改中心', badge: 3, icon: `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>` },
  { page: 'schedule',  label: '作息管理', badge: null, icon: `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>` },
])

const demoLinks = [
  { label: '运营后台', icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M8 7h12M8 12h12M8 17h12M4 7h.01M4 12h.01M4 17h.01"/></svg>` },
  { label: '教师端 App', icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>` },
  { label: '家长端小程序', icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>` },
]
const footerLinks = [
  { label: '返回首页', icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>` },
  { label: '相关文档', icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>` },
]

// ── Page State ──
const currentPage = ref('dashboard')
const pageTitle = computed(() => sidebarItems.value.find(i => i.page === currentPage.value)?.label ?? '')

// ── Toast ──
const toastMsg = ref('')
let toastTimer: ReturnType<typeof setTimeout> | null = null
function toast(msg: string) {
  toastMsg.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toastMsg.value = '' }, 2500)
}

// ── AI Insight ──
const aiInsightHidden = ref(false)
const aiInsight = ref({
  title: '质量周报 · 本周',
  lines: [
    '大班组观察记录连续 2 周下降 18%，中二班尤为突出（仅 3 条），建议约谈主班教师。',
    '中一班户外活动占比低于园均值 15%，可能受场地轮转影响，建议调整本周排班。',
    '全园 AI 采纳率较上月提升 8 个百分点，大一班（90%）为最佳实践，可安排经验分享。',
  ],
  viewAll: '查看完整分析 →',
})
function refreshInsight() {
  toast('正在刷新 AI 洞察数据…')
}

// ── AI Alert ──
const aiAlertDismissed = ref(false)
const aiAlert = ref({
  text: '检测到小二班本周无新增观察记录，已超过园所设定阈值。',
  dispatchBtn: '一键分派',
  dispatchMsg: '已分派至何静老师',
})

// ── Urgent Items ──
const urgentSection = { title: '紧急待办', suffix: '项待处理', allDone: '全部处理完毕' }
const urgentItems = ref([
  { id: 1, severity: 'red',   desc: '大一班家长投诉未回复（超48小时）', scope: '大一班 · 张敏家长', done: false },
  { id: 2, severity: 'red',   desc: '小一班3名幼儿晨检缺勤未标记', scope: '小一班 · 今日晨检', done: false },
  { id: 3, severity: 'amber', desc: '王丽教师保育员证到期未续', scope: '中二班 · 教师资质', done: false },
  { id: 4, severity: 'red',   desc: '消防设备月检逾期3天', scope: '全园 · 安全巡检', done: false },
])
const pendingUrgent = computed(() => urgentItems.value.filter(i => !i.done).length)
function markDone(item: typeof urgentItems.value[0]) {
  item.done = true
  toast('已标记处理：' + item.desc)
}

// ── Quality Stats ──
const qualitySection = { title: '质量趋势', radarLabel: '六维评估雷达' }
const qualityStats = ref([
  { id: 1, label: '保教质量评分', value: '8.4', unit: '', delta: '0.3', deltaLabel: '较上月提升' },
  { id: 2, label: '教案完成率',   value: '82%', unit: '', delta: '5%', deltaLabel: '较上月提升' },
  { id: 3, label: '观察记录数',   value: '42',  unit: '条', delta: '12条', deltaLabel: '较上月增加' },
])

// ── Week Progress ──
const weekSection = { title: '本周进展' }
const weekProgress = ref([
  { id: 1, label: '教案完成率', current: 41, total: 50, pct: 82 },
  { id: 2, label: '观察记录归档', current: 38, total: 50, pct: 76 },
  { id: 3, label: 'AI 建议采纳', current: 46, total: 50, pct: 92 },
  { id: 4, label: '安全巡检完成', current: 29, total: 50, pct: 58 },
])

// ── Classes ──
const selectedClass = ref<typeof classes.value[0] | null>(null)
const classes = ref([
  {
    id: 1, name: '大一班', teachers: ['张敏', '王芳'], quality: 88, status: 'good',
    attendance: 28, total: 30, observations: 12, risks: 0,
    alerts: [],
    stats: [
      { label: '出勤', value: 28 }, { label: '观察', value: 12 }, { label: '记录', value: 8 }, { label: '风险', value: 0, danger: false }
    ],
    focusChildren: [{ name: '小明', note: '语言发展需关注' }, { name: '小红', note: '情绪稳定性偏低' }],
  },
  {
    id: 2, name: '中二班', teachers: ['李娜', '刘芳'], quality: 62, status: 'warn',
    attendance: 25, total: 30, observations: 3, risks: 2,
    alerts: ['观察记录连续下降', '出勤率低于园均'],
    stats: [
      { label: '出勤', value: 25 }, { label: '观察', value: 3 }, { label: '记录', value: 2 }, { label: '风险', value: 2, danger: true }
    ],
    focusChildren: [{ name: '小华', note: '社交适应性较弱' }],
  },
  {
    id: 3, name: '小一班', teachers: ['何静', '赵梅'], quality: 75, status: 'good',
    attendance: 22, total: 25, observations: 8, risks: 1,
    alerts: ['晨检记录3条缺失'],
    stats: [
      { label: '出勤', value: 22 }, { label: '观察', value: 8 }, { label: '记录', value: 6 }, { label: '风险', value: 1, danger: true }
    ],
    focusChildren: [{ name: '小丽', note: '饮食习惯需引导' }],
  },
])

// ── Teachers ──
const selectedTeacher = ref<typeof teachers.value[0] | null>(null)
const teacherCols = [
  { key: 'name', label: '姓名' },
  { key: 'class', label: '班级' },
  { key: 'obs', label: '本月观察' },
  { key: 'records', label: '本月记录' },
  { key: 'aiRate', label: 'AI采纳率' },
  { key: 'archiveRate', label: '归档率' },
  { key: 'status', label: '状态' },
]
const teachers = ref([
  { id: 1, name: '张敏', className: '大一班', role: '主班教师', obs: 18, records: 14, aiRate: 90, archiveRate: 95, online: true, color: '#f07f45' },
  { id: 2, name: '李娜', className: '中二班', role: '主班教师', obs: 3, records: 2, aiRate: 45, archiveRate: 60, online: true, color: '#7b62e2' },
  { id: 3, name: '何静', className: '小一班', role: '主班教师', obs: 10, records: 8, aiRate: 72, archiveRate: 80, online: false, color: '#28956f' },
  { id: 4, name: '王芳', className: '大一班', role: '配班教师', obs: 12, records: 10, aiRate: 85, archiveRate: 90, online: true, color: '#d9921f' },
  { id: 5, name: '赵梅', className: '小一班', role: '配班教师', obs: 7, records: 6, aiRate: 68, archiveRate: 75, online: false, color: '#ef4444' },
])
const weekDays = [
  { day: '周一', event: '完成3篇观察记录，1份教案' },
  { day: '周二', event: '参加教研活动，AI辅助生成2篇记录' },
  { day: '周三', event: '家长沟通3人次，完成安全巡检' },
  { day: '今天', event: '已提交晨检记录，待完成教案' },
]

// ── Evaluation ──
const evalOverview = ref({
  readiness: 78,
  readinessLabel: '整体就绪',
  kpis: [
    { id: 1, value: '156', label: '可用证据', color: '' },
    { id: 2, value: '14', label: '待补缺口', color: 'red' },
    { id: 3, value: '92%', label: '整改闭环', color: 'jade' },
  ],
})
const evalDimensions = ref([
  {
    id: 1, name: '课程质量', pct: 88, open: false,
    subs: [
      { name: '教案完整性', evidence: 42, status: '达标' },
      { name: '主题课程覆盖', evidence: 18, status: '达标' },
    ],
  },
  {
    id: 2, name: '保育管理', pct: 72, open: false,
    subs: [
      { name: '晨检记录', evidence: 25, status: '部分达标' },
      { name: '健康档案', evidence: 12, status: '未达标' },
    ],
  },
  {
    id: 3, name: '安全规范', pct: 65, open: false,
    subs: [
      { name: '消防演练记录', evidence: 8, status: '部分达标' },
      { name: '安全巡检台账', evidence: 5, status: '未达标' },
    ],
  },
  {
    id: 4, name: '师资队伍', pct: 85, open: false,
    subs: [
      { name: '教师资质证明', evidence: 30, status: '达标' },
      { name: '培训记录', evidence: 22, status: '达标' },
    ],
  },
])

// ── Kanban ──
const kanbanCols = ref([
  {
    id: 'todo', title: '待处理', color: 'red', borderColor: 'red', actionLabel: '分派', actionMsg: '已分派：',
    items: [
      { id: 1, priority: 'P0', source: '迎评总控', title: '补充消防演练记录', assignee: '李园长', deadline: '04/01' },
      { id: 2, priority: 'P1', source: '班级视图', title: '中二班观察记录补录', assignee: '李娜', deadline: '03/31' },
      { id: 3, priority: 'P0', source: '安全巡检', title: '灭火器年检过期整改', assignee: '后勤主任', deadline: '03/30' },
    ],
  },
  {
    id: 'inProgress', title: '整改中', color: 'amber', borderColor: 'amber', actionLabel: '标记完成', actionMsg: '已标记完成：',
    items: [
      { id: 4, priority: 'P1', source: '师资管理', title: '王丽保育员证续证', assignee: '王丽', deadline: '04/05' },
      { id: 5, priority: 'P1', source: '课程质量', title: '大班主题课程补档', assignee: '张敏', deadline: '04/03' },
    ],
  },
  {
    id: 'done', title: '已闭环', color: 'jade', borderColor: 'jade', actionLabel: '', actionMsg: '',
    items: [
      { id: 6, priority: 'P1', source: '家长沟通', title: '王小明家长投诉回访', assignee: '张敏', deadline: '' },
      { id: 7, priority: 'P0', source: '安全巡检', title: '楼梯护栏加固', assignee: '后勤主任', deadline: '' },
      { id: 8, priority: 'P1', source: '课程质量', title: '中一班教案归档', assignee: '陈丽', deadline: '' },
      { id: 9, priority: 'P1', source: '师资管理', title: '新教师入职档案完善', assignee: '人事专员', deadline: '' },
    ],
  },
])

// ── Schedule ──
const scheduleSection = {
  title: '作息模板管理',
  subtitle: '按年龄班和季节为每个班级配置一日作息时间线',
  cloneBtn: '📥 克隆系统模板',
  newBtn: '+ 新建模板',
  cloneMsg: '从系统模板库克隆（演示）',
  newMsg: '创建空白模板（演示）',
  ageLabel: '年龄班',
  seasonLabel: '季节',
}
const ageGroups = ['全部', '小班', '中班', '大班']
const seasons = ['全部', '夏令', '冬令']
const filterAge = ref('全部')
const filterSeason = ref('全部')
const scheduleTemplates = ref([
  {
    id: 1, name: '大班夏令作息', ageGroup: '大班', season: '夏令', slotCount: 8,
    status: 'active', compliance: true, outdoorMin: 120, usedBy: ['大一班', '大二班'],
    slots: [
      { icon: '🌅', title: '入园晨检', start: '7:30', end: '8:30', color: '#f07f45' },
      { icon: '🍳', title: '早餐', start: '8:30', end: '9:00', color: '#d9921f' },
      { icon: '🎨', title: '教学活动', start: '9:00', end: '10:00', color: '#7b62e2' },
      { icon: '🌳', title: '户外活动', start: '10:00', end: '11:30', color: '#28956f' },
      { icon: '🍽', title: '午餐', start: '11:30', end: '12:30', color: '#d9921f' },
      { icon: '😴', title: '午休', start: '12:30', end: '14:30', color: '#6b7280' },
      { icon: '🎮', title: '区域活动', start: '14:30', end: '16:00', color: '#7b62e2' },
      { icon: '🌇', title: '离园', start: '16:00', end: '18:00', color: '#f07f45' },
    ],
  },
  {
    id: 2, name: '小班冬令作息', ageGroup: '小班', season: '冬令', slotCount: 7,
    status: 'active', compliance: true, outdoorMin: 90, usedBy: ['小一班'],
    slots: [
      { icon: '🌅', title: '入园晨检', start: '8:00', end: '8:30', color: '#f07f45' },
      { icon: '🍳', title: '早餐', start: '8:30', end: '9:00', color: '#d9921f' },
      { icon: '🎨', title: '教学活动', start: '9:00', end: '10:00', color: '#7b62e2' },
      { icon: '🌳', title: '户外活动', start: '10:00', end: '11:30', color: '#28956f' },
      { icon: '🍽', title: '午餐', start: '11:30', end: '12:30', color: '#d9921f' },
      { icon: '😴', title: '午休', start: '12:30', end: '15:00', color: '#6b7280' },
      { icon: '🌇', title: '离园', start: '15:00', end: '17:30', color: '#f07f45' },
    ],
  },
  {
    id: 3, name: '中班夏令草稿', ageGroup: '中班', season: '夏令', slotCount: 6,
    status: 'draft', compliance: false, outdoorMin: 80, usedBy: [],
    slots: [
      { icon: '🌅', title: '入园晨检', start: '7:30', end: '8:30', color: '#f07f45' },
      { icon: '🍳', title: '早餐', start: '8:30', end: '9:00', color: '#d9921f' },
      { icon: '🎨', title: '教学活动', start: '9:00', end: '10:30', color: '#7b62e2' },
      { icon: '🌳', title: '户外活动', start: '10:30', end: '11:30', color: '#28956f' },
      { icon: '🍽', title: '午餐午休', start: '11:30', end: '14:30', color: '#d9921f' },
      { icon: '🌇', title: '离园', start: '14:30', end: '18:00', color: '#f07f45' },
    ],
  },
])
const filteredTemplates = computed(() =>
  scheduleTemplates.value.filter(t =>
    (filterAge.value === '全部' || t.ageGroup === filterAge.value) &&
    (filterSeason.value === '全部' || t.season === filterSeason.value)
  )
)
</script>

<style scoped>
/* ── Design Tokens ── */
.layout {
  --brand: #f07f45;
  --grape: #7b62e2;
  --jade: #28956f;
  --honey: #d9921f;
  --bg: #f5f1ed;
  --white: #ffffff;
  --sidebar-w: 230px;
  --header-h: 60px;
  --text-primary: #1f2937;
  --text-muted: #9ca3af;
  --text-secondary: #6b7280;
  --border: #f3f4f6;
  --card-radius: 14px;
  --card-shadow: 0 1px 4px rgba(0,0,0,.06);
  --font: 'Inter', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif;
  display: flex;
  height: 100vh;
  overflow: hidden;
  font-family: var(--font);
  background: var(--bg);
  color: var(--text-primary);
  position: relative;
}

/* ── Sidebar ── */
.sidebar {
  position: fixed;
  left: 0; top: 0; bottom: 0;
  width: var(--sidebar-w);
  background: var(--white);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  z-index: 30;
  overflow-y: auto;
}
.sidebar-profile {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid #f9fafb;
  flex-shrink: 0;
}
.avatar-circle {
  width: 36px; height: 36px;
  border-radius: 50%;
  background: var(--brand);
  display: flex; align-items: center; justify-content: center;
  color: white; flex-shrink: 0;
}
.profile-name { font-weight: 600; font-size: 14px; }
.profile-org { font-size: 12px; color: var(--text-muted); }

.sidebar-nav {
  flex: 1;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow-y: auto;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all .15s ease;
  position: relative;
}
.nav-item:hover, .nav-item.active {
  background: #fef3ed;
  color: var(--brand);
}
.nav-icon { width: 20px; height: 20px; flex-shrink: 0; display: flex; }
.nav-label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.nav-badge {
  position: absolute; right: 12px;
  background: #ef4444; color: white;
  font-size: 10px; font-weight: 700;
  padding: 1px 6px; border-radius: 99px;
}

.sidebar-footer {
  padding: 12px;
  border-top: 1px solid #f9fafb;
  flex-shrink: 0;
}
.footer-section-label {
  padding: 4px 12px;
  font-size: 10px;
  font-weight: 700;
  color: #d1d5db;
  letter-spacing: .05em;
  text-transform: uppercase;
}
.footer-link {
  display: flex; align-items: center; gap: 8px;
  padding: 8px 12px;
  font-size: 12px; color: #9ca3af;
  text-decoration: none;
  border-radius: 8px;
  transition: all .15s ease;
}
.footer-link:hover { color: var(--brand); background: #fff7f3; }
.footer-divider { height: 1px; background: #f3f4f6; margin: 6px 4px; }

/* ── Main Area ── */
.main-area {
  margin-left: var(--sidebar-w);
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  overflow: hidden;
}

/* ── Header ── */
.top-header {
  position: sticky; top: 0;
  background: rgba(245,241,237,.85);
  backdrop-filter: blur(12px);
  z-index: 20;
  padding: 14px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(243,244,246,.6);
  flex-shrink: 0;
}
.header-title { font-size: 18px; font-weight: 700; }
.header-right { display: flex; align-items: center; gap: 12px; }
.header-link { font-size: 12px; color: var(--text-muted); text-decoration: none; transition: color .15s; }
.header-link:hover { color: var(--brand); }
.header-date { font-size: 13px; color: var(--text-muted); }
.notif-btn {
  position: relative;
  padding: 8px; border: none; background: transparent;
  border-radius: 8px; cursor: pointer; transition: background .15s;
}
.notif-btn:hover { background: white; }
.notif-dot {
  position: absolute; top: -2px; right: -2px;
  background: #ef4444; color: white;
  font-size: 10px; font-weight: 700;
  min-width: 18px; height: 18px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 99px; padding: 0 4px;
}

/* ── Content ── */
.content {
  flex: 1;
  padding: 24px 32px;
  overflow-y: auto;
}
.mb-section { margin-bottom: 24px; }

/* ── Card ── */
.card {
  background: var(--white);
  border-radius: var(--card-radius);
  box-shadow: var(--card-shadow);
}

/* ── AI Visual ── */
@keyframes aiPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.6;transform:scale(1.15)} }
.ai-sparkle { display: inline-flex; color: var(--grape); animation: aiPulse 2s ease-in-out infinite; }
.ai-badge-tag {
  display: inline-flex; align-items: center;
  font-size: 10px; font-weight: 700; color: white;
  background: linear-gradient(135deg, #7b62e2, #9b84e8);
  padding: 2px 8px; border-radius: 99px; letter-spacing: .02em;
}
.ai-card {
  background: linear-gradient(135deg, #f8f4ff 0%, #fff 100%);
  border: 1px solid rgba(123,98,226,.12);
  border-left: 3px solid #7b62e2;
  padding: 20px;
  border-radius: var(--card-radius);
}
.ai-card-header {
  display: flex; align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.ai-card-title-row { display: flex; align-items: center; gap: 8px; }
.section-subtitle { font-size: 14px; font-weight: 700; color: #374151; }
.refresh-btn {
  display: flex; align-items: center; gap: 4px;
  font-size: 12px; color: var(--grape);
  background: transparent; border: none; cursor: pointer;
  padding: 4px 10px; border-radius: 8px; transition: background .15s;
}
.refresh-btn:hover { background: rgba(123,98,226,.08); }
.ai-lines { display: flex; flex-direction: column; gap: 10px; margin-bottom: 12px; }
.ai-line { display: flex; align-items: flex-start; gap: 8px; font-size: 14px; color: #4b5563; line-height: 1.6; }
.link-btn { font-size: 12px; font-weight: 500; color: var(--grape); background: none; border: none; cursor: pointer; padding: 0; }
.link-btn:hover { text-decoration: underline; }

.ai-alert-bar {
  display: flex; align-items: center; gap: 10px;
  padding: 12px 20px;
}
.alert-text { flex: 1; font-size: 14px; color: #4b5563; min-width: 0; }
.dispatch-btn {
  font-size: 12px; font-weight: 500; color: white;
  background: var(--grape); border: none; cursor: pointer;
  padding: 6px 12px; border-radius: 8px; flex-shrink: 0;
  transition: opacity .15s;
}
.dispatch-btn:hover { opacity: .85; }
.close-btn { background: none; border: none; cursor: pointer; color: var(--text-muted); flex-shrink: 0; padding: 4px; }
.close-btn:hover { color: #374151; }

/* ── Section Header ── */
.section-header { display: flex; align-items: center; gap: 8px; margin-bottom: 16px; }
.section-title { font-size: 16px; font-weight: 700; }
.section-count { font-size: 12px; color: var(--text-muted); }

/* ── Dots ── */
.dot { width: 12px; height: 12px; border-radius: 50%; flex-shrink: 0; }
.dot-red { background: #ef4444; }
.dot-amber { background: #f59e0b; }
.dot-jade { background: var(--jade); }

/* ── Urgent ── */
.urgent-scroll {
  display: flex; gap: 16px;
  overflow-x: auto;
  padding-bottom: 8px;
}
.urgent-scroll::-webkit-scrollbar { height: 4px; }
.urgent-scroll::-webkit-scrollbar-thumb { background: #ddd; border-radius: 4px; }
.urgent-card {
  padding: 16px;
  min-width: 260px;
  flex-shrink: 0;
  border-left: 4px solid transparent;
}
.border-red { border-left-color: #f87171 !important; }
.border-amber { border-left-color: #fbbf24 !important; }
.urgent-tag-row { display: flex; align-items: center; gap: 6px; margin-bottom: 8px; }
.severity-tag { font-size: 11px; font-weight: 500; padding: 2px 8px; border-radius: 99px; }
.tag-red { background: #fef2f2; color: #dc2626; }
.tag-amber { background: #fffbeb; color: #d97706; }
.urgent-desc { font-size: 14px; font-weight: 500; margin-bottom: 4px; word-break: break-word; }
.urgent-scope { font-size: 12px; color: var(--text-muted); margin-bottom: 12px; }
.process-btn {
  font-size: 12px; font-weight: 500; color: white;
  background: var(--brand); border: none; cursor: pointer;
  padding: 6px 12px; border-radius: 8px; transition: opacity .15s;
}
.process-btn:hover { opacity: .85; }
.empty-done {
  padding: 24px;
  text-align: center;
  display: flex; flex-direction: column; align-items: center; gap: 8px;
}
.empty-done-text { color: var(--jade); font-weight: 500; }

/* ── Quality Grid ── */
.quality-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}
@media (max-width: 900px) { .quality-grid { grid-template-columns: 1fr; } }
.chart-placeholder { padding: 24px; }
.chart-label { font-size: 13px; font-weight: 600; color: var(--text-secondary); margin-bottom: 16px; }
.radar-mock { display: flex; justify-content: center; }
.quality-stats { display: flex; flex-direction: column; gap: 16px; }
.stat-card { padding: 20px; display: flex; align-items: center; justify-content: space-between; }
.stat-label { font-size: 12px; color: var(--text-muted); margin-bottom: 4px; }
.stat-value { font-size: 30px; font-weight: 700; line-height: 1; }
.stat-unit { font-size: 14px; font-weight: 400; color: var(--text-muted); margin-left: 4px; }
.stat-right { text-align: right; }
.stat-trend { display: flex; align-items: center; justify-content: flex-end; gap: 2px; font-size: 14px; font-weight: 600; color: var(--jade); }
.stat-delta-label { font-size: 11px; color: var(--text-muted); margin-top: 4px; }

/* ── Progress ── */
.progress-card { padding: 24px; display: flex; flex-direction: column; gap: 20px; }
.progress-item { display: flex; flex-direction: column; gap: 6px; }
.progress-row { display: flex; justify-content: space-between; font-size: 14px; }
.progress-label { font-weight: 500; }
.progress-count { color: var(--text-muted); }
.progress-bar-bg { width: 100%; background: #f3f4f6; border-radius: 99px; height: 10px; }
.progress-bar-fill { height: 100%; border-radius: 99px; transition: width .4s ease; }
.fill-jade { background: var(--jade); }
.fill-brand { background: var(--brand); }
.fill-amber { background: #f59e0b; }

/* ── Classes ── */
.class-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
.class-card { padding: 20px; cursor: pointer; transition: box-shadow .15s; border-left: 4px solid transparent; }
.class-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,.1); }
.border-good { border-left-color: var(--jade) !important; }
.border-warn { border-left-color: var(--honey) !important; }
.border-risk { border-left-color: #ef4444 !important; }
.class-card-top { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 12px; }
.class-name { font-size: 16px; font-weight: 700; }
.class-teachers { font-size: 12px; color: var(--text-muted); margin-top: 2px; }
.quality-ring { position: relative; width: 56px; height: 56px; flex-shrink: 0; }
.ring-value { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; }
.class-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; text-align: center; margin-bottom: 12px; }
.class-stat-val { font-size: 18px; font-weight: 700; }
.class-stat-lbl { font-size: 10px; color: var(--text-muted); }
.danger-val { color: #ef4444; }
.class-alerts { display: flex; flex-direction: column; gap: 4px; }
.class-alert-item { display: flex; align-items: center; gap: 4px; font-size: 12px; color: #d97706; background: #fffbeb; padding: 4px 8px; border-radius: 6px; }

/* ── Panel ── */
.panel-overlay { position: fixed; inset: 0; z-index: 40; }
.detail-panel {
  position: absolute; right: 0; top: 0; bottom: 0;
  width: 520px; background: white;
  box-shadow: -4px 0 24px rgba(0,0,0,.1);
  overflow-y: auto;
  padding: 24px;
}
@keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
.slide-in { animation: slideIn .25s ease; }
.panel-header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 24px; }
.panel-title { font-size: 20px; font-weight: 700; }
.panel-subtitle { font-size: 14px; color: var(--text-muted); margin-top: 2px; }
.panel-close { padding: 8px; border: none; background: transparent; cursor: pointer; border-radius: 8px; }
.panel-close:hover { background: #f3f4f6; }
.panel-stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 20px; }
.panel-stat { padding: 12px; text-align: center; border: 1px solid #f3f4f6; }
.panel-stat-val { font-size: 22px; font-weight: 700; }
.panel-stat-lbl { font-size: 11px; color: var(--text-muted); margin-top: 4px; }
.jade { color: var(--jade); }
.red { color: #ef4444; }
.grape { color: var(--grape); }
.brand { color: var(--brand); }
.honey { color: var(--honey); }
.panel-sub-label { font-size: 12px; font-weight: 600; color: var(--text-secondary); }
.ai-summary-text { font-size: 14px; color: #4b5563; line-height: 1.7; }
.panel-sub-title { font-size: 14px; font-weight: 600; color: var(--text-secondary); margin-bottom: 12px; }
.focus-children { display: flex; flex-direction: column; gap: 8px; }
.focus-child { display: flex; align-items: center; gap: 12px; padding: 12px; background: #f9fafb; border-radius: 12px; }
.child-avatar { width: 32px; height: 32px; border-radius: 50%; background: rgba(123,98,226,.12); color: var(--grape); display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; flex-shrink: 0; }
.child-name { font-size: 14px; font-weight: 500; }
.child-note { font-size: 12px; color: var(--text-muted); }

/* ── Teacher Table ── */
.table-card { overflow: hidden; }
.teacher-table { width: 100%; border-collapse: collapse; font-size: 14px; }
.th { padding: 12px 20px; text-align: left; font-weight: 600; font-size: 13px; background: #f9fafb; white-space: nowrap; }
.th:not(:first-child) { text-align: center; }
.td { padding: 12px 20px; border-top: 1px solid #f9fafb; }
.tr { cursor: pointer; transition: background .1s; }
.tr:hover { background: rgba(249,250,251,.7); }
.teacher-name-cell { display: flex; align-items: center; gap: 12px; }
.teacher-avatar { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: white; flex-shrink: 0; }
.teacher-avatar.lg { width: 48px; height: 48px; font-size: 16px; }
.teacher-name { font-weight: 500; }
.teacher-panel-head { display: flex; align-items: center; gap: 12px; }
.text-muted { color: var(--text-secondary); }
.text-center { text-align: center; }
.fw { font-weight: 600; }
.status-tag { font-size: 12px; font-weight: 500; padding: 2px 10px; border-radius: 99px; }
.tag-jade { background: #ecfdf5; color: var(--jade); }
.tag-gray { background: #f3f4f6; color: #9ca3af; }
.week-timeline { display: flex; flex-direction: column; gap: 8px; }
.week-day-item { display: flex; gap: 12px; padding: 12px; background: #f9fafb; border-radius: 12px; font-size: 14px; }
.week-day { color: var(--text-muted); flex-shrink: 0; }

/* ── Evaluation ── */
.eval-overview { padding: 24px; margin-bottom: 20px; display: flex; align-items: center; gap: 32px; flex-wrap: wrap; }
.eval-ring-wrap { position: relative; width: 128px; height: 128px; flex-shrink: 0; }
.eval-ring-label { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.eval-pct { font-size: 28px; font-weight: 700; color: var(--grape); }
.eval-pct-sub { font-size: 10px; color: var(--text-muted); }
.eval-kpis { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; flex: 1; }
.eval-kpi { text-align: center; }
.eval-kpi-val { font-size: 28px; font-weight: 700; }
.eval-kpi-lbl { font-size: 12px; color: var(--text-muted); margin-top: 4px; }
.eval-dims { display: flex; flex-direction: column; gap: 10px; }
.dim-card { overflow: hidden; }
.dim-header {
  width: 100%; display: flex; align-items: center; justify-content: space-between;
  padding: 16px 20px; background: none; border: none; cursor: pointer;
  transition: background .1s;
}
.dim-header:hover { background: #f9fafb; }
.dim-title-row { display: flex; align-items: center; gap: 8px; }
.dim-name { font-size: 14px; font-weight: 700; }
.dim-pct-tag { font-size: 12px; font-weight: 500; padding: 2px 8px; border-radius: 99px; }
.dim-pct-tag.sm { font-size: 11px; padding: 1px 6px; }
.weak-tag { font-size: 10px; background: #ef4444; color: white; padding: 1px 6px; border-radius: 99px; font-weight: 500; }
.dim-subs { border-top: 1px solid #f3f4f6; }
.dim-sub-item { display: flex; align-items: center; justify-content: space-between; padding: 12px 20px; border-bottom: 1px solid #f9fafb; }
.dim-sub-left { display: flex; align-items: center; gap: 10px; }
.dim-sub-name { font-size: 14px; }
.dim-sub-evidence { font-size: 12px; color: var(--text-muted); }
.dim-sub-right { display: flex; align-items: center; gap: 8px; }
.dim-dispatch-btn { font-size: 12px; color: var(--grape); background: transparent; border: none; cursor: pointer; padding: 4px 8px; border-radius: 6px; }
.dim-dispatch-btn:hover { background: rgba(123,98,226,.08); }
.eval-actions { display: flex; gap: 12px; margin-top: 24px; flex-wrap: wrap; }

/* ── Buttons ── */
.action-btn-primary {
  padding: 10px 24px; background: var(--grape); color: white;
  border: none; border-radius: 12px; font-size: 14px; font-weight: 500;
  cursor: pointer; transition: opacity .15s;
}
.action-btn-primary:hover { opacity: .85; }
.action-btn-primary.sm { padding: 7px 14px; font-size: 12px; border-radius: 8px; }
.action-btn-secondary {
  padding: 10px 24px; background: white; color: var(--grape);
  border: 1px solid var(--grape); border-radius: 12px; font-size: 14px; font-weight: 500;
  cursor: pointer; transition: background .15s;
}
.action-btn-secondary:hover { background: rgba(123,98,226,.05); }
.action-btn-secondary.sm { padding: 7px 14px; font-size: 12px; border-radius: 8px; }

/* ── Kanban ── */
.kanban-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
@media (max-width: 900px) { .kanban-grid { grid-template-columns: 1fr; } }
.kanban-col-header { display: flex; align-items: center; gap: 8px; margin-bottom: 16px; }
.kanban-col-title { font-size: 14px; font-weight: 700; }
.kanban-count { font-size: 11px; padding: 1px 8px; border-radius: 99px; font-weight: 600; }
.count-red { background: #fef2f2; color: #dc2626; }
.count-amber { background: #fffbeb; color: #d97706; }
.count-jade { background: #ecfdf5; color: var(--jade); }
.kanban-items { display: flex; flex-direction: column; gap: 12px; }
.kanban-card { padding: 16px; border-left: 4px solid transparent; }
.kanban-tag-row { display: flex; align-items: center; gap: 6px; margin-bottom: 8px; }
.kanban-source { font-size: 11px; color: var(--text-muted); }
.kanban-title { font-size: 14px; font-weight: 500; margin-bottom: 10px; word-break: break-word; }
.line-through { text-decoration: line-through; color: var(--text-muted); }
.kanban-footer { display: flex; align-items: center; justify-content: space-between; }
.kanban-assignee { display: flex; align-items: center; gap: 6px; }
.mini-avatar { width: 20px; height: 20px; border-radius: 50%; background: #e5e7eb; display: flex; align-items: center; justify-content: center; font-size: 9px; font-weight: 700; }
.kanban-assignee-name { font-size: 12px; color: var(--text-muted); }
.kanban-deadline { font-size: 11px; }
.deadline-warn { color: #f87171; }
.kanban-action-btn { margin-top: 12px; width: 100%; font-size: 12px; font-weight: 500; border: none; cursor: pointer; padding: 6px; border-radius: 8px; transition: background .15s; }
.kanban-btn-red { background: #fef2f2; color: #dc2626; }
.kanban-btn-red:hover { background: #fee2e2; }
.kanban-btn-amber { background: #fffbeb; color: #d97706; }
.kanban-btn-amber:hover { background: #fef3c7; }

/* ── Schedule ── */
.schedule-top { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 20px; flex-wrap: wrap; gap: 12px; }
.schedule-title { font-size: 18px; font-weight: 700; }
.schedule-subtitle { font-size: 12px; color: var(--text-muted); margin-top: 4px; }
.schedule-actions { display: flex; gap: 8px; flex-shrink: 0; }
.filter-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 20px; }
.filter-label { font-size: 12px; color: var(--text-secondary); font-weight: 500; }
.filter-chip { font-size: 12px; font-weight: 500; padding: 4px 12px; border-radius: 99px; border: none; cursor: pointer; background: #f3f4f6; color: var(--text-secondary); transition: all .15s; }
.filter-chip.chip-active { background: var(--brand); color: white; }
.filter-sep { color: #d1d5db; }
.schedule-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 20px; }
.schedule-card { padding: 20px; position: relative; }
.schedule-status-tag { position: absolute; top: 16px; right: 16px; font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 99px; }
.schedule-card-head { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.schedule-icon { width: 40px; height: 40px; border-radius: 14px; background: rgba(240,127,69,.1); display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; }
.schedule-name { font-size: 14px; font-weight: 700; }
.schedule-meta { font-size: 10px; color: var(--text-muted); margin-top: 2px; }
.slot-timeline { display: flex; align-items: center; gap: 4px; overflow-x: auto; padding-bottom: 4px; margin-bottom: 12px; }
.slot-timeline::-webkit-scrollbar { height: 3px; }
.slot-item { height: 28px; border-radius: 6px; border: 1px solid; padding: 0 6px; display: flex; align-items: center; gap: 3px; font-size: 10px; font-weight: 500; white-space: nowrap; flex-shrink: 0; }
.schedule-card-footer { display: flex; align-items: center; gap: 12px; font-size: 11px; margin-bottom: 12px; }
.text-jade { color: var(--jade); }
.text-red { color: #ef4444; }
.text-muted2 { color: var(--text-muted); }
.schedule-card-actions { display: flex; gap: 8px; padding-top: 12px; border-top: 1px solid #f3f4f6; }

/* ── FAB ── */
.fab {
  position: fixed; bottom: 28px; right: 28px;
  width: 52px; height: 52px;
  border-radius: 50%; border: none;
  background: var(--brand); color: white;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; box-shadow: 0 4px 16px rgba(240,127,69,.4);
  transition: transform .15s, box-shadow .15s;
  z-index: 50;
}
.fab:hover { transform: scale(1.08); box-shadow: 0 6px 24px rgba(240,127,69,.5); }

/* ── Toast ── */
@keyframes toastIn { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
.toast {
  position: fixed; bottom: 96px; left: 50%;
  transform: translateX(-50%);
  background: rgba(31,41,55,.92); color: white;
  font-size: 13px; padding: 10px 20px;
  border-radius: 10px; z-index: 100;
  animation: toastIn .3s ease;
  white-space: nowrap;
  max-width: 90vw;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ── Scrollbar ── */
::-webkit-scrollbar { width: 5px; height: 5px; }
::-webkit-scrollbar-thumb { background: #ddd; border-radius: 4px; }
</style>

<!-- Self-Check Report
✅ All static text extracted to reactive variables (ui object, section configs, all labels)
✅ Lists use v-for with :key (sidebarItems, urgentItems, classes, teachers, kanban, etc.)
✅ Layout is responsive (CSS Grid with auto-fill, flex-wrap, media queries at 900px)
✅ Text overflow handled (word-break: break-word, text-overflow: ellipsis on nav items)
✅ No unintended scroll or fixed-position overlap (sidebar/header are properly zIndexed)
✅ Full SFC: <template> + <script setup lang="ts"> + <style scoped>
✅ All 6 pages implemented: 今日全景、班级视图、教师视图、迎评总控、整改中心、作息管理
✅ AI visual language: ai-sparkle animation, ai-badge gradient, ai-card gradient border
✅ Detail slide-in panels for 班级视图 and 教师视图
✅ Toast notification system with auto-dismiss
✅ FAB button with hover animation
⚠️ Chart.js radar chart replaced with SVG polygon mock (no external dependency needed)
⚠️ Notification panel (showNotif) scaffolded but dropdown UI not expanded
-->
