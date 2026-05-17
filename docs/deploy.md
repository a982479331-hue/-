# NEXT.STORE 部署文档

## 1. 项目概述

NEXT.STORE 是一个基于 React + TypeScript + Vite 构建的现代电商商城系统，支持多主题切换、后台管理、商品采集、支付结算等完整功能。

| 项目属性 | 说明 |
|---------|------|
| 项目名称 | NEXT.STORE |
| 技术栈 | React 19 + TypeScript + Vite + Tailwind CSS |
| 路由方式 | HashRouter (兼容静态部署) |
| 状态管理 | React Context API + localStorage |
| 预置商品 | 96个 (4模板 x 24个) |
| 默认管理员 | admin@next.store / admin123 |

## 2. 环境要求

| 依赖 | 最低版本 | 推荐版本 |
|------|---------|---------|
| Node.js | 18.x | 20.x |
| npm | 9.x | 10.x |
| 现代浏览器 | Chrome 90+ | 最新版 |

> 支持 Chrome、Firefox、Safari、Edge 等所有现代浏览器。IE 不支持。

## 3. 本地开发部署

### 3.1 解压源码

```bash
# 解压源码包
unzip next-store-source.zip -d next-store
cd next-store
```

### 3.2 安装依赖

```bash
npm install
```

> 依赖包约 40+ 个生产依赖、20+ 个开发依赖，安装时间约 1-3 分钟（取决于网络）。

### 3.3 启动开发服务器

```bash
npm run dev
```

默认在 `http://localhost:3000` 启动，支持热更新（HMR）。

### 3.4 构建生产版本

```bash
npm run build
```

构建产物输出到 `dist/` 目录，包含：
- `index.html` - 入口 HTML
- `assets/` - 打包后的 JS/CSS (带 hash 缓存)
- 可直接部署到任何静态服务器

### 3.5 本地预览生产版本

```bash
npm run preview
```

## 4. 生产环境部署

### 4.1 静态服务器部署 (推荐)

由于使用 HashRouter，项目可以部署到任何静态服务器，无需后端支持。

#### Nginx 部署

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/next-store/dist;
    index index.html;

    # 静态资源缓存
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # 所有路由指向 index.html (SPA)
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

#### Apache 部署

确保 `.htaccess` 文件存在于 `dist/` 目录：

```apache
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteBase /
    RewriteRule ^index\.html$ - [L]
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule . /index.html [L]
</IfModule>
```

#### 对象存储部署 (OSS/S3)

1. 将 `dist/` 目录内容上传到 OSS/S3 存储桶
2. 配置存储桶为静态网站托管
3. 设置默认页面为 `index.html`
4. 配置 404 页面也指向 `index.html`

### 4.2 Docker 部署

```dockerfile
# Dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

```bash
# 构建镜像
docker build -t next-store .

# 运行容器
docker run -d -p 8080:80 --name next-store next-store
```

### 4.3 平台一键部署

#### Vercel / Netlify / Cloudflare Pages

1. Fork 或上传代码到 Git 仓库
2. 在平台中导入项目
3. 构建命令：`npm run build`
4. 输出目录：`dist`
5. 自动部署

#### GitHub Pages

```bash
# 安装 gh-pages
npm install -D gh-pages

# 在 package.json 中添加
"homepage": "https://yourname.github.io/repo-name",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}

# 部署
npm run deploy
```

## 5. 部署后配置

### 5.1 首次访问

打开部署地址后：
1. 点击右上角 **登录**
2. 使用默认管理员账号登录
3. 进入 **后台管理** 进行系统配置

### 5.2 网站设置

进入后台 > 系统设置，可配置：

| 配置项 | 说明 | 示例值 |
|--------|------|--------|
| 网站标题 | 显示在浏览器标签和页脚 | My Shop |
| 公司名称 | 页脚版权信息 | ABC Technology Co., Ltd. |
| ICP备案号 | 点击跳转工信部 | 京ICP备XXXXXXXX号 |
| 公司地址 | 页脚联系信息 | 北京市朝阳区... |
| 联系电话 | 页脚联系信息 | 400-123-4567 |
| 联系邮箱 | 页脚联系信息 | contact@example.com |
| Hero副标题 | 首页大标题下方描述 | 欢迎来到我们的商城 |
| Hero按钮文字 | CTA按钮文字 | 立即选购 |
| 分类标题1 | 第一商品区块标题 | 热门推荐 |
| 分类副标题1 | 第一商品区块副标题 | 本季最受欢迎 |
| 分类标题2 | 第二商品区块标题 | 新品上市 |
| 分类副标题2 | 第二商品区块副标题 | 精选新品抢先看 |
| 滚动文字 | 底部滚动标语 | SMART STORES MODERN |
| 滚动开关 | 是否显示滚动条 | 开启 |
| 主题选择 | 切换整体风格 | 默认/杂志风/粗野主义/日式 |

### 5.3 主题切换

系统内置 4 套主题，切换即时生效：

| 主题 | 风格特点 | 适用场景 |
|------|---------|---------|
| 默认 | 极简黑白、现代感 | 通用商城 |
| 杂志风 | 衬线字体、不对称布局 | 时尚品牌 |
| 粗野主义 | 粗边框、硬阴影、撞色 | 潮牌/艺术 |
| 日式极简 | 大圆角、柔和色调、留白 | 生活方式 |

## 6. 数据持久化

所有数据存储在浏览器 **localStorage** 中：

| Key | 内容 | 说明 |
|-----|------|------|
| `siteConfig` | 网站配置 | 主题、标题、公司信息等 |
| `registeredUsers` | 注册用户列表 | 用户注册数据 |

> 清除浏览器数据会丢失所有配置和注册用户。建议定期导出备份。

## 7. 常见问题

### Q: 部署后页面刷新 404？
A: 确认服务器已配置 SPA 回退（所有路由指向 index.html）。使用 HashRouter 已天然兼容，检查服务器是否拦截了 `#/` 路由。

### Q: 图片加载失败？
A: 商品图片使用 DummyJSON CDN (`cdn.dummyjson.com`)，需要网络能访问该域名。国内部署建议替换为国内图床或本地图片。

### Q: 如何修改默认商品？
A: 编辑 `src/contexts/StoreContext.tsx` 中的 `initialProducts` 数组，然后重新构建部署。

### Q: 如何接入真实支付？
A: 编辑 `src/pages/Checkout.tsx`，将模拟支付逻辑替换为真实支付 SDK（微信支付/支付宝）的调用。

### Q: 构建产物过大？
A: 可以配置 Vite 的代码分割，将 `src/App.tsx` 中各页面改为 `React.lazy()` 动态导入。

## 8. 目录结构

```
next-store/
├── dist/               # 构建产物 (部署此目录)
├── docs/               # 文档
├── public/             # 静态资源
├── src/
│   ├── components/ui/  # shadcn/ui 组件库
│   ├── contexts/       # 全局状态管理
│   ├── hooks/          # 自定义 Hooks
│   ├── lib/            # 工具函数
│   ├── pages/          # 页面组件
│   ├── sections/       # 页面区块组件
│   ├── App.tsx         # 根组件 (路由)
│   ├── index.css       # 全局样式 + 主题变量
│   └── main.tsx        # 入口文件
├── index.html          # HTML 模板
├── package.json        # 依赖配置
├── tailwind.config.js  # Tailwind 配置
├── tsconfig.json       # TypeScript 配置
└── vite.config.ts      # Vite 构建配置
```

## 9. 联系支持

如有部署问题，请检查：
1. Node.js 版本是否符合要求
2. npm install 是否成功完成
3. 浏览器控制台是否有报错信息
