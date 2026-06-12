# Vercel 部署指南

这份文档用于把原型发布到 Vercel，让团队成员通过链接访问。

## 推荐方式

推荐先把项目放到 GitHub，再用 Vercel 连接仓库。这样每次推送代码，Vercel 都可以自动重新部署。

## Vercel 项目设置

在 Vercel 新建 Project 时保持以下设置：

| 项目 | 设置 |
| --- | --- |
| Framework Preset | Vite |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

项目根目录保持默认即可。

## 访问码保护

如果原型只给内部评审，建议开启访问码。进入 Vercel Project 的 Settings -> Environment Variables，增加：

```text
ACCESS_CODES=demo-code-1,demo-code-2
ACCESS_SESSION_SECRET=replace-with-a-long-random-secret
```

说明：

- `ACCESS_CODES` 是允许访问原型的访问码，可以用逗号、分号或换行分隔。
- `ACCESS_SESSION_SECRET` 用于生成登录 Cookie，建议填写一段较长的随机字符串。
- 修改环境变量后，需要在 Vercel 里重新部署一次。

部署完成后，访问：

```text
https://你的域名/access
```

输入访问码即可进入原型。

## 不需要访问码时

如果只是公开演示，可以不配置 `ACCESS_CODES` 和 `ACCESS_SESSION_SECRET`。但当前项目内置了访问保护流程，公开部署前建议确认是否真的可以让所有人访问。

## 发布前检查

本地先执行：

```bash
npm run build
```

再检查：

- 首页能打开。
- 左侧菜单能切换。
- 顶部「文档」能打开当前页面文档。
- 刷新深层页面不会 404。
- 如果开启访问码，退出登录后会回到 `/access`。

## 常见问题

| 问题 | 处理方式 |
| --- | --- |
| 页面刷新后 404 | 确认 `vercel.json` 还在项目根目录，里面有 SPA rewrites 配置 |
| 输入访问码失败 | 检查 Vercel 环境变量是否配置到当前部署环境，并重新部署 |
| 部署失败 | 先在本地执行 `npm run build`，按报错修正后再推送 |
| 页面名称还是模板名 | 修改 `src/app/appConfig.ts` 后重新部署 |
