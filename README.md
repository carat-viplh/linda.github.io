# Personal Website — LINDA_OS

赛博朋克个人作品集（Vite + React），视觉基于 `stitch_linda` 导出原型。

## 本地开发

```bash
npm install
npm run dev
```

## GitHub Pages 托管（docs）

仓库：[carat-viplh/linda.github.io](https://github.com/carat-viplh/linda.github.io)

站点地址：https://carat-viplh.github.io/linda.github.io/

### 关键细节（本仓库已配置）

| 项 | 说明 |
|----|------|
| 发布目录 | 构建产物输出到仓库根目录的 `docs/` |
| `base` | `/linda.github.io/`（项目站子路径，见 [Vite 静态部署文档](https://vite.dev/guide/static-deploy)） |
| 路由 | `BrowserRouter` 的 `basename` 同步为 `/linda.github.io` |
| SPA 回退 | 构建后复制 `docs/404.html`，避免刷新子路由 404 |
| `.nojekyll` | 避免 Pages 按 Jekyll 忽略下划线资源 |

### 在 GitHub 上启用 Pages

1. 打开仓库 **Settings → Pages**
2. **Build and deployment → Source** 选择 **Deploy from a branch**
3. Branch 选 **`main`**，文件夹选 **`/docs`**
4. 保存后等待 1–2 分钟即可访问

### 重新发布

```bash
npm run build
git add docs
git commit -m "chore: rebuild docs for GitHub Pages"
git push
```

## 页面

| 路由 | 导航名 |
|------|--------|
| `/` | HOME |
| `/projects` | PROJECTS |
| `/about` | CORE_DATA |
| `/contact` | UPLINK |

## 改内容

- `src/data/site.js` — 品牌文案
- `src/data/projects.js` — 项目
- `src/data/experience.js` — 技能 / 经历
- `src/data/contact.js` — 联系
