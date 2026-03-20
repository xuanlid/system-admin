# Vue3 + TypeScript + TinyVue 管理系统

基于 Vue3、TypeScript、TinyVue 和 Vite 构建的现代化管理系统。

## 🚀 特性

- ⚡️ Vue 3 + Vite - 快速的开发体验
- 🔥 TypeScript - 类型安全
- 🎨 TinyVue - 企业级组件库
- 📦 Pinia - 状态管理
- 🛣️ Vue Router - 路由管理
- 📊 ECharts - 数据可视化
- 🎯 Composition API - 现代化的代码组织
- 💅 SCSS - CSS 预处理器

## 📦 安装

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 🏗️ 项目结构

```
vue-admin-system/
├── src/
│   ├── api/              # API 接口
│   ├── assets/           # 静态资源
│   │   └── styles/       # 样式文件
│   ├── components/       # 组件
│   │   ├── layout/       # 布局组件
│   │   ├── common/       # 公共组件
│   │   └── charts/       # 图表组件
│   ├── composables/      # 组合式函数
│   ├── router/           # 路由配置
│   ├── stores/           # 状态管理
│   ├── types/            # TypeScript 类型
│   ├── utils/            # 工具函数
│   ├── views/            # 页面视图
│   ├── App.vue           # 根组件
│   └── main.ts           # 入口文件
├── public/               # 公共资源
├── index.html            # HTML 模板
├── vite.config.ts        # Vite 配置
├── tsconfig.json         # TypeScript 配置
└── package.json          # 项目配置
```

## 📄 功能模块

### 1. 仪表盘 (Dashboard)
- 统计卡片展示
- 访问量趋势图表
- 最近活动列表

### 2. 用户管理 (Users)
- 用户列表展示
- 用户增删改查
- 搜索和筛选

### 3. 数据统计 (Analytics)
- 多维度数据展示
- 图表可视化
- 数据分析

### 4. 产品管理 (Products)
- 产品列表管理
- 分类筛选
- 库存管理

### 5. 系统设置 (Settings)
- 基本设置
- 安全配置
- 通知管理

## 🔑 默认账号

```
用户名: admin
密码: 123456
```

## 🛠️ 技术栈

- **框架**: Vue 3.3+
- **语言**: TypeScript 5.0+
- **构建工具**: Vite 5.0+
- **UI 组件**: TinyVue (OpenTiny)
- **状态管理**: Pinia
- **路由**: Vue Router 4
- **图表**: @opentiny/huicharts (OpenTiny HuiCharts)
- **HTTP**: Axios
- **样式**: SCSS

## 📝 开发规范

### 命名规范
- 组件: PascalCase (UserList.vue)
- 文件夹: kebab-case (user-management)
- 变量/函数: camelCase (getUserList)
- 常量: UPPER_SNAKE_CASE (API_BASE_URL)

### 代码规范
- 使用 Composition API + `<script setup>`
- 优先使用组合式函数封装逻辑
- 使用 TypeScript 严格模式
- 组件 Props 必须定义类型

## 🔧 配置

### 环境变量

创建 `.env.development` 和 `.env.production` 文件：

```env
# .env.development
VITE_API_BASE_URL=http://localhost:8080/api

# .env.production
VITE_API_BASE_URL=https://api.example.com
```

### Vite 配置

路径别名已配置：
- `@` -> `src/`
- `@api` -> `src/api/`
- `@components` -> `src/components/`
- `@views` -> `src/views/`
- `@stores` -> `src/stores/`
- `@utils` -> `src/utils/`
- `@types` -> `src/types/`

## 📚 相关文档

- [Vue 3 文档](https://cn.vuejs.org/)
- [TinyVue 文档](https://opentiny.design/tiny-vue)
- [Vite 文档](https://cn.vitejs.dev/)
- [TypeScript 文档](https://www.typescriptlang.org/)
- [Pinia 文档](https://pinia.vuejs.org/zh/)
- [TinyCharts 文档](https://opentiny.design/tiny-charts)
- [HuiCharts NPM](https://www.npmjs.com/package/@opentiny/huicharts)

## 📄 License

MIT
