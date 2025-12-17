<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useHabitStore } from '../stores/useHabitStore'

const store = useHabitStore()
const diaryContent = ref('')

// 初始化日记内容
onMounted(() => {
  diaryContent.value = store.todayData?.diary || ''
})

// 保存日记
const saveDiary = () => {
  store.saveDiary(diaryContent.value)
}

// 监听内容变化并保存
const handleInput = () => {
  store.saveDiary(diaryContent.value)
}
</script>

<template>
  <div class="function-card diary-card">
    <div class="card-title">
      <div class="card-title-left">
        <i class="fas fa-book-open"></i>
        <span>今日日记</span>
      </div>
      <div class="card-actions">
        <button class="btn btn-secondary">
          <i class="fas fa-expand"></i>
          <span>全屏</span>
        </button>
      </div>
    </div>
    <div class="diary-container">
      <textarea 
        class="diary-textarea" 
        v-model="diaryContent"
        @input="handleInput"
        placeholder="记录今天的想法和感受..."
      ></textarea>
    </div>
  </div>
</template>