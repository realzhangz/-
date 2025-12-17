import { createApp } from 'vue'
import App from './App.vue'
import { useHabitStore } from './stores/useHabitStore'

const app = createApp(App)

// 添加错误处理
app.config.errorHandler = (err, instance, info) => {
  console.error('Vue应用错误:', err);
  console.error('错误信息:', info);
};

app.mount('#app')

// 初始化存储
const store = useHabitStore()
try {
  store.initializeApp()
} catch (error) {
  console.error('初始化存储失败:', error);
}

// 定期保存数据
setInterval(async () => {
  try {
    await store.saveData()
  } catch (error) {
    console.error('保存数据失败:', error);
  }
}, 30000) // 每30秒保存一次