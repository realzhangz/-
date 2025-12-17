<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import AppHeader from './components/AppHeader.vue'
import StatsGrid from './components/StatsGrid.vue'
import TodayStatus from './components/TodayStatus.vue'
import HabitManagement from './components/HabitManagement.vue'
import DiarySection from './components/DiarySection.vue'
import KnowledgeSection from './components/KnowledgeSection.vue'
import DataAnalysis from './components/DataAnalysis.vue'
import PrivacyLock from './components/PrivacyLock.vue'
import FullscreenEditor from './components/FullscreenEditor.vue'
import { useHabitStore } from './stores/useHabitStore'

// 使用store
const store = useHabitStore()

// 应用状态管理
const showFullscreenEditor = ref(false)
const fullscreenEditorType = ref('diary')
const fullscreenEditorTitle = ref('今日日记')

// 计算属性
const isPrivacyMode = computed(() => store.isPrivacyMode)

// 处理解锁
const handleUnlock = () => {
  store.isPrivacyMode = false
}

// 初始化应用
onMounted(() => {
  store.initializeApp()
  
  // 检查隐私锁定
  const lastUnlockTime = localStorage.getItem('habit_lastUnlockTime')
  const now = new Date().getTime()
  const lockTimeout = 30 * 60 * 1000 // 30分钟自动锁定

  if (!lastUnlockTime || (now - parseInt(lastUnlockTime) > lockTimeout)) {
    store.isPrivacyMode = true
  }
})
</script>

<template>
  <div id="app">
    <!-- 隐私保护遮罩层 -->
    <PrivacyLock v-if="isPrivacyMode" @unlock="handleUnlock" />

    <!-- 隐私切换按钮 -->
    <button 
      class="privacy-toggle" 
      v-if="!store.isPrivacyMode"
      @click="store.isPrivacyMode = true"
    >
      <i class="fas fa-eye-slash"></i>
    </button>

    <!-- 头部 -->
    <AppHeader />

    <!-- 主要内容 -->
    <main class="main-content">
      <div class="container">
        <!-- 统计卡片 -->
        <StatsGrid />

        <!-- 今日状态 -->
        <TodayStatus />

        <!-- 习惯管理 -->
        <HabitManagement />

        <!-- 日记 -->
        <DiarySection />

        <!-- 知识收获 -->
        <KnowledgeSection />

        <!-- 数据分析 -->
        <DataAnalysis />
      </div>
    </main>

    <!-- 全屏编辑器 -->
    <FullscreenEditor 
      v-if="showFullscreenEditor"
      :type="fullscreenEditorType"
      :title="fullscreenEditorTitle"
      @close="showFullscreenEditor = false"
    />
  </div>
</template>

