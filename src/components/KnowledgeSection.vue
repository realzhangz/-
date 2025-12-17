<script setup lang="ts">
import { ref } from 'vue'
import { useHabitStore } from '../stores/useHabitStore'

const store = useHabitStore()
const knowledgeContent = ref('')
const selectedTags = ref<string[]>([])
const knowledgeTags = ref([
  { tag: '编程', icon: 'fa-code' },
  { tag: '设计', icon: 'fa-palette' },
  { tag: '产品', icon: 'fa-box' },
  { tag: '管理', icon: 'fa-users' },
  { tag: '营销', icon: 'fa-bullhorn' },
  { tag: '其他', icon: 'fa-ellipsis-h' }
])

// 切换标签选择
const toggleTag = (tag: string) => {
  const index = selectedTags.value.indexOf(tag)
  if (index > -1) {
    selectedTags.value.splice(index, 1)
  } else {
    selectedTags.value.push(tag)
  }
}

// 保存知识
const saveKnowledge = () => {
  if (knowledgeContent.value.trim() && selectedTags.value.length > 0) {
    const success = store.saveKnowledge(knowledgeContent.value.trim(), selectedTags.value)
    if (success) {
      knowledgeContent.value = ''
      selectedTags.value = []
    }
  }
}

// 计算字数
const wordCount = () => {
  return knowledgeContent.value.length
}
</script>

<template>
  <div class="function-card knowledge-card">
    <div class="card-title">
      <div class="card-title-left">
        <i class="fas fa-lightbulb"></i>
        <span>知识收获</span>
      </div>
      <div class="card-actions">
        <button class="btn btn-secondary">
          <i class="fas fa-expand"></i>
          <span>全屏</span>
        </button>
      </div>
    </div>
    <div class="knowledge-tags">
      <div 
        class="knowledge-tag" 
        v-for="tagObj in knowledgeTags"
        :key="tagObj.tag"
        :class="{ selected: selectedTags.includes(tagObj.tag) }"
        @click="toggleTag(tagObj.tag)"
        :data-tag="tagObj.tag"
      >
        <i :class="`fas ${tagObj.icon}`"></i>
        <span>{{ tagObj.tag }}</span>
      </div>
    </div>
    <textarea 
      class="knowledge-textarea" 
      v-model="knowledgeContent"
      placeholder="记录今天学到的新知识..."
    ></textarea>
    <div class="knowledge-stats">
      <span>已记录: <span id="knowledgeWordCount">{{ wordCount() }}</span> 字</span>
      <button class="btn btn-primary" @click="saveKnowledge">
        <i class="fas fa-save"></i>
        <span>保存知识</span>
      </button>
    </div>
  </div>
</template>