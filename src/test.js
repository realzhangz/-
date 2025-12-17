import { createApp } from 'vue'

const app = createApp({
  template: `
    <div id="app">
      <h1>测试页面</h1>
      <p>如果能看到这个页面，说明Vue基本功能正常</p>
    </div>
  `
})

app.mount('#app')