<style>
/* 从原HTML文件中提取的CSS样式 */
:root {
  /* 品牌色系 */
  --primary-gradient: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  --secondary-gradient: linear-gradient(135deg, #ec4899 0%, #d946ef 100%);
  --success-gradient: linear-gradient(135deg, #10b981 0%, #059669 100%);
  --warning-gradient: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  --danger-gradient: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  --knowledge-gradient: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  --info-gradient: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  
  --primary-color: #6366f1;
  --secondary-color: #8b5cf6;
  --accent-color: #ec4899;
  --success-color: #10b981;
  --warning-color: #f59e0b;
  --danger-color: #ef4444;
  --info-color: #3b82f6;
  --knowledge-color: #8b5cf6;
  
  /* 浅色主题 */
  --bg-primary: #ffffff;
  --bg-secondary: #f8fafc;
  --bg-tertiary: #f1f5f9;
  --bg-card: #ffffff;
  --bg-hover: rgba(99, 102, 241, 0.05);
  --bg-overlay: rgba(0, 0, 0, 0.5);
  
  --text-primary: #1e293b;
  --text-secondary: #64748b;
  --text-tertiary: #94a3b8;
  --text-muted: #cbd5e1;
  
  --border-color: #e2e8f0;
  --border-light: #f1f5f9;
  --border-dark: #cbd5e1;
  
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  --shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  --shadow-inner: inset 0 2px 4px 0 rgba(0, 0, 0, 0.06);
  
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-full: 9999px;
  
  --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-normal: 250ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-slow: 350ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-bounce: 450ms cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

[data-theme="dark"] {
  /* 深色主题 */
  --bg-primary: #0f172a;
  --bg-secondary: #1e293b;
  --bg-tertiary: #334155;
  --bg-card: #1e293b;
  --bg-hover: rgba(99, 102, 241, 0.1);
  --bg-overlay: rgba(0, 0, 0, 0.75);
  
  --text-primary: #f1f5f9;
  --text-secondary: #cbd5e1;
  --text-tertiary: #94a3b8;
  --text-muted: #475569;
  
  --border-color: #334155;
  --border-light: #475569;
  --border-dark: #1e293b;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  line-height: 1.6;
  font-weight: 400;
  min-height: 100vh;
  transition: var(--transition-normal);
  overflow-x: hidden;
}

/* 隐私保护遮罩层 */
.privacy-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--bg-overlay);
  backdrop-filter: blur(10px);
  z-index: 3000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.privacy-overlay.hidden {
  display: none;
}

.privacy-lock {
  background: var(--bg-card);
  border-radius: var(--radius-xl);
  padding: 40px;
  box-shadow: var(--shadow-2xl);
  text-align: center;
  max-width: 400px;
  width: 100%;
}

.privacy-lock i {
  font-size: 48px;
  color: var(--primary-color);
  margin-bottom: 20px;
}

.privacy-lock h2 {
  color: var(--text-primary);
  margin-bottom: 16px;
}

.privacy-lock p {
  color: var(--text-secondary);
  margin-bottom: 24px;
}

.pin-input {
  width: 100%;
  padding: 16px;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-md);
  background: var(--bg-secondary);
  color: var(--text-primary);
  font-size: 18px;
  text-align: center;
  margin-bottom: 20px;
  transition: var(--transition-fast);
}

.pin-input:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
}

.pin-button {
  width: 100%;
  padding: 16px;
  background: var(--primary-gradient);
  color: white;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  font-weight: 600;
  font-size: 16px;
  transition: var(--transition-normal);
}

.pin-button:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

/* 模糊遮罩模式 */
body.blurred .main-content,
body.blurred .app-header {
  filter: blur(8px);
  pointer-events: none;
  user-select: none;
}

.privacy-toggle {
  position: fixed;
  top: 20px;
  right: 20px;
  background: var(--primary-gradient);
  color: white;
  border: none;
  border-radius: var(--radius-full);
  width: 50px;
  height: 50px;
  cursor: pointer;
  z-index: 1500;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-lg);
  transition: var(--transition-normal);
}

.privacy-toggle:hover {
  transform: scale(1.1);
}

/* 全屏编辑器样式 */
.fullscreen-editor {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--bg-primary);
  z-index: 2000;
  display: none;
  flex-direction: column;
  padding: 20px;
  overflow: hidden;
  animation: fadeIn 0.3s ease-out;
}

.fullscreen-editor.active {
  display: flex;
}

.fullscreen-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
  border-bottom: 2px solid var(--border-color);
  margin-bottom: 20px;
}

.fullscreen-title {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 12px;
}

.fullscreen-controls {
  display: flex;
  gap: 12px;
}

.fullscreen-textarea {
  flex: 1;
  width: 100%;
  padding: 24px;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-lg);
  background: var(--bg-secondary);
  color: var(--text-primary);
  font-size: 18px;
  line-height: 1.8;
  resize: none;
  font-family: inherit;
  transition: var(--transition-normal);
  margin-bottom: 20px;
}

.fullscreen-textarea:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
}

/* 容器系统 - 重新设计 */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

@media (max-width: 768px) {
  .container {
    padding: 0 16px;
  }
}

