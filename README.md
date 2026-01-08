# fx-starter

个人全栈 React 脚手架，采用模块化架构设计，开箱即用。

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | [TanStack Start](https://tanstack.com/start) |
| 路由 | [TanStack Router](https://tanstack.com/router) (类型安全) |
| 样式 | [Tailwind CSS v4](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com) |
| 数据库 | [Drizzle ORM](https://orm.drizzle.team) + PostgreSQL |
| 认证 | [Better Auth](https://better-auth.com) + Google One Tap |
| 代码质量 | [Biome](https://biomejs.dev) + [Husky](https://typicode.github.io/husky/) |
| 运行时 | [Bun](https://bun.sh) |

## 快速开始

### 1. 安装依赖

```bash
bun install
```

### 2. 配置环境变量

```bash
cp .env.example .env.local
```

编辑 `.env.local` 填入：
- `DATABASE_URL` - PostgreSQL 连接字符串
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` - [Google Cloud Console](https://console.cloud.google.com/apis/credentials) 获取
- `VITE_GOOGLE_CLIENT_ID` - 同上，用于客户端

### 3. 启动数据库 (Docker)

```bash
docker run -d --name fx-pg \
  -e POSTGRES_USER=fx \
  -e POSTGRES_PASSWORD=fx123 \
  -e POSTGRES_DB=fx \
  -p 5432:5432 postgres:17-alpine
```

### 4. 推送数据库 Schema

```bash
bun run db:push
```

### 5. 启动开发服务器

```bash
bun run dev
```

访问 http://localhost:5678

## 项目结构

```
src/
├── features/           # 功能模块 (可独立删除)
│   └── auth/           # 认证功能
│       ├── components/
│       ├── lib/
│       └── index.ts    # 公开 API
│
├── shared/             # 共享基础设施
│   ├── ui/             # shadcn/ui 组件
│   └── lib/            # 工具函数
│
├── server/             # 服务端代码
│   ├── auth/           # Better Auth 配置
│   └── db/             # Drizzle ORM
│
└── routes/             # 页面路由
    ├── index.tsx       # 首页 (公开)
    ├── login.tsx       # 登录页 (公开)
    ├── _auth.tsx       # 认证守卫布局
    └── _auth/          # 需要登录的页面
        ├── dashboard.tsx
        └── profile.tsx
```

## 可用命令

| 命令 | 说明 |
|------|------|
| `bun run dev` | 启动开发服务器 (端口 5678) |
| `bun run build` | 构建生产版本 |
| `bun run preview` | 预览生产构建 |
| `bun run typecheck` | TypeScript 类型检查 |
| `bun run lint` | Biome 代码检查 |
| `bun run lint:fix` | Biome 自动修复 |
| `bun run format` | Biome 格式化 |
| `bun run db:push` | 推送 Schema 到数据库 |
| `bun run db:studio` | 打开 Drizzle Studio |
| `bun run test` | 运行测试 |

## 模块化架构

本项目采用 [Feature-Sliced Design](https://feature-sliced.design/) 思想：

### 核心原则

1. **模块自包含** - 每个 feature 包含自己的组件、hooks、逻辑
2. **可独立删除** - 删除 `features/*` 任意子目录不影响其他功能
3. **单向依赖** - `routes → features → shared`

### 添加新功能

```bash
mkdir -p src/features/[name]/{components,hooks,lib}
echo 'export {}' > src/features/[name]/index.ts
```

### 添加 shadcn 组件

```bash
bunx shadcn@latest add [component-name]
```

组件自动安装到 `src/shared/ui/`

## 路由守卫

使用 TanStack Router 的 Pathless Layout Routes：

- `_auth.tsx` - 认证守卫布局，自动重定向未登录用户
- `_auth/*.tsx` - 所有需要登录的页面放这里

## Git Hooks

Husky 配置了以下检查：

| Hook | 检查内容 |
|------|----------|
| `pre-commit` | Biome 检查暂存文件 |
| `pre-push` | TypeScript 类型检查 + 生产构建 |

跳过检查（紧急情况）：
```bash
git commit --no-verify
git push --no-verify
```

## 部署

构建生产版本：

```bash
bun run build
```

支持部署到：
- Vercel
- Netlify
- Cloudflare Workers
- 任何 Node/Bun 环境

## 参考文档

- [TanStack Start](https://tanstack.com/start/latest)
- [TanStack Router](https://tanstack.com/router/latest)
- [Better Auth](https://www.better-auth.com/docs)
- [Drizzle ORM](https://orm.drizzle.team/docs/overview)
- [shadcn/ui](https://ui.shadcn.com/docs)
- [Biome](https://biomejs.dev/guides/getting-started/)

## License

MIT
