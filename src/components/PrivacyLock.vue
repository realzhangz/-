<script setup lang="ts">
import { ref } from 'vue'
import { useHabitStore } from '../stores/useHabitStore'

const store = useHabitStore()
const pinInput = ref('')
const emit = defineEmits(['unlock'])

const validateAndUnlock = () => {
  if (store.validatePin(pinInput.value)) {
    store.isPrivacyMode = false
    localStorage.setItem('habit_lastUnlockTime', new Date().getTime().toString())
    emit('unlock')
    pinInput.value = ''
  } else {
    alert('PIN码错误，请重试')
    pinInput.value = ''
  }
}
</script>

<template>
  <div class="privacy-overlay">
    <div class="privacy-lock">
      <i class="fas fa-lock"></i>
      <h2>隐私保护模式</h2>
      <p>请输入PIN码以访问您的学习追踪器</p>
      <input 
        type="password" 
        class="pin-input" 
        v-model="pinInput" 
        placeholder="请输入PIN码" 
        maxlength="6"
        @keyup.enter="validateAndUnlock"
      >
      <button class="pin-button" @click="validateAndUnlock">解锁</button>
    </div>
  </div>
</template>