/* 头部设计 */
.app-header {
  background: var(--primary-gradient);
  backdrop-filter: blur(20px);
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: var(--shadow-lg);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
  gap: 24px;
}

.app-title {
  display: flex;
  align-items: center;
  gap: 16px;
  color: white;
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.app-title i {
  background: rgba(255, 255, 255, 0.2);
  padding: 12px;
  border-radius: var(--radius-md);
  backdrop-filter: blur(10px);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

/* 主要内容区布局优化 */
.main-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 32px 0;
}

/* 统计卡片网格 */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
  margin-bottom: 0;
}

/* 主要功能卡片 - 改为单列布局 */
.function-card {
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  padding: 32px;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  transition: var(--transition-normal);
  margin-bottom: 24px;
  position: relative;
}

.function-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-xl);
}

.function-card.task-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--primary-gradient);
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
}

.function-card.diary-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--secondary-gradient);
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
}

.function-card.knowledge-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--knowledge-gradient);
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
}

/* 卡片标题 */
.card-title {
  color: var(--text-primary);
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 2px solid var(--border-light);
  font-size: 22px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-title-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.card-title i {
  color: var(--primary-color);
}

.diary-card .card-title-left i {
  color: var(--secondary-color);
}

.knowledge-card .card-title-left i {
  color: var(--knowledge-color);
}

.card-actions {
  display: flex;
  gap: 8px;
}

/* 习惯管理部分 */
.task-management {
  display: flex;
  flex-direction: column;
  min-height: 400px;
}

.quick-add {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
}

.quick-add input {
  flex: 1;
  padding: 16px 20px;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-md);
  background: var(--bg-secondary);
  color: var(--text-primary);
  font-size: 16px;
  transition: var(--transition-fast);
  font-family: inherit;
}

.quick-add input:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
}

.quick-add button {
  padding: 16px 24px;
  background: var(--primary-gradient);
  color: white;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  font-weight: 600;
  font-size: 16px;
  transition: var(--transition-normal);
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}

.quick-add button:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.task-list {
  flex: 1;
  overflow-y: auto;
  padding-right: 8px;
  max-height: 400px;
  min-height: 200px;
  margin-bottom: 20px;
}

.task-item {
  display: flex;
  align-items: center;
  padding: 16px;
  margin-bottom: 12px;
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  border-left: 4px solid var(--primary-color);
  transition: var(--transition-fast);
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.task-item:hover {
  background: var(--bg-hover);
  transform: translateX(4px);
}

.task-item.completed {
  opacity: 0.7;
  border-left-color: var(--success-color);
}

.task-checkbox {
  margin-right: 16px;
  width: 20px;
  height: 20px;
  cursor: pointer;
  accent-color: var(--primary-color);
}

.task-text {
  flex: 1;
  font-size: 16px;
  cursor: pointer;
  user-select: none;
  transition: var(--transition-fast);
}

.task-text.completed {
  text-decoration: line-through;
  color: var(--text-tertiary);
}

.task-actions {
  display: flex;
  gap: 8px;
  opacity: 0;
  transition: var(--transition-fast);
}

.task-item:hover .task-actions {
  opacity: 1;
}

.task-action-btn {
  background: none;
  border: none;
  color: var(--text-tertiary);
  cursor: pointer;
  padding: 8px;
  border-radius: var(--radius-sm);
  transition: var(--transition-fast);
}

.task-action-btn:hover {
  background: var(--bg-tertiary);
  color: var(--danger-color);
}

.task-stats {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 20px;
  border-top: 1px solid var(--border-color);
  color: var(--text-secondary);
  font-size: 14px;
}

.streak-badge-small {
  display: inline-block;
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: white;
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 12px;
  margin-left: 8px;
  font-weight: 600;
}

/* 今日状态部分 */
.today-status-section {
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  padding: 24px;
  border: 1px solid var(--border-color);
  margin-bottom: 32px;
}

.today-status-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

@media (max-width: 768px) {
  .today-status-content {
    grid-template-columns: 1fr;
  }
}

.mood-selector {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
}

.mood-option {
  text-align: center;
  padding: 16px 8px;
  background: var(--bg-tertiary);
  border-radius: var(--radius-md);
  border: 2px solid transparent;
  cursor: pointer;
  transition: var(--transition-normal);
}

.mood-option:hover {
  transform: translateY(-4px);
  background: var(--bg-hover);
  box-shadow: var(--shadow-md);
}

.mood-option.selected {
  background: var(--primary-gradient);
  color: white;
  border-color: var(--primary-color);
  transform: translateY(-4px);
}

.mood-emoji {
  font-size: 28px;
  margin-bottom: 8px;
}

.weight-input-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.weight-input {
  width: 100%;
  padding: 16px;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-md);
  background: var(--bg-tertiary);
  color: var(--text-primary);
  font-size: 16px;
  transition: var(--transition-fast);
}

