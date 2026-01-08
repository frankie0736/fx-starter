# Baileys App - 项目规范

## 运行时

使用 Bun 而不是 Node.js：

- `bun run dev` - 启动开发服务器
- `bun run build` - 构建生产版本
- `bun run db:push` - 推送数据库 schema
- `bun run db:studio` - 打开 Drizzle Studio

## 技术栈

- **框架**: TanStack Start (全栈 React 框架)
- **路由**: TanStack Router (类型安全路由)
- **样式**: Tailwind CSS v4 + shadcn/ui
- **数据库**: Drizzle ORM + PostgreSQL
- **认证**: Better Auth + Google One Tap
- **代码质量**: Biome (lint + format)

---

## 模块化架构规范

本项目采用 [Feature-Sliced Design](https://feature-sliced.design/) 思想，核心原则：

### 核心原则

1. **模块自包含**: 每个功能模块包含自己的组件、hooks、lib、类型
2. **可独立删除**: 删除任何 `features/*` 子目录不应影响其他功能
3. **单向依赖**: 只能向下依赖，不能向上或平级依赖
4. **公开 API**: 每个模块通过 `index.ts` 导出公开接口

### 目录结构

```
src/
├── features/           # 功能模块 (可独立删除)
│   ├── auth/           # 认证功能
│   │   ├── components/ # UI 组件
│   │   ├── hooks/      # React hooks
│   │   ├── lib/        # 业务逻辑
│   │   └── index.ts    # 公开 API
│   └── [feature]/      # 其他功能模块...
│
├── shared/             # 共享基础设施 (不可删除)
│   ├── ui/             # shadcn/ui 组件
│   ├── lib/            # 工具函数 (cn, etc.)
│   └── hooks/          # 通用 hooks
│
├── server/             # 服务端代码
│   ├── auth/           # Better Auth 配置
│   └── db/             # Drizzle ORM
│
├── routes/             # TanStack Router 页面
│   ├── __root.tsx      # 根布局
│   ├── index.tsx       # 首页 (公开)
│   ├── login.tsx       # 登录页 (公开)
│   ├── _auth.tsx       # 认证布局 (守卫)
│   ├── _auth/          # 需要登录的页面
│   │   ├── dashboard.tsx
│   │   └── profile.tsx
│   └── api/            # API 路由
│
└── styles.css          # 全局样式
```

### 依赖规则

```
routes → features → shared → (外部库)
           ↓
        server
```

- `routes/` 可以导入 `features/` 和 `shared/`
- `features/` 可以导入 `shared/` 和 `server/`
- `shared/` 只能导入外部库
- **禁止**: `shared/` 导入 `features/`
- **禁止**: `features/A` 导入 `features/B`

### 添加新功能模块

1. 在 `features/` 下创建新目录
2. 创建 `index.ts` 导出公开 API
3. 在 `routes/` 中使用

```bash
# 示例：添加 notification 功能
mkdir -p src/features/notification/{components,hooks,lib}
touch src/features/notification/index.ts
```

### 删除功能模块

直接删除 `features/[name]` 目录，然后：

1. 删除 `routes/` 中的相关导入
2. 运行 `bun run dev` 确认无报错

### TanStack Router 路由规范

- `_` 前缀 = Pathless Layout Route (不影响 URL)
- `_auth.tsx` = 认证守卫布局
- `_auth/*.tsx` = 需要登录的页面
- `api/*.ts` = API 路由

### shadcn/ui 组件

添加新组件：

```bash
bunx shadcn@latest add [component-name]
```

组件会自动安装到 `src/shared/ui/`

---

## 环境变量

参考 `.env.example` 和 `.env.local`

## Git 提交规范

- 不要添加 "Generated with Claude" 等 footer
- 保持提交信息简洁专业
