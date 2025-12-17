<script setup lang="ts">
import { computed } from 'vue'
import { useHabitStore } from '../stores/useHabitStore'

const store = useHabitStore()

// 使用计算属性替代函数
const completedHabits = computed(() => {
  if (store.habits && Array.isArray(store.habits)) {
    return store.habits.filter(h => h.completed).length
  }
  return 0
})

const knowledgeCount = computed(() => {
  if (store.knowledge && Array.isArray(store.knowledge)) {
    return store.knowledge.length
  }
  return 0
})

const todayMood = computed(() => {
  if (store.todayData && store.todayData.mood !== null && store.todayData.mood !== undefined) {
    const moodEmojis = ['', '😔', '😐', '🙂', '😊', '🤗']
    return moodEmojis[store.todayData.mood] || '😊'
  }
  return '😊'
})
</script>

<template>
  <div class="stats-grid">
    <div class="function-card">
      <div class="card-title">
        <div class="card-title-left">
          <i class="fas fa-fire"></i>
          <span>连续天数</span>
        </div>
      </div>
      <div class="stat-value">{{ store.currentStreak }}</div>
      <div class="stat-label">天</div>
    </div>
    <div class="function-card">
      <div class="card-title">
        <div class="card-title-left">
          <i class="fas fa-check-circle"></i>
          <span>完成习惯</span>
        </div>
      </div>
      <div class="stat-value">{{ completedHabits }}</div>
      <div class="stat-label">个</div>
    </div>
    <div class="function-card">
      <div class="card-title">
        <div class="card-title-left">
          <i class="fas fa-book"></i>
          <span>知识收获</span>
        </div>
      </div>
      <div class="stat-value">{{ knowledgeCount }}</div>
      <div class="stat-label">条</div>
    </div>
    <div class="function-card">
      <div class="card-title">
        <div class="card-title-left">
          <i class="fas fa-heart"></i>
          <span>今日心情</span>
        </div>
      </div>
      <div class="stat-value">{{ todayMood }}</div>
      <div class="stat-label">状态</div>
    </div>
  </div>
</template>