.weight-input:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
}

/* 日记部分 */
.diary-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.diary-textarea {
  min-height: 200px;
  padding: 20px;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-md);
  background: var(--bg-secondary);
  color: var(--text-primary);
  font-size: 16px;
  line-height: 1.6;
  resize: vertical;
  transition: var(--transition-fast);
  font-family: inherit;
}

.diary-textarea:focus {
  outline: none;
  border-color: var(--secondary-color);
  box-shadow: 0 0 0 4px rgba(236, 72, 153, 0.1);
}

/* 知识收获部分 */
.knowledge-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.knowledge-tag {
  padding: 8px 16px;
  background: rgba(139, 92, 246, 0.1);
  color: var(--knowledge-color);
  border-radius: var(--radius-full);
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: var(--transition-fast);
  border: 1px solid transparent;
}

.knowledge-tag:hover {
  background: rgba(139, 92, 246, 0.2);
  transform: translateY(-2px);
}

.knowledge-tag.selected {
  background: var(--knowledge-color);
  color: white;
  box-shadow: var(--shadow-sm);
}

.knowledge-textarea {
  min-height: 200px;
  padding: 20px;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-md);
  background: var(--bg-secondary);
  color: var(--text-primary);
  font-size: 16px;
  line-height: 1.6;
  resize: vertical;
  transition: var(--transition-fast);
  font-family: inherit;
  margin-bottom: 16px;
}

.knowledge-textarea:focus {
  outline: none;
  border-color: var(--knowledge-color);
  box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.1);
}

.knowledge-stats {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 20px;
}

/* 数据分析部分 */
.data-analysis {
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  padding: 32px;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--border-color);
  margin-top: 32px;
}

.tabs {
  display: flex;
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  padding: 4px;
  margin-bottom: 24px;
  overflow-x: auto;
}

.tab {
  flex: 1;
  padding: 16px 24px;
  text-align: center;
  cursor: pointer;
  border-radius: var(--radius-sm);
  transition: var(--transition-normal);
  white-space: nowrap;
  font-weight: 500;
  color: var(--text-secondary);
  position: relative;
}

.tab:hover {
  background: var(--bg-tertiary);
}

.tab.active {
  background: var(--bg-primary);
  color: var(--text-primary);
  box-shadow: var(--shadow-sm);
  font-weight: 600;
}

.tab-content {
  display: none;
  animation: fadeIn 0.4s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.tab-content.active {
  display: block;
}

/* 图表容器 */
.chart-container {
  height: 300px;
  position: relative;
  margin-top: 20px;
  padding: 20px;
  background: var(--bg-card);
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
}

/* 热力图样式 */
.heatmap-container {
  padding: 24px;
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
  overflow-x: auto;
}

.heatmap-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.heatmap-header h3 {
  color: var(--text-primary);
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.heatmap-legend {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--text-secondary);
}

.legend-colors {
  display: flex;
  gap: 3px;
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 2px;
}

.legend-color[data-level="0"] {
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
}

.legend-color[data-level="1"] {
  background: rgba(34, 197, 94, 0.2);
}

.legend-color[data-level="2"] {
  background: rgba(34, 197, 94, 0.4);
}

.legend-color[data-level="3"] {
  background: rgba(34, 197, 94, 0.6);
}

.legend-color[data-level="4"] {
  background: rgba(34, 197, 94, 0.8);
}

.legend-color[data-level="5"] {
  background: rgba(34, 197, 94, 1);
}

.heatmap-grid {
  margin-bottom: 24px;
  min-width: 800px;
}

.heatmap-stats {
  display: flex;
  justify-content: space-around;
  padding: 20px;
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
}

.stat-item {
  text-align: center;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--primary-color);
  margin-bottom: 4px;
}

