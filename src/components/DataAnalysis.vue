<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useHabitStore } from '../stores/useHabitStore'

const store = useHabitStore()
const activeTab = ref('habits')

// 切换标签页
const switchTab = (tabName: string) => {
  activeTab.value = tabName
}

// 获取最近七天日期
const getLastSevenDays = () => {
  const days = []
  for (let i = 6; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    days.push(date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }))
  }
  return days
}

// 获取习惯图表数据
const getHabitsChartData = () => {
  const data = []
  for (let i = 6; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    const dateStr = date.toDateString()
    
    const dayData = store.historyData?.[dateStr]
    if (dayData) {
      data.push(dayData.habits?.filter(h => h.completed).length || 0)
    } else {
      data.push(0)
    }
  }
  return data
}

// 获取心情图表数据
const getMoodChartData = () => {
  const data = []
  for (let i = 6; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    const dateStr = date.toDateString()
    
    const dayData = store.historyData?.[dateStr]
    if (dayData && dayData.mood) {
      data.push(dayData.mood)
    } else {
      data.push(0)
    }
  }
  return data
}

// 获取知识标签
const getKnowledgeLabels = () => {
  return ['编程', '设计', '产品', '管理', '营销', '其他']
}

// 获取知识图表数据
const getKnowledgeChartData = () => {
  const labels = getKnowledgeLabels()
  const data = labels.map(tag => {
    return store.knowledge?.filter(k => k.tags?.includes(tag)).length || 0
  })
  return data
}

// 渲染热力图
const renderHeatmap = () => {
  // 这部分需要在DOM更新后执行，暂时留空
  // 实际的热力图实现将在挂载后通过ref或onMounted处理
}

// 在组件挂载后渲染热力图
onMounted(() => {
  if (activeTab.value === 'heatmap') {
    renderHeatmap()
  }
})

// 计算属性
const totalDays = computed(() => {
  return Object.keys(store.historyData || {}).length
})

const completionRate = computed(() => {
  const total = totalDays.value
  const current = store.currentStreak
  return total > 0 && current > 0 ? Math.round((current / total) * 100) : 0
})
</script>

<template>
  <div class="data-analysis">
    <div class="tabs">
      <div 
        class="tab" 
        :class="{ active: activeTab === 'habits' }"
        @click="switchTab('habits')"
      >
        习惯分析
      </div>
      <div 
        class="tab" 
        :class="{ active: activeTab === 'mood' }"
        @click="switchTab('mood')"
      >
        心情趋势
      </div>
      <div 
        class="tab" 
        :class="{ active: activeTab === 'heatmap' }"
        @click="switchTab('heatmap')"
      >
        热力图
      </div>
      <div 
        class="tab" 
        :class="{ active: activeTab === 'knowledge' }"
        @click="switchTab('knowledge')"
      >
        知识统计
      </div>
    </div>
    
    <div class="tab-content" :class="{ active: activeTab === 'habits' }" id="habitsTab">
      <div class="chart-container">
        <p>习惯分析图表将在这里显示（需要集成Chart.js）</p>
      </div>
    </div>
    
    <div class="tab-content" :class="{ active: activeTab === 'mood' }" id="moodTab">
      <div class="chart-container">
        <p>心情趋势图表将在这里显示（需要集成Chart.js）</p>
      </div>
    </div>
    
    <div class="tab-content" :class="{ active: activeTab === 'heatmap' }" id="heatmapTab">
      <div class="heatmap-container">
        <div class="heatmap-header">
          <h3>习惯完成热力图</h3>
          <div class="heatmap-legend">
            <span>少</span>
            <div class="legend-colors">
              <div class="legend-color" data-level="0"></div>
              <div class="legend-color" data-level="1"></div>
              <div class="legend-color" data-level="2"></div>
              <div class="legend-color" data-level="3"></div>
              <div class="legend-color" data-level="4"></div>
              <div class="legend-color" data-level="5"></div>
            </div>
            <span>多</span>
          </div>
        </div>
        <div class="heatmap-grid" id="heatmapGrid">
          <p>热力图将在这里显示</p>
        </div>
        <div class="heatmap-stats">
          <div class="stat-item">
            <div class="stat-value" id="totalDays">{{ Object.keys(store.historyData).length }}</div>
            <div class="stat-label">总天数</div>
          </div>
          <div class="stat-item">
            <div class="stat-value" id="currentStreak">{{ store.currentStreak }}</div>
            <div class="stat-label">当前连续</div>
          </div>
          <div class="stat-item">
            <div class="stat-value" id="longestStreak">{{ store.longestStreak }}</div>
            <div class="stat-label">最长连续</div>
          </div>
          <div class="stat-item">
            <div class="stat-value" id="completionRate">{{ store.currentStreak > 0 && Object.keys(store.historyData).length > 0 ? Math.round((store.currentStreak / Object.keys(store.historyData).length) * 100) : 0 }}%</div>
            <div class="stat-label">完成率</div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="tab-content" :class="{ active: activeTab === 'knowledge' }" id="knowledgeTab">
      <div class="chart-container">
        <p>知识统计图表将在这里显示（需要集成Chart.js）</p>
      </div>
      <div class="knowledge-overview" id="knowledgeOverview">
        <div 
          v-for="item in store.knowledge.slice().reverse().slice(0, 10)" 
          :key="item.id" 
          class="knowledge-card"
        >
          <div class="knowledge-card-header">
            <div class="knowledge-card-date">{{ new Date(item.date).toLocaleDateString('zh-CN') }}</div>
          </div>
          <div class="knowledge-card-tags">
            <span 
              v-for="tag in item.tags" 
              :key="tag" 
              class="knowledge-card-tag"
            >
              {{ tag }}
            </span>
          </div>
          <div class="knowledge-card-content">{{ item.content }}</div>
        </div>
      </div>
    </div>
  </div>
</template>