<script setup lang="ts">
import { ref, computed } from 'vue'
import { useHabitStore } from '../stores/useHabitStore'

const store = useHabitStore()

const showHabitModal = ref(false)
const habitName = ref('')
const selectedIcon = ref('fa-book')
const selectedFrequency = ref<number[]>([])

// 计算任务统计
const taskStats = computed(() => {
  if (store.getTaskStats) {
    return store.getTaskStats()
  }
  return { total: 0, completed: 0 }
})

// 切换习惯完成状态
const toggleHabit = (habitId: number) => {
  store.toggleHabit(habitId)
}

// 删除习惯
const deleteHabit = (habitId: number) => {
  if (confirm('确定要删除这个习惯吗？')) {
    store.deleteHabit(habitId)
  }
}

// 显示添加习惯模态框
const showAddHabitModal = () => {
  showHabitModal.value = true
  habitName.value = ''
  selectedIcon.value = 'fa-book'
  selectedFrequency.value = []
}

// 保存习惯
const saveHabit = () => {
  if (habitName.value.trim() && selectedFrequency.value.length > 0) {
    store.addHabit(habitName.value.trim(), selectedIcon.value, selectedFrequency.value)
    showHabitModal.value = false
  }
}

// 选择图标
const selectIcon = (icon: string) => {
  selectedIcon.value = icon
}

// 切换频率选择
const toggleFrequency = (day: number) => {
  const index = selectedFrequency.value.indexOf(day)
  if (index > -1) {
    selectedFrequency.value.splice(index, 1)
  } else {
    selectedFrequency.value.push(day)
  }
}

// 选择频率选项的CSS类
const getFrequencyClass = (day: number) => {
  return {
    'frequency-option': true,
    'selected': selectedFrequency.value.includes(day)
  }
}
</script>

<template>
  <div class="function-card task-card">
    <div class="card-title">
      <div class="card-title-left">
        <i class="fas fa-tasks"></i>
        <span>习惯管理</span>
      </div>
      <div class="card-actions">
        <button class="btn btn-primary" @click="showAddHabitModal">
          <i class="fas fa-plus"></i>
          <span>添加习惯</span>
        </button>
      </div>
    </div>
    <div class="task-management">
      <div class="task-list" id="taskList">
        <div 
          v-for="habit in store.habits" 
          :key="habit.id" 
          class="task-item"
          :class="{ completed: habit.completed }"
        >
          <input 
            type="checkbox" 
            class="task-checkbox" 
            :checked="habit.completed"
            @change="toggleHabit(habit.id)"
          >
          <div class="task-text" :class="{ completed: habit.completed }">{{ habit?.name }}</div>
          <div class="task-actions">
            <button class="task-action-btn" @click="deleteHabit(habit.id)">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
      <div class="task-stats">
        <span>今日进度: <span id="taskProgress">{{ taskStats.completed }}/{{ taskStats.total }}</span></span>
        <span>连续完成: <span id="streakCount">{{ store.currentStreak }}</span>天 
          <span 
            class="streak-badge-small" 
            id="streakBadge" 
            :style="{ display: store.currentStreak > 0 ? 'inline-block' : 'none' }"
          >🔥</span>
        </span>
      </div>
    </div>
  </div>

  <!-- 习惯管理模态框 -->
  <div class="modal-overlay" :class="{ show: showHabitModal }" @click="showHabitModal = false">
    <div class="modal-content habit-edit-modal" @click.stop>
      <div class="modal-header">
        <h3>
          <i class="fas fa-plus-circle"></i>
          <span>添加新习惯</span>
        </h3>
        <button class="modal-close" @click="showHabitModal = false">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label>习惯名称</label>
          <input 
            type="text" 
            v-model="habitName"
            placeholder="例如：每天阅读30分钟"
          >
        </div>
        <div class="form-group">
          <label>选择图标</label>
          <div class="icon-selector">
            <div 
              class="icon-option" 
              :class="{ selected: selectedIcon === 'fa-book' }"
              @click="selectIcon('fa-book')"
            >
              <i class="fas fa-book"></i>
            </div>
            <div 
              class="icon-option" 
              :class="{ selected: selectedIcon === 'fa-dumbbell' }"
              @click="selectIcon('fa-dumbbell')"
            >
              <i class="fas fa-dumbbell"></i>
            </div>
            <div 
              class="icon-option" 
              :class="{ selected: selectedIcon === 'fa-code' }"
              @click="selectIcon('fa-code')"
            >
              <i class="fas fa-code"></i>
            </div>
            <div 
              class="icon-option" 
              :class="{ selected: selectedIcon === 'fa-paint-brush' }"
              @click="selectIcon('fa-paint-brush')"
            >
              <i class="fas fa-paint-brush"></i>
            </div>
            <div 
              class="icon-option" 
              :class="{ selected: selectedIcon === 'fa-music' }"
              @click="selectIcon('fa-music')"
            >
              <i class="fas fa-music"></i>
            </div>
            <div 
              class="icon-option" 
              :class="{ selected: selectedIcon === 'fa-heart' }"
              @click="selectIcon('fa-heart')"
            >
              <i class="fas fa-heart"></i>
            </div>
            <div 
              class="icon-option" 
              :class="{ selected: selectedIcon === 'fa-coffee' }"
              @click="selectIcon('fa-coffee')"
            >
              <i class="fas fa-coffee"></i>
            </div>
            <div 
              class="icon-option" 
              :class="{ selected: selectedIcon === 'fa-running' }"
              @click="selectIcon('fa-running')"
            >
              <i class="fas fa-running"></i>
            </div>
          </div>
        </div>
        <div class="form-group">
          <label>重复频率</label>
          <div class="frequency-selector">
            <div 
              :class="getFrequencyClass(1)"
              @click="toggleFrequency(1)"
            >
              <input type="checkbox" :checked="selectedFrequency.includes(1)" @click.stop>
              <span>周一</span>
            </div>
            <div 
              :class="getFrequencyClass(2)"
              @click="toggleFrequency(2)"
            >
              <input type="checkbox" :checked="selectedFrequency.includes(2)" @click.stop>
              <span>周二</span>
            </div>
            <div 
              :class="getFrequencyClass(3)"
              @click="toggleFrequency(3)"
            >
              <input type="checkbox" :checked="selectedFrequency.includes(3)" @click.stop>
              <span>周三</span>
            </div>
            <div 
              :class="getFrequencyClass(4)"
              @click="toggleFrequency(4)"
            >
              <input type="checkbox" :checked="selectedFrequency.includes(4)" @click.stop>
              <span>周四</span>
            </div>
            <div 
              :class="getFrequencyClass(5)"
              @click="toggleFrequency(5)"
            >
              <input type="checkbox" :checked="selectedFrequency.includes(5)" @click.stop>
              <span>周五</span>
            </div>
            <div 
              :class="getFrequencyClass(6)"
              @click="toggleFrequency(6)"
            >
              <input type="checkbox" :checked="selectedFrequency.includes(6)" @click.stop>
              <span>周六</span>
            </div>
            <div 
              :class="getFrequencyClass(0)"
              @click="toggleFrequency(0)"
            >
              <input type="checkbox" :checked="selectedFrequency.includes(0)" @click.stop>
              <span>周日</span>
            </div>
          </div>
        </div>
        <div class="form-actions">
          <button class="btn btn-secondary" @click="showHabitModal = false">取消</button>
          <button class="btn btn-primary" @click="saveHabit">保存习惯</button>
        </div>
      </div>
    </div>
  </div>
</template>