.stat-label {
  font-size: 12px;
  color: var(--text-secondary);
}

/* 模态框样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 2000;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.modal-overlay.show {
  display: flex;
}

.modal-content {
  background: var(--bg-card);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-2xl);
  width: 100%;
  max-width: 600px;
  max-height: 80vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 1px solid var(--border-color);
}

.modal-header h3 {
  margin: 0;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 8px;
}

.modal-close {
  background: none;
  border: none;
  color: var(--text-secondary);
  font-size: 20px;
  cursor: pointer;
  padding: 8px;
  border-radius: var(--radius-sm);
  transition: var(--transition-fast);
}

.modal-close:hover {
  background: var(--bg-tertiary);
  color: var(--text-primary);
}

.modal-body {
  padding: 24px;
  flex: 1;
  overflow-y: auto;
}

/* 习惯管理样式 */
.habit-item {
  display: flex;
  align-items: center;
  padding: 16px;
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  margin-bottom: 12px;
  transition: var(--transition-fast);
}

.habit-item:hover {
  background: var(--bg-hover);
}

.habit-icon {
  font-size: 24px;
  margin-right: 16px;
}

.habit-info {
  flex: 1;
}

.habit-name {
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.habit-stats {
  font-size: 14px;
  color: var(--text-secondary);
}

.habit-actions {
  display: flex;
  gap: 8px;
}

/* 习惯编辑样式 */
.habit-edit-modal {
  max-width: 500px;
}

.form-group {
  margin-bottom: 24px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: var(--text-primary);
}

.form-group input[type="text"] {
  width: 100%;
  padding: 12px;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-md);
  background: var(--bg-secondary);
  color: var(--text-primary);
  font-size: 16px;
  transition: var(--transition-fast);
}

.form-group input[type="text"]:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
}

.icon-selector {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 8px;
}

.icon-option {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-md);
  background: var(--bg-secondary);
  cursor: pointer;
  font-size: 20px;
  transition: var(--transition-fast);
}

.icon-option:hover {
  background: var(--bg-hover);
}

.icon-option.selected {
  border-color: var(--primary-color);
  background: rgba(99, 102, 241, 0.1);
}

.frequency-selector {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 8px;
}

.frequency-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-md);
  background: var(--bg-secondary);
  cursor: pointer;
  transition: var(--transition-fast);
}

.frequency-option:hover {
  background: var(--bg-hover);
}

.frequency-option input {
  margin-bottom: 4px;
}

.frequency-option span {
  font-size: 12px;
  color: var(--text-secondary);
}

.frequency-option.selected {
  border-color: var(--primary-color);
  background: rgba(99, 102, 241, 0.1);
}

.form-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
}

/* 知识收获总览 */
.knowledge-overview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 16px;
  margin-top: 20px;
}

.knowledge-card {
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  padding: 20px;
  border-left: 4px solid var(--knowledge-color);
  transition: var(--transition-fast);
}

.knowledge-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.knowledge-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.knowledge-card-date {
  font-size: 12px;
  color: var(--text-secondary);
}

.knowledge-card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 8px;
}

.knowledge-card-tag {
  font-size: 10px;
  padding: 2px 6px;
  background: rgba(139, 92, 246, 0.1);
  color: var(--knowledge-color);
  border-radius: var(--radius-full);
}

