# YSY Personal Brand Website

一个极简双语个人品牌主页，使用 Next.js、TypeScript 和 Tailwind CSS 构建。页面内容统一维护在 `data/site.ts`。

## Run Locally

```bash
npm install
npm run dev
```

打开 `http://localhost:3000` 查看网站。

## Build

普通本地静态构建：

```bash
npm run build
```

GitHub Pages 项目页构建示例：

```powershell
$env:NEXT_PUBLIC_BASE_PATH="/website"; npm run build
```

构建产物会输出到 `out/`。

## Deploy to GitHub Pages

1. 在 GitHub 创建仓库，例如 `ysygpt0128-art/website`。
2. 把本地仓库推送到 GitHub 的 `main` 分支。
3. 打开仓库 `Settings -> Pages`。
4. 在 `Build and deployment` 中选择 `Source: GitHub Actions`。
5. 每次 push 到 `main` 时，`.github/workflows/deploy.yml` 会自动构建并发布 `out/`。

默认发布地址：

```text
https://ysygpt0128-art.github.io/website/
```

如果你的仓库名不是 `website`，请修改 `.github/workflows/deploy.yml` 里的：

```yaml
NEXT_PUBLIC_BASE_PATH: /website
```

例如仓库名是 `brand-home`，就改成 `/brand-home`。如果部署到用户主页仓库 `ysygpt0128-art.github.io`，把它改成空字符串。

## Content

- 个人信息、双语文案、链接、项目入口：`data/site.ts`
- 头像资源：`public/images/ysy-avatar.png`
- 首页实现：`app/page.tsx`
- GitHub Pages workflow：`.github/workflows/deploy.yml`
