<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useHabitStore } from '../stores/useHabitStore'

const store = useHabitStore()

const selectedMood = ref<number | null>(null)
const weightValue = ref<number | null>(null)

// 初始化数据
onMounted(() => {
  if (store.todayData && store.todayData.value && store.todayData.value.mood) {
    selectedMood.value = store.todayData.value.mood
  } else if (store.todayData && store.todayData.mood) {
    selectedMood.value = store.todayData.mood
  }
  
  if (store.todayData && store.todayData.value && store.todayData.value.weight) {
    weightValue.value = store.todayData.value.weight
  } else if (store.todayData && store.todayData.weight) {
    weightValue.value = store.todayData.weight
  }
})

const selectMood = (mood: number) => {
  selectedMood.value = mood
  store.selectMood(mood)
}

const handleWeightChange = (e: Event) => {
  const target = e.target as HTMLInputElement
  const value = target?.value
  const weight = parseFloat(value)
  if (!isNaN(weight) && weight > 0) {
    weightValue.value = weight
    store.recordWeight(weight)
  }
}
</script>

<template>
  <div class="today-status-section">
    <h3 style="margin-bottom: 16px; color: var(--text-primary);">今日状态</h3>
    <div class="today-status-content">
      <div>
        <h4 style="margin-bottom: 12px; color: var(--text-secondary);">心情记录</h4>
        <div class="mood-selector">
          <div 
            class="mood-option" 
            :class="{ selected: selectedMood === 1 }"
            @click="selectMood(1)"
          >
            <div class="mood-emoji">😔</div>
            <div>很差</div>
          </div>
          <div 
            class="mood-option" 
            :class="{ selected: selectedMood === 2 }"
            @click="selectMood(2)"
          >
            <div class="mood-emoji">😐</div>
            <div>一般</div>
          </div>
          <div 
            class="mood-option" 
            :class="{ selected: selectedMood === 3 }"
            @click="selectMood(3)"
          >
            <div class="mood-emoji">🙂</div>
            <div>还好</div>
          </div>
          <div 
            class="mood-option" 
            :class="{ selected: selectedMood === 4 }"
            @click="selectMood(4)"
          >
            <div class="mood-emoji">😊</div>
            <div>不错</div>
          </div>
          <div 
            class="mood-option" 
            :class="{ selected: selectedMood === 5 }"
            @click="selectMood(5)"
          >
            <div class="mood-emoji">🤗</div>
            <div>很好</div>
          </div>
        </div>
      </div>
      <div>
        <h4 style="margin-bottom: 12px; color: var(--text-secondary);">体重记录</h4>
        <div class="weight-input-container">
          <input 
            type="number" 
            class="weight-input" 
            v-model="weightValue"
            @change="handleWeightChange"
            placeholder="请输入今日体重 (kg)" 
            step="0.1"
          >
        </div>
      </div>
    </div>
  </div>
</template>