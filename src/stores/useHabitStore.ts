import { ref, reactive } from 'vue'
import { supabase } from '../lib/supabaseClient'

// 定义类型
export interface Habit {
  id: number
  name: string
  icon: string
  frequency: number[]
  completed: boolean
  createdAt: string
  streak: number
  lastCompleted: string | null
}

export interface Knowledge {
  id: number
  content: string
  tags: string[]
  date: string
}

export interface TodayData {
  date: string
  habits: { id: number; completed: boolean }[]
  mood: number | null
  weight: number | null
  diary: string
  knowledge: Knowledge[]
}

export interface HistoryData {
  [date: string]: TodayData
}

// 创建存储
export const useHabitStore = () => {
  const habits = ref<Habit[]>([])
  const todayData = ref<TodayData | null>(null)
  const historyData = ref<HistoryData>({})
  const currentStreak = ref(0)
  const longestStreak = ref(0)
  const knowledge = ref<Knowledge[]>([])
  const selectedTags = ref<string[]>([])
  const pinCode = ref('123456')
  let isPrivacyMode = false

  // 初始化
  const initializeApp = () => {
    loadDataWithSupabaseFallback()
    checkDailyReset()
  }

  // 从Supabase加载数据
  const loadFromSupabase = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        console.log('用户未登录，使用本地存储')
        return false
      }

      const { data, error } = await supabase
        .from('habit_data')
        .select('*')
        .eq('user_id', user.id)
        .single()

      if (error) {
        if (error.code === 'PGRST116') {
          // 数据不存在，创建新记录
          await createNewUserRecord(user.id)
        } else {
          console.error('加载数据失败:', error)
        }
        return false
      }

      if (data) {
        // 加载远程数据
        habits.value = data.habits || []
        todayData.value = data.today_data || null
        historyData.value = data.history_data || {}
        currentStreak.value = data.current_streak || 0
        longestStreak.value = data.longest_streak || 0
        knowledge.value = data.knowledge || []
        return true
      }
    } catch (error) {
      console.error('加载数据失败:', error)
    }
    return false
  }

  // 保存数据到Supabase
  const saveToSupabase = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        console.log('用户未登录，跳过云端保存')
        return
      }

      const { error } = await supabase
        .from('habit_data')
        .upsert({
          user_id: user.id,
          habits: habits.value,
          today_data: todayData.value,
          history_data: historyData.value,
          current_streak: currentStreak.value,
          longest_streak: longestStreak.value,
          knowledge: knowledge.value,
          updated_at: new Date().toISOString()
        })

      if (error) {
        console.error('保存数据失败:', error)
      }
    } catch (error) {
      console.error('保存数据失败:', error)
    }
  }

  // 为新用户创建记录
  const createNewUserRecord = async (userId: string) => {
    try {
      const { error } = await supabase
        .from('habit_data')
        .insert({
          user_id: userId,
          habits: [],
          today_data: null,
          history_data: {},
          current_streak: 0,
          longest_streak: 0,
          knowledge: []
        })

      if (error) {
        console.error('创建用户记录失败:', error)
      }
    } catch (error) {
      console.error('创建用户记录失败:', error)
    }
  }

  // 初始化
  const initialize = () => {
    loadData()
    checkDailyReset()
  }

  // 检查每日重置
  const checkDailyReset = () => {
    const today = new Date().toDateString()
    const lastReset = localStorage.getItem('habit_lastReset')
    
    if (lastReset !== today) {
      performDailyReset()
      localStorage.setItem('habit_lastReset', today)
    }
  }

  // 执行每日重置
  const performDailyReset = () => {
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    const yesterdayStr = yesterday.toDateString()
    
    // 保存昨天的完成情况
    if (todayData.value) {
      localStorage.setItem(`habit_history_${yesterdayStr}`, JSON.stringify(todayData.value))
      
      // 更新连续天数
      updateStreak(todayData.value)
    }
    
    // 重置所有习惯的完成状态
    habits.value.forEach(habit => {
      habit.completed = false
      habit.lastCompleted = null
    })
    
    // 重置今日数据
    todayData.value = {
      date: new Date().toDateString(),
      habits: habits.value.map(h => ({ id: h.id, completed: false })),
      mood: null,
      weight: null,
      diary: '',
      knowledge: []
    }
    
    // 保存数据
    saveData()
  }

  // 更新连续天数
  const updateStreak = (yesterdayData: TodayData) => {
    const completedCount = yesterdayData.habits.filter(h => h.completed).length
    const totalCount = yesterdayData.habits.length
    
    if (completedCount === totalCount && totalCount > 0) {
      // 昨天全部完成，增加连续天数
      currentStreak.value++
      if (currentStreak.value > longestStreak.value) {
        longestStreak.value = currentStreak.value
      }
    } else if (completedCount === 0) {
      // 昨天一个都没完成，重置连续天数
      currentStreak.value = 0
    }
    // 如果部分完成，保持连续天数不变
  }

  // 加载数据
  const loadData = () => {
    try {
      // 加载习惯数据
      const habitsData = localStorage.getItem('habits')
      if (habitsData) {
        habits.value = JSON.parse(habitsData)
      }

      // 加载今日数据
      const today = new Date().toDateString()
      const todayDataStr = localStorage.getItem(`habit_today_${today}`)
      if (todayDataStr) {
        todayData.value = JSON.parse(todayDataStr)
      } else {
        todayData.value = {
          date: today,
          habits: habits.value.map(h => ({ id: h.id, completed: false })),
          mood: null,
          weight: null,
          diary: '',
          knowledge: []
        }
      }

      // 加载历史数据
      loadHistoryData()

      // 加载统计数据
      loadStatsData()

    } catch (error) {
      console.error('加载数据失败:', error)
    }
  }

  // 加载历史数据（本地）
  const loadHistoryDataLocal = () => {
    const keys = Object.keys(localStorage)
    const historyKeys = keys.filter(key => key.startsWith('habit_history_'))
    
    historyData.value = {}
    historyKeys.forEach(key => {
      const date = key.replace('habit_history_', '')
      historyData.value[date] = JSON.parse(localStorage.getItem(key)!)
    })
  }

  // 加载统计数据（本地）
  const loadStatsDataLocal = () => {
    currentStreak.value = parseInt(localStorage.getItem('habit_currentStreak') || '0')
    longestStreak.value = parseInt(localStorage.getItem('habit_longestStreak') || '0')
    
    // 加载知识数据
    const knowledgeData = localStorage.getItem('knowledge')
    if (knowledgeData) {
      knowledge.value = JSON.parse(knowledgeData)
    }
  }

  // 加载数据 - 优先从Supabase加载，如果失败则从本地加载
  const loadDataWithSupabaseFallback = async () => {
    // 首先尝试从Supabase加载
    const supabaseLoaded = await loadFromSupabase()
    
    if (!supabaseLoaded) {
      // 如果Supabase加载失败，则从本地存储加载
      try {
        // 加载习惯数据
        const habitsData = localStorage.getItem('habits')
        if (habitsData) {
          habits.value = JSON.parse(habitsData)
        }

        // 加载今日数据
        const today = new Date().toDateString()
        const todayDataStr = localStorage.getItem(`habit_today_${today}`)
        if (todayDataStr) {
          todayData.value = JSON.parse(todayDataStr)
        } else {
          todayData.value = {
            date: today,
            habits: habits.value.map(h => ({ id: h.id, completed: false })),
            mood: null,
            weight: null,
            diary: '',
            knowledge: []
          }
        }

        // 加载历史数据
        loadHistoryDataLocal()

        // 加载统计数据
        loadStatsDataLocal()

      } catch (error) {
        console.error('加载数据失败:', error)
      }
    }
  }

  // 加载历史数据
  const loadHistoryData = () => {
    const keys = Object.keys(localStorage)
    const historyKeys = keys.filter(key => key.startsWith('habit_history_'))
    
    historyData.value = {}
    historyKeys.forEach(key => {
      const date = key.replace('habit_history_', '')
      historyData.value[date] = JSON.parse(localStorage.getItem(key)!)
    })
  }

  // 加载统计数据
  const loadStatsData = () => {
    currentStreak.value = parseInt(localStorage.getItem('habit_currentStreak') || '0')
    longestStreak.value = parseInt(localStorage.getItem('habit_longestStreak') || '0')
    
    // 加载知识数据
    const knowledgeData = localStorage.getItem('knowledge')
    if (knowledgeData) {
      knowledge.value = JSON.parse(knowledgeData)
    }
  }

  // 保存数据 - 同时保存到本地和Supabase
  const saveData = async () => {
    try {
      // 保存到本地存储
      saveToLocal()
      
      // 异步保存到Supabase
      saveToSupabase()
      
    } catch (error) {
      console.error('保存数据失败:', error)
    }
  }

  // 仅保存到本地存储
  const saveToLocal = () => {
    try {
      // 检查存储容量
      checkStorageCapacity()
      
      // 保存习惯数据
      localStorage.setItem('habits', JSON.stringify(habits.value))
      
      // 保存今日数据
      const today = new Date().toDateString()
      localStorage.setItem(`habit_today_${today}`, JSON.stringify(todayData.value))
      
      // 保存统计数据
      localStorage.setItem('habit_currentStreak', currentStreak.value.toString())
      localStorage.setItem('habit_longestStreak', longestStreak.value.toString())
      
      // 保存知识数据
      localStorage.setItem('knowledge', JSON.stringify(knowledge.value))
      
    } catch (error) {
      console.error('保存本地数据失败:', error)
    }
  }

  // 检查存储容量
  const checkStorageCapacity = () => {
    try {
      const testKey = 'test_storage'
      const testValue = 'test'
      localStorage.setItem(testKey, testValue)
      localStorage.removeItem(testKey)
    } catch (error) {
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        cleanupOldData()
        throw error
      }
    }
  }

  // 清理旧数据
  const cleanupOldData = () => {
    const keys = Object.keys(localStorage)
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
    
    keys.forEach(key => {
      if (key.startsWith('habit_history_')) {
        const dateStr = key.replace('habit_history_', '')
        const date = new Date(dateStr)
        if (date < thirtyDaysAgo) {
          localStorage.removeItem(key)
        }
      }
    })
  }

  // 验证PIN码
  const validatePin = (pin: string) => {
    return pin === pinCode.value || pin === getStoredPin()
  }

  // 获取存储的PIN码
  const getStoredPin = () => {
    return localStorage.getItem('habit_pinCode') || pinCode.value
  }

  // 设置PIN码
  const setPinCode = (newPin: string) => {
    if (newPin && newPin.length >= 4) {
      localStorage.setItem('habit_pinCode', newPin)
      pinCode.value = newPin
      return true
    }
    return false
  }

  // 切换习惯完成状态
  const toggleHabit = (habitId: number) => {
    const habit = habits.value.find(h => h.id === habitId)
    if (habit) {
      habit.completed = !habit.completed
      if (habit.completed) {
        habit.lastCompleted = new Date().toISOString()
        habit.streak++
      } else {
        habit.streak = Math.max(0, habit.streak - 1)
      }
      
      // 更新今日数据
      if (todayData.value) {
        const todayHabit = todayData.value.habits.find(h => h.id === habitId)
        if (todayHabit) {
          todayHabit.completed = habit.completed
        }
      }
      
      saveData()
    }
  }

  // 添加习惯
  const addHabit = (name: string, icon: string, frequency: number[]) => {
    const habit: Habit = {
      id: Date.now(),
      name,
      icon,
      frequency,
      completed: false,
      createdAt: new Date().toISOString(),
      streak: 0,
      lastCompleted: null
    }
    
    habits.value.push(habit)
    if (todayData.value) {
      todayData.value.habits.push({ id: habit.id, completed: false })
    }
    saveData()
  }

  // 删除习惯
  const deleteHabit = (habitId: number) => {
    habits.value = habits.value.filter(h => h.id !== habitId)
    if (todayData.value) {
      todayData.value.habits = todayData.value.habits.filter(h => h.id !== habitId)
    }
    saveData()
  }

  // 保存日记
  const saveDiary = (content: string) => {
    if (todayData.value) {
      todayData.value.diary = content
      saveData()
    }
  }

  // 保存知识
  const saveKnowledge = (content: string, tags: string[]) => {
    if (content && tags.length > 0) {
      const knowledgeItem: Knowledge = {
        id: Date.now(),
        content,
        tags,
        date: new Date().toISOString()
      }
      
      if (todayData.value) {
        todayData.value.knowledge.push(knowledgeItem)
      }
      knowledge.value.push(knowledgeItem)
      saveData()
      
      return true
    }
    return false
  }

  // 选择心情
  const selectMood = (mood: number) => {
    if (todayData.value) {
      todayData.value.mood = mood
    } else {
      // 如果todayData不存在，创建一个新的
      const today = new Date().toDateString()
      todayData.value = {
        date: today,
        habits: habits.value.map(h => ({ id: h.id, completed: h.completed })),
        mood: mood,
        weight: null,
        diary: '',
        knowledge: []
      }
    }
    saveData()
  }

  // 记录体重
  const recordWeight = (weight: number) => {
    if (todayData.value) {
      todayData.value.weight = weight
    } else {
      // 如果todayData不存在，创建一个新的
      const today = new Date().toDateString()
      todayData.value = {
        date: today,
        habits: habits.value.map(h => ({ id: h.id, completed: h.completed })),
        mood: null,
        weight: weight,
        diary: '',
        knowledge: []
      }
    }
    saveData()
  }

  // 获取任务统计
  const getTaskStats = () => {
    if (habits.value && Array.isArray(habits.value)) {
      const total = habits.value.length
      const completed = habits.value.filter(h => h.completed).length
      return { total, completed }
    }
    return { total: 0, completed: 0 }
  }

  return {
    habits,
    todayData,
    historyData,
    currentStreak,
    longestStreak,
    knowledge,
    selectedTags,
    isPrivacyMode,
    initializeApp,
    loadData: loadDataWithSupabaseFallback,
    saveData,
    saveToLocal,
    loadFromSupabase,
    saveToSupabase,
    validatePin,
    getStoredPin,
    setPinCode,
    toggleHabit,
    addHabit,
    deleteHabit,
    saveDiary,
    saveKnowledge,
    selectMood,
    recordWeight,
    getTaskStats
  }
}