# 产品原型模板

这是一个面向 ToB 后台管理系统的原型项目模板。它适合没有技术背景的产品新人快速开始：先改项目信息，再写菜单 PRD，按 Ant Design UI 规范组合页面，最后把原型部署到 Vercel 供团队评审。

## 你会用到的文件

| 想做的事 | 主要看这里 |
| --- | --- |
| 了解怎么开始一个新原型 | `docs/getting-started.md` |
| 查看 UI 与 Ant Design 组件使用规范 | `docs/ui-guidelines.md` 和左侧“UI 规范”菜单 |
| 写每个菜单或模块的 PRD | `docs/product` |
| 修改项目名称、访问页标题 | `src/app/appConfig.ts` |
| 新增左侧菜单 | `src/app/navigation.tsx` |
| 新增页面访问地址 | `src/app/router.tsx` |
| 部署到 Vercel | `docs/vercel-deployment.md` |

## 第一次运行

先安装 Node.js，然后在项目目录执行：

```bash
npm install
npm run dev
```

浏览器访问：

```text
http://localhost:5173
```

如果只想先看模板效果，打开首页和左侧“UI 规范”即可。

## 开始自己的原型

1. 修改 `src/app/appConfig.ts`，把模板名称换成你的项目名称。
2. 在 `docs/product` 新建第一个业务菜单 PRD，参考 `_template.md` 的输出要求，自主组织最适合该模块的结构。
3. 阅读 `docs/ui-guidelines.md`，按业务任务选择 Ant Design 组件组合。
4. 在 `src/app/navigation.tsx` 增加菜单，在 `src/app/router.tsx` 增加路由。
5. 在 `src/data/productDocs.ts` 和 `docs/product/README.md` 登记这份菜单文档。
6. 执行 `npm run build`，确认项目可以正常发布。

更详细的步骤见 `docs/getting-started.md`。

## 常用命令

```bash
npm run dev        # 本地设计和预览
npm run build      # 发布前检查并生成 dist
npm run preview    # 预览构建后的版本
npm run typecheck  # 只做类型检查
```

## 部署到 Vercel

推荐通过 GitHub 连接 Vercel：

1. 把项目推送到 GitHub。
2. 在 Vercel 新建 Project，选择这个仓库。
3. Framework 选择 Vite，Build Command 使用 `npm run build`，Output Directory 使用 `dist`。
4. 如需访问码保护，在 Vercel 环境变量中配置：

```text
ACCESS_CODES=demo-code-1,demo-code-2
ACCESS_SESSION_SECRET=replace-with-a-long-random-secret
```

完成后打开 Vercel 分配的域名，先访问 `/access` 输入访问码，再进入原型。详细说明见 `docs/vercel-deployment.md`。

## 模板包含

- React + TypeScript + Vite
- Ant Design 5 后台组件体系
- 左侧导航、顶部文档入口和单页 UI 规范
- PRD 目录和菜单文档索引
- Vercel SPA 路由配置
- 可选访问码保护能力

访问码机制只适合原型预览保护，正式系统应接入真实身份认证和权限体系。
