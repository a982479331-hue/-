# NEXT.STORE 开发技术总结文档

## 1. 技术架构总览

```
┌─────────────────────────────────────────────────────┐
│                    前端层 (React 19)                   │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐            │
│  │  首页     │ │ 商品页   │ │ 购物车   │            │
│  │  Home    │ │ Products │ │  Cart    │            │
│  └──────────┘ └──────────┘ └──────────┘            │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐            │
│  │ 结算页   │ │ 登录注册 │ │ 后台管理 │            │
│  │ Checkout │ │Login/Reg │ │  Admin   │            │
│  └──────────┘ └──────────┘ └──────────┘            │
├─────────────────────────────────────────────────────┤
│                   UI 组件层                           │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐            │
│  │ shadcn/ui│ │  Lucide  │ │ Tailwind  │            │
│  │ 40+组件  │ │ 图标库   │ │ CSS框架  │            │
│  └──────────┘ └──────────┘ └──────────┘            │
├─────────────────────────────────────────────────────┤
│                   状态管理层                          │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐            │
│  │ Context  │ │useReducer│ │useCallback│            │
│  │ 全局状态  │ │状态更新  │ │ 性能优化  │            │
│  └──────────┘ └──────────┘ └──────────┘            │
├─────────────────────────────────────────────────────┤
│                   数据持久层                          │
│  ┌──────────┐ ┌──────────┐                          │
│  │localStorage│ │ 内存状态 │                          │
│  │配置/用户  │ │ 运行时   │                          │
│  └──────────┘ └──────────┘                          │
├─────────────────────────────────────────────────────┤
│                   外部数据源                          │
│  ┌──────────┐                                       │
│  │DummyJSON │ - 商品图片/描述CDN                     │
│  │   API    │                                       │
│  └──────────┘                                       │
└─────────────────────────────────────────────────────┘
```

## 2. 核心技术栈

### 2.1 框架与库

| 技术 | 版本 | 用途 |
|------|------|------|
| React | 19.2.0 | UI 框架 |
| TypeScript | 5.9.3 | 类型安全 |
| Vite | 7.2.4 | 构建工具 / 开发服务器 |
| Tailwind CSS | 3.4.19 | 原子化 CSS 框架 |
| shadcn/ui | latest | 基于 Radix UI 的组件库 |
| react-router | 7.15.1 | 客户端路由 (HashRouter) |
| GSAP | 3.15.0 | 动画引擎 (ScrollTrigger) |
| Lucide React | 0.562.0 | 图标库 |

### 2.2 shadcn/ui 使用的组件

| 组件 | 用途 | 所在页面 |
|------|------|---------|
| Dialog | 弹窗对话框 | Admin (商品编辑/订单详情) |
| Sheet | 侧边抽屉 | Navbar (移动端菜单) |
| Tabs | 标签页切换 | Admin (订单状态筛选) |
| Table | 数据表格 | Admin (商品/订单/用户列表) |
| Button | 按钮 | 全局 |
| Input | 输入框 | 全局表单 |
| Textarea | 多行文本 | Admin (商品描述) |
| Select | 下拉选择 | Admin (分类/状态选择) |
| Switch | 开关 | Admin (功能开关) |
| Badge | 状态标签 | Admin (订单状态) |

### 2.3 路由系统

使用 `react-router` 的 `HashRouter`：

```tsx
// main.tsx
<HashRouter>
  <App />
</HashRouter>

// App.tsx 路由表
<Route path="/"           element={<Home />} />
<Route path="/products"   element={<Products />} />
<Route path="/products/:id" element={<ProductDetail />} />
<Route path="/cart"       element={<Cart />} />
<Route path="/checkout"   element={<Checkout />} />
<Route path="/login"      element={<Login />} />
<Route path="/register"   element={<Register />} />
<Route path="/admin"      element={<Admin />} />
```

HashRouter 使用 URL hash (`/#/path`)，兼容所有静态托管平台，无需服务器端路由配置。

## 3. 状态管理架构

### 3.1 StoreContext 设计

采用 **React Context + useState + useCallback** 实现全局状态管理：

