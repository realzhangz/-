<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useHabitStore } from '../stores/useHabitStore'

const store = useHabitStore()
const props = defineProps<{
  type: string
  title: string
}>()
const emit = defineEmits(['close'])

const fullscreenContent = ref('')

onMounted(() => {
  if (props.type === 'diary') {
    fullscreenContent.value = store.todayData?.diary || ''
  } else if (props.type === 'knowledge') {
    // 知识内容通常不需要全屏编辑，这里可以扩展
    fullscreenContent.value = ''
  }
})

const saveContent = () => {
  if (props.type === 'diary') {
    store.saveDiary(fullscreenContent.value)
  }
  // 可以在这里添加其他类型内容的保存逻辑
}

const closeEditor = () => {
  saveContent()
  emit('close')
}
</script>

<template>
  <div class="fullscreen-editor active">
    <div class="fullscreen-header">
      <div class="fullscreen-title">
        <i class="fas fa-edit"></i>
        <span id="fullscreenTitle">{{ title }}</span>
      </div>
      <div class="fullscreen-controls">
        <button class="btn btn-secondary" @click="closeEditor">
          <i class="fas fa-compress"></i>
          <span>退出全屏</span>
        </button>
      </div>
    </div>
    <textarea 
      class="fullscreen-textarea" 
      v-model="fullscreenContent"
      :placeholder="`开始输入...`"
    ></textarea>
  </div>
</template>