# Supabase 配置指南

本指南将帮助您配置Supabase后端，将习惯追踪器的数据从本地存储迁移到云端。

## 1. 创建 Supabase 项目

1. 访问 [Supabase](https://supabase.com/) 并创建一个新项目
2. 记下项目 URL 和匿名密钥（anon key）

## 2. 创建数据库表

在 Supabase SQL 编辑器中运行以下 SQL 语句来创建数据表：

```sql
-- 创建习惯数据表
CREATE TABLE habit_data (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE,
  habits JSONB DEFAULT '[]',
  today_data JSONB,
  history_data JSONB DEFAULT '{}',
  current_streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  knowledge JSONB DEFAULT '[]',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 为 updated_at 创建触发器
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_habit_data_updated_at 
  BEFORE UPDATE ON habit_data 
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();

-- 为用户表启用 RLS (Row Level Security)
ALTER TABLE habit_data ENABLE ROW LEVEL SECURITY;

-- 创建策略，允许用户访问自己的数据
CREATE POLICY "Users can view own habit data" ON habit_data
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own habit data" ON habit_data
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own habit data" ON habit_data
  FOR UPDATE USING (auth.uid() = user_id);
```

## 3. 配置环境变量

将以下内容复制到 `.env` 文件中：

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 4. 启用身份验证

在 Supabase 项目设置中：

1. 转到 "Authentication" > "Providers"
2. 启用所需的登录方式（邮箱/密码等）
3. 在 "Authentication" > "Settings" 中添加重定向 URL

## 5. 部署到 Vercel

当部署到 Vercel 时，请在项目设置中添加环境变量：

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## 6. 本地开发

对于本地开发，创建 `.env.local` 文件并添加 Supabase 配置：

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 7. 数据同步策略

应用采用以下数据同步策略：

- 数据优先从 Supabase 加载
- 如果云端加载失败，则从本地存储加载
- 数据同时保存到本地和云端
- 定期（每30秒）同步数据到云端

## 安全性

- 使用 Supabase 的 Row Level Security (RLS) 保护数据
- 只允许用户访问自己的数据
- 所有请求都经过身份验证

这个配置将使您的习惯追踪器应用拥有完整的云端数据同步功能，用户可以在不同设备间同步数据。