```
StoreContext
├── products: Product[]          # 商品列表 (96个预置 + 可新增)
├── cart: CartItem[]             # 购物车
├── orders: Order[]              # 订单列表
├── collectionTasks: CollectionTask[]  # 采集任务
├── currentUser: User | null     # 当前登录用户
├── registeredUsers: User[]      # 注册用户列表
├── siteConfig: SiteConfig       # 网站配置 (主题、标题等)
└── Actions (30+ 方法)
    ├── Cart: addToCart, removeFromCart, updateCartQuantity, clearCart
    ├── Order: createOrder, updateOrderStatus
    ├── Product: addProduct, updateProduct, deleteProduct, importProducts
    ├── Collection: addCollectionTask, updateCollectionTask, deleteCollectionTask
    ├── User: login, logout, register, deleteUser
    └── Config: updateSiteConfig, getThemeProducts
```

### 3.2 数据流

```
用户操作 → Action 调用 → setState 更新 → Context 通知 → 组件重渲染
                                      ↓
                              localStorage 持久化 (siteConfig, registeredUsers)
```

### 3.3 主题切换机制

**CSS 变量驱动**：通过 `data-theme` 属性切换：

```css
/* index.css - 4套主题变量 */
body[data-theme="default"]   { --color-bg: #ffffff; --color-text: #000000; ... }
body[data-theme="editorial"] { --color-bg: #FAFAFA; --font-heading: Georgia; ... }
body[data-theme="brutalism"] { --border-width: 3px; --shadow-style: 4px 4px 0px #000; ... }
body[data-theme="japanese"]  { --border-radius: 16px; --color-bg: #F5F0E8; ... }
```

组件通过 `var(--xxx)` 引用变量，主题切换即时生效，无需刷新页面。

### 3.4 商品数据分区

96个商品按 ID 范围分属4个模板，通过 `getThemeProducts()` 筛选：

| 模板 | ID 范围 | 商品类别 | 数量 |
|------|---------|---------|------|
| 默认 (default) | 1-24 | 手机配件、手表、太阳镜、摩托车 | 24 |
| 杂志风 (editorial) | 1001-1024 | 笔记本、包袋、香水、家居、护肤品、美妆 | 24 |
| 粗野主义 (brutalism) | 2001-2024 | 智能手机、厨具、运动配件 | 24 |
| 日式极简 (japanese) | 3001-3024 | 平板、家具、车辆、生鲜、女鞋、男衬衫 | 24 |

## 4. 主题系统实现

### 4.1 主题差异化设计

四个主题不仅是颜色不同，**布局结构完全不同**：

| 组件 | 默认 | 杂志风 | 粗野主义 | 日式 |
|------|------|--------|---------|------|
| **Hero** | 居中对称 + 鼠标视差悬浮图 | 左7右5不对称 + 错位小图 | 居中对称 (变体) | 左文右图 + 竖排日文 + 圆装饰 |
| **商品网格** | 4列整齐网格 | CSS Columns 瀑布流错位 | 粗边框 + 硬阴影 + 撞色按钮 | 3列大圆角 + 柔和阴影 + 圆购物车 |
| **导航栏** | 透明→白色滚动变化 | 白色底 + 衬线字体 | 全黑底 + 白字 + 彩色按钮 | 米色底 + 深棕字 |
| **Footer** | 深底 + 服务保障5项 | 深底 + 服务保障5项 (衬线字体) | 全黑底 + 白字 + 彩色强调 | 深棕底 + 服务保障5项 |
| **卡片** | 细阴影 | 1px 边框无阴影 | 3px黑边 + 彩色硬阴影 | 大圆角 + 柔和阴影 |

### 4.2 主题条件渲染模式

每个多态组件采用条件渲染：

```tsx
// Hero.tsx
export default function Hero() {
  const { siteConfig } = useStore();
  const theme = siteConfig.theme || 'default';
  if (theme === 'editorial') return <HeroEditorial />;
  if (theme === 'japanese') return <HeroJapanese />;
  return <HeroDefault />; // default 和 brutalism 共用
}
```