.knowledge-card-content {
  font-size: 14px;
  color: var(--text-primary);
  line-height: 1.5;
}

/* 习惯详情样式 */
.habit-detail {
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  padding: 20px;
  margin-bottom: 16px;
}

.habit-detail-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.habit-detail-icon {
  font-size: 32px;
  color: var(--primary-color);
}

.habit-detail-title {
  flex: 1;
}

.habit-detail-name {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.habit-detail-frequency {
  font-size: 14px;
  color: var(--text-secondary);
}

.habit-detail-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 16px;
}

.habit-stat {
  text-align: center;
  padding: 12px;
  background: var(--bg-tertiary);
  border-radius: var(--radius-md);
}

.habit-stat-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--primary-color);
  margin-bottom: 4px;
}

.habit-stat-label {
  font-size: 12px;
  color: var(--text-secondary);
}

/* 通知样式 */
.notification {
  position: fixed;
  top: 20px;
  right: 20px;
  background: var(--bg-card);
  border-radius: var(--radius-md);
  padding: 16px 20px;
  box-shadow: var(--shadow-lg);
  z-index: 2500;
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 400px;
  animation: slideInRight 0.3s ease-out;
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(100%);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.notification.success {
  border-left: 4px solid var(--success-color);
}

.notification.warning {
  border-left: 4px solid var(--warning-color);
}

.notification.error {
  border-left: 4px solid var(--danger-color);
}

.notification.info {
  border-left: 4px solid var(--info-color);
}

.notification-icon {
  font-size: 20px;
}

.notification.success .notification-icon {
  color: var(--success-color);
}

.notification.warning .notification-icon {
  color: var(--warning-color);
}

.notification.error .notification-icon {
  color: var(--danger-color);
}

.notification.info .notification-icon {
  color: var(--info-color);
}

.notification-content {
  flex: 1;
}

.notification-title {
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.notification-message {
  font-size: 14px;
  color: var(--text-secondary);
}

.notification-close {
  background: none;
  border: none;
  color: var(--text-tertiary);
  cursor: pointer;
  padding: 4px;
  border-radius: var(--radius-sm);
  transition: var(--transition-fast);
}

.notification-close:hover {
  background: var(--bg-tertiary);
  color: var(--text-primary);
}

/* 按钮样式 */
.btn {
  padding: 12px 20px;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  font-weight: 500;
  font-size: 14px;
  transition: var(--transition-normal);
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.btn-primary {
  background: var(--primary-gradient);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.btn-secondary {
  background: var(--bg-secondary);
  color: var(--text-primary);
  border: 2px solid var(--border-color);
}

.btn-secondary:hover {
  background: var(--bg-tertiary);
}

.btn-success {
  background: var(--success-gradient);
  color: white;
}

.btn-success:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.btn-danger {
  background: var(--danger-gradient);
  color: white;
}

.btn-danger:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

/* 工具提示 */
.tooltip {
  position: relative;
  cursor: help;
}

.tooltip::before {
  content: attr(data-tooltip);
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  background: var(--bg-overlay);
  color: white;
  padding: 8px 12px;
  border-radius: var(--radius-md);
  font-size: 12px;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: var(--transition-fast);
  z-index: 1000;
}

.tooltip::after {
  content: '';
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  border: 4px solid transparent;
  border-top-color: var(--bg-overlay);
  opacity: 0;
  pointer-events: none;
  transition: var(--transition-fast);
  z-index: 1000;
}

.tooltip:hover::before,
.tooltip:hover::after {
  opacity: 1;
}

/* 移动端适配 */
@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .function-card {
    padding: 20px;
  }
  
  .task-list {
    max-height: 300px;
  }
  
  .chart-container {
    height: 250px;
    padding: 15px;
  }
  
  .heatmap-grid {
    grid-template-columns: auto repeat(30, 1fr);
  }
  
  .modal-content {
    margin: 10px;
    max-width: calc(100% - 20px);
  }
}
</style>
