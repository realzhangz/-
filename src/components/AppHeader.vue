<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useHabitStore } from '../stores/useHabitStore'

const store = useHabitStore()

const toggleTheme = () => {
  const body = document.body
  const themeToggle = document.getElementById('themeToggle')
  
  if (body.getAttribute('data-theme') === 'dark') {
    body.removeAttribute('data-theme')
    if (themeToggle) {
      themeToggle.innerHTML = '<i class="fas fa-moon"></i><span>深色模式</span>'
    }
    localStorage.removeItem('theme')
  } else {
    body.setAttribute('data-theme', 'dark')
    if (themeToggle) {
      themeToggle.innerHTML = '<i class="fas fa-sun"></i><span>浅色模式</span>'
    }
    localStorage.setItem('theme', 'dark')
  }
}

const exportData = () => {
  const data = {
    habits: store.habits,
    historyData: store.historyData,
    currentStreak: store.currentStreak,
    longestStreak: store.longestStreak,
    knowledge: store.knowledge,
    exportDate: new Date().toISOString()
  }
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `habit-tracker-${new Date().toISOString().split('T')[0]}.json`
  a.click()
  URL.revokeObjectURL(url)
}

onMounted(() => {
  // 加载主题
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme === 'dark') {
    document.body.setAttribute('data-theme', 'dark')
    const themeToggle = document.getElementById('themeToggle')
    if (themeToggle) {
      themeToggle.innerHTML = '<i class="fas fa-sun"></i><span>浅色模式</span>'
    }
  }
})
</script>

<template>
  <header class="app-header">
    <div class="container">
      <div class="header-content">
        <div class="app-title">
          <i class="fas fa-graduation-cap"></i>
          <span>高级学习追踪器</span>
        </div>
        <div class="header-actions">
          <button class="btn btn-secondary" id="themeToggle" @click="toggleTheme">
            <i class="fas fa-moon"></i>
            <span>深色模式</span>
          </button>
          <button class="btn btn-secondary" @click="exportData">
            <i class="fas fa-download"></i>
            <span>导出数据</span>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>