## 5. 页面组件详解

### 5.1 前台页面

| 页面 | 文件 | 行数 | 核心功能 |
|------|------|------|---------|
| 首页 | Home.tsx | ~47 | 组合 Hero + 商品展示 + Features + Ticker + Footer |
| 商品列表 | Products.tsx | ~220 | 分类筛选、价格排序、搜索、分页 |
| 商品详情 | ProductDetail.tsx | ~184 | 图片展示、规格选择、加入购物车、相关推荐 |
| 购物车 | Cart.tsx | ~143 | 数量调整、删除、合计、结算跳转 |
| 结算页 | Checkout.tsx | ~270 | 地址表单、支付方式选择、模拟支付、成功页 |
| 登录 | Login.tsx | ~126 | 邮箱密码登录、管理员判断 |
| 注册 | Register.tsx | ~158 | 表单验证、用户创建、localStorage 持久化 |

### 5.2 后台管理 (Admin.tsx - 1653行)

采用侧边栏导航 + 内容区域布局，**强制白底黑字**不受前台主题影响。

| 模块 | 功能 |
|------|------|
| **数据概览** | 统计卡片（营收/订单/商品/客户）、营收趋势图、最近订单 |
| **商品管理** | CRUD 操作、分类筛选、分页、图片编辑 |
| **商品导入** | CSV 文件导入、API 采集（DummyJSON）、批量导入 |
| **订单管理** | 状态筛选、详情查看、状态更新（待处理→已支付→已发货→已送达） |
| **用户管理** | 注册用户列表、删除用户、管理员标识 |
| **采集管理** | 采集任务 CRUD、模拟执行、定时调度 |
| **系统设置** | 网站标题、Logo、公司信息、ICP备案、主题切换、Hero配置、分类标题、滚动条配置 |

### 5.3 公共区块组件

| 组件 | 文件 | 功能 |
|------|------|------|
| Navbar | Navbar.tsx | 响应式导航、购物车数量、用户状态、移动端抽屉 |
| Hero | Hero.tsx | 3种布局（默认/杂志风/日式）、鼠标视差、配置驱动 |
| ProductGrid | ProductGrid.tsx | 4种网格（默认/杂志风/粗野主义/日式）、加入购物车 |
| Features | Features.tsx | 第二商品区块、GSAP 滚动动画 |
| Ticker | Ticker.tsx | 无限滚动标语条 |
| Footer | Footer.tsx | 服务保障5项、公司信息、加大加粗版权/备案号 |

## 6. 动画实现

| 动画 | 技术 | 位置 |
|------|------|------|
| 滚动淡入 | GSAP + ScrollTrigger | Features 商品卡片 |
| 鼠标视差 | useState + mousemove | Hero 悬浮图片 |
| 无限滚动 | CSS @keyframes | Ticker 标语条 |
| 按钮悬浮 | CSS transition | 全局按钮 |
| 卡片悬浮 | CSS transform + shadow | 商品卡片 |
| 页面过渡 | CSS transition | 主题切换时背景/文字颜色 |

## 7. 本地存储设计

### 7.1 存储的 Key

```typescript
// siteConfig - 网站配置 (JSON 序列化)
localStorage.setItem('siteConfig', JSON.stringify({
  siteTitle: '...',
  theme: 'default',
  companyName: '...',
  icpNumber: '...',
  // ... 所有 SiteConfig 字段
}));

// registeredUsers - 注册用户列表
localStorage.setItem('registeredUsers', JSON.stringify([
  { id: 'u-001', name: '...', email: '...', password: '...', ... },
]));
```

### 7.2 初始化流程

```
启动 App
  → StoreProvider 初始化
    → loadSiteConfig() 从 localStorage 读取配置，无则使用 defaultSiteConfig
    → registeredUsers 从 localStorage 读取，无则使用 3 个预置用户
    → initialProducts 硬编码 96 个商品
    → initialOrders 硬编码 4 个示例订单
    → initialCollectionTasks 硬编码 3 个示例任务
```

## 8. 用户认证系统

### 8.1 登录逻辑

```
login(email, password)
  ├── 管理员: admin@next.store / admin123 → isAdmin: true
  └── 普通用户: 匹配 registeredUsers 数组
       ├── 成功: 设置 currentUser，返回 true
       └── 失败: 返回 false
```

### 8.2 权限控制

- 未登录用户：可浏览商品、加购物车、结算
- 登录用户：额外有用户名显示、退出按钮
- 管理员：额外显示"后台管理"入口链接

### 8.3 预置用户

| 类型 | 邮箱 | 密码 | 权限 |
|------|------|------|------|
| 管理员 | admin@next.store | admin123 | 后台全部权限 |
| 普通用户 | zhangsan@example.com | zs123456 | 前台购物 |
| 普通用户 | lisi@example.com | ls123456 | 前台购物 |
| 普通用户 | wangwu@example.com | ww123456 | 前台购物 |

## 9. 支付流程

```
购物车 → 结算页
  ├── 填写收货信息（姓名/邮箱/电话/地址/城市）
  ├── 选择支付方式（微信支付/支付宝/信用卡）
  ├── 提交订单 → 模拟 2 秒支付处理
  ├── createOrder() 创建订单 (status: 'pending')
  ├── clearCart() 清空购物车
  └── 显示成功页（含订单号）
```

## 10. 商品采集系统

### 10.1 设计

- 预置 3 个示例采集任务（淘宝/京东/拼多多）
- 支持添加自定义采集任务
- 任务属性：名称、API端点、分类、状态、调度频率
- 模拟执行：点击"运行"按钮模拟采集过程

### 10.2 DummyJSON API 集成

实际从 `dummyjson.com` 采集了 96 个真实商品数据，涵盖分类：
- mobile-accessories, mens-watches, laptops, womens-bags
- home-decoration, fragrances, smartphones, kitchen-accessories
- tablets, furniture, vehicle, groceries
- sunglasses, motorcycle, sports-accessories, skin-care
- beauty, womens-shoes, mens-shirts

## 11. 代码统计

```
总代码量: ~2,800 行 (TypeScript/TSX)

src/pages/Admin.tsx        1,653 行  (59%)  后台管理
src/pages/Checkout.tsx       270 行  (10%)  结算支付
src/pages/Products.tsx       220 行   (8%)  商品列表
src/pages/ProductDetail.tsx  184 行   (7%)  商品详情
src/pages/Register.tsx       158 行   (6%)  用户注册
src/pages/Login.tsx          126 行   (4%)  用户登录
src/pages/Cart.tsx           143 行   (5%)  购物车
src/pages/Home.tsx            47 行   (2%)  首页

src/sections/
  Navbar.tsx                 100 行
  Hero.tsx                   150 行
  ProductGrid.tsx            132 行
  Footer.tsx                  88 行
  Features.tsx                45 行
  Ticker.tsx                  42 行

src/contexts/StoreContext.tsx ~560 行
```

## 12. 性能优化

| 优化点 | 实现方式 |
|--------|---------|
| useCallback | 所有 Action 方法使用 useCallback 避免重复创建 |
| 图片懒加载 | 商品图片使用 `loading="lazy"` |
| 按需渲染 | 主题组件条件渲染，只渲染当前主题代码 |
| CSS 变量 | 主题切换纯 CSS，无 JS 计算开销 |
| 本地存储 | 配置持久化，减少 API 请求 |
| HashRouter | 无 SSR 开销，纯客户端渲染 |

## 13. 扩展性设计

| 扩展点 | 说明 |
|--------|------|
| 新增主题 | 在 `index.css` 添加 `[data-theme="xxx"]` 变量，在组件中添加条件分支 |
| 新增商品 | 修改 `StoreContext.tsx` 中 `initialProducts` 数组 |
| 新增页面 | 在 `App.tsx` 路由表中添加 Route |
| 替换支付 | 修改 `Checkout.tsx` 中 `handleSubmit` 方法 |
| 接入后端 | 将 `localStorage` 读写替换为 API 调用 |
| 新增后台模块 | 在 `Admin.tsx` 的 `sidebarItems` 和模块组件中添加 |
