# NEXT.STORE 二次开发文档

## 1. 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev

# 3. 浏览器打开 http://localhost:3000
```

## 2. 目录结构说明

```
src/
├── contexts/
│   └── StoreContext.tsx      # [核心] 全局状态管理、商品数据、所有业务逻辑
├── pages/
│   ├── Home.tsx              # 首页 (组合区块)
│   ├── Products.tsx          # 商品列表页 (筛选/排序/搜索)
│   ├── ProductDetail.tsx     # 商品详情页
│   ├── Cart.tsx              # 购物车页
│   ├── Checkout.tsx          # 结算支付页
│   ├── Login.tsx             # 登录页
│   ├── Register.tsx          # 注册页
│   └── Admin.tsx             # [核心] 后台管理系统 (1653行)
├── sections/                 # 首页可复用区块
│   ├── Navbar.tsx            # 导航栏 (4种主题变体)
│   ├── Hero.tsx              # 首屏大图 (3种布局)
│   ├── ProductGrid.tsx       # 商品网格 (4种布局)
│   ├── Features.tsx          # 第二商品区块
│   ├── Ticker.tsx            # 滚动标语
│   └── Footer.tsx            # 页脚 (服务保障)
├── components/ui/            # shadcn/ui 组件 (自动生成，勿直接修改)
├── hooks/
│   └── use-mobile.ts         # 移动端检测 Hook
├── lib/
│   └── utils.ts              # cn() 工具函数
├── App.tsx                   # 路由配置
├── main.tsx                  # 入口文件
└── index.css                 # [核心] 全局样式 + 4套主题CSS变量
```

## 3. 核心文件修改指南

### 3.1 修改商品数据

**文件**: `src/contexts/StoreContext.tsx`

商品数据位于 `initialProducts` 数组，96个商品按模板分区：

```typescript
// ID 1-24    → 默认模板
// ID 1001-1024 → 杂志风模板
// ID 2001-2024 → 粗野主义模板
// ID 3001-3024 → 日式模板

const initialProducts: Product[] = [
  {
    id: 1,                          // 唯一ID
    name: '商品名称',                // 显示名称
    price: 720,                     // 售价 (人民币)
    originalPrice: 807,             // 原价 (可选)
    image: 'https://.../thumbnail.webp',  // 图片URL
    category: '影音数码',            // 分类 (影音数码 / 电脑周边)
    description: '商品描述...',       // 描述
    features: ['electronics', 'smart speakers'],  // 标签
    inStock: true,                  // 是否有库存
    rating: 4.99,                   // 评分 0-5
    sales: 233,                     // 销量
    source: 'collected' as const,   // 来源标记
    createdAt: '2026-05-15',        // 创建日期
  },
  // ... 更多商品
];
```

**添加新商品**:
```typescript
// 在对应模板的商品数组末尾添加
{ id: 25, name: '新商品', price: 999, image: 'https://...', category: '影音数码', description: '...', features: ['tag'], inStock: true, rating: 4.5, sales: 100, source: 'collected' as const, createdAt: '2026-05-15' }
```

> 注意：单引号需要转义为 `\'`

### 3.2 修改主题样式

**文件**: `src/index.css`

4套主题通过 CSS 变量定义：

```css
body[data-theme="default"] {
  --color-purple: #713ce7;        /* 主色调 */
  --color-red: #e5463a;           /* 强调色 */
  --color-bg: #ffffff;            /* 背景色 */
  --color-text: #000000;          /* 文字色 */
  --font-heading: 'Inter', sans-serif;  /* 标题字体 */
  --border-width: 0px;            /* 边框粗细 */
  --border-radius: 4px;           /* 圆角大小 */
  --shadow-style: 0 1px 3px rgba(0,0,0,0.08);  /* 阴影样式 */
}
```

**新增第5个主题**:

1. 在 `src/index.css` 中添加：
```css
body[data-theme="neon"] {
  --color-purple: #FF00FF;
  --color-red: #00FFFF;
  --color-bg: #0A0A0A;
  --color-text: #FFFFFF;
  --font-heading: 'Arial Black', sans-serif;
  --border-width: 2px;
  --border-radius: 0px;
  --shadow-style: 0 0 10px #FF00FF;
}
```

2. 在 `src/contexts/StoreContext.tsx` 的 `SiteConfig` 接口中：
```typescript
theme: 'default' | 'editorial' | 'brutalism' | 'japanese' | 'neon';
```

3. 在各主题条件渲染的组件中添加 `neon` 分支 (详见 3.3)

### 3.3 修改主题组件布局

#### Hero 组件 (`src/sections/Hero.tsx`)

当前有3种布局：`HeroDefault`、`HeroEditorial`、`HeroJapanese`。

**添加新主题 Hero**:
```tsx
/* ===== 霓虹主题 Hero ===== */
function HeroNeon() {
  const { siteConfig } = useStore();
  return (
    <section style={{ backgroundColor: '#0A0A0A' }}>
      {/* 你的自定义布局 */}
      <h1 style={{ color: '#FF00FF', textShadow: '0 0 20px #FF00FF' }}>
        Simplify Commerce
      </h1>
    </section>
  );
}

// 在默认组件中添加分支
export default function Hero() {
  const { siteConfig } = useStore();
  const theme = siteConfig.theme || 'default';
  if (theme === 'editorial') return <HeroEditorial />;
  if (theme === 'japanese') return <HeroJapanese />;
  if (theme === 'neon') return <HeroNeon />;  // 新增
  return <HeroDefault />;
}
```

#### 商品网格组件 (`src/sections/ProductGrid.tsx`)

当前有4种布局：`GridDefault`、`GridEditorial`、`GridBrutalism`、`GridJapanese`。

**添加新主题网格**:
```tsx
function GridNeon({ products }: { products: Product[] }) {
  const { addToCart } = useStore();
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {products.map(product => (
        <div key={product.id} style={{ border: '2px solid #FF00FF', boxShadow: '0 0 10px #FF00FF' }}>
          {/* 你的自定义卡片布局 */}
        </div>
      ))}
    </div>
  );
}

// 在默认组件中添加分支
export default function ProductGrid({ products }: { products: Product[] }) {
  const { siteConfig } = useStore();
  const theme = siteConfig.theme || 'default';
  if (theme === 'editorial') return <GridEditorial products={products} />;
  if (theme === 'brutalism') return <GridBrutalism products={products} />;
  if (theme === 'japanese') return <GridJapanese products={products} />;
  if (theme === 'neon') return <GridNeon products={products} />;  // 新增
  return <GridDefault products={products} />;
}
```

#### 导航栏组件 (`src/sections/Navbar.tsx`)

粗野主义主题有独立布局，其他主题共用默认布局。

**添加新主题导航栏**:
```tsx
// 在 Navbar 组件中，在 brutalism 判断后添加
if (theme === 'neon') {
  return (
    <nav style={{ backgroundColor: '#0A0A0A', borderBottom: '2px solid #FF00FF' }}>
      {/* 你的自定义导航栏 */}
    </nav>
  );
}
```

#### Footer 组件 (`src/sections/Footer.tsx`)

粗野主义主题有独立布局，其他主题共用默认布局。

**添加新主题 Footer**:
```tsx
// 在 Footer 组件中，在 brutalism 判断后添加
if (theme === 'neon') {
  return (
    <footer style={{ backgroundColor: '#0A0A0A' }}>
      {/* 你的自定义 Footer */}
    </footer>
  );
}
```

### 3.4 修改后台管理

**文件**: `src/pages/Admin.tsx`

后台采用侧边栏 + 内容区域布局，结构清晰：

```tsx
// 侧边栏菜单项
const sidebarItems = [
  { id: 'dashboard', label: '数据概览', icon: LayoutDashboard },
  { id: 'products', label: '商品管理', icon: Package },
  // ... 添加新菜单项
];

// 内容区域渲染
function renderContent() {
  switch (activeTab) {
    case 'dashboard': return <Dashboard />;
    case 'products': return <ProductsTab />;
    // ... 添加新 Tab
  }
}
```

**添加新后台模块**:
```tsx
// 1. 添加侧边栏菜单项
const sidebarItems = [
  // ... 现有项
  { id: 'analytics', label: '数据分析', icon: BarChart },
];

// 2. 创建模块组件
function AnalyticsTab() {
  const { orders, products } = useStore();
  return (
    <div>
      <h2 className="text-[18px] font-semibold mb-4">数据分析</h2>
      {/* 你的分析内容 */}
    </div>
  );
}

// 3. 在 renderContent 中添加分支
function renderContent() {
  switch (activeTab) {
    // ... 现有 case
    case 'analytics': return <AnalyticsTab />;
  }
}
```

### 3.5 接入真实支付

**文件**: `src/pages/Checkout.tsx`

当前使用模拟支付（2秒延迟）。接入真实支付：

```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);

  // ========== 替换为真实支付 ==========
  // 示例：微信支付
  const paymentResult = await callWechatPay({
    orderId: newOrderId,
    amount: cartTotal,
    description: '商品购买',
  });
  
  if (paymentResult.success) {
    const newOrderId = createOrder({
      items: cart,
      total: cartTotal,
      customer: formData.name,
      email: formData.email,
      address: `${formData.city} ${formData.address}`,
      paymentMethod: formData.paymentMethod === 'wechat' ? '微信支付' : '...',
    });
    clearCart();
    setOrderId(newOrderId);
    setShowSuccess(true);
  } else {
    // 处理支付失败
    alert('支付失败：' + paymentResult.error);
  }
  
  setIsSubmitting(false);
};
```

### 3.6 接入后端 API

当前所有数据存储在内存和 localStorage 中。接入后端时：

**文件**: `src/contexts/StoreContext.tsx`

**Step 1: 添加 API 调用层**
```typescript
// src/lib/api.ts
const API_BASE = 'https://your-api.com';

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch(`${API_BASE}/products`);
  return res.json();
}

export async function createProduct(data: Partial<Product>): Promise<Product> {
  const res = await fetch(`${API_BASE}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

// ... 更多 API
```

**Step 2: 替换本地数据源**
```tsx
// StoreContext.tsx
export function StoreProvider({ children }: { children: ReactNode }) {
  // 替换硬编码数据
  const [products, setProducts] = useState<Product[]>([]);
  
  // 页面加载时获取
  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);
  
  // 替换 addProduct
  const addProduct = useCallback(async (product: Omit<Product, 'id' | 'createdAt'>) => {
    const newProduct = await createProduct(product);
    setProducts(prev => [newProduct, ...prev]);
  }, []);
  
  // ... 其他方法同理
}
```

### 3.7 修改路由

**文件**: `src/App.tsx`

```tsx
// 添加新页面
import MyNewPage from '@/pages/MyNewPage';

<Route path="/" element={<AppLayout><Home /></AppLayout>} />
<Route path="/new-page" element={<AppLayout><MyNewPage /></AppLayout>} />
```

### 3.8 修改网站配置项

**文件**: `src/contexts/StoreContext.tsx`

```typescript
export interface SiteConfig {
  // 添加新配置项
  newField: string;
  // ...
}

const defaultSiteConfig: SiteConfig = {
  // 添加默认值
  newField: '默认值',
  // ...
};
```

然后在 `Admin.tsx` 的系统设置模块中添加对应的编辑表单。

## 4. 常见二开场景

### 场景 1: 修改商品数量显示

当前每个模板显示12个商品（Home.tsx 中 `ProductShowcase` 的筛选逻辑）：

```tsx
// src/pages/Home.tsx
// 当前显示 影音数码 分类的商品
const featured = allProducts.filter(p => p.category === '影音数码');

// 修改显示数量：取前 N 个
const featured = allProducts.filter(p => p.category === '影音数码').slice(0, 8);
```

### 场景 2: 修改分类名称

分类只有两个：`影音数码` 和 `电脑周边`。

```tsx
// 添加新分类
// 1. 修改商品数据中的 category 字段
// 2. 修改 Home.tsx 中的筛选逻辑
const featured = allProducts.filter(p => p.category === '新分类');
```

### 场景 3: 添加商品到购物车动画

```tsx
// 在 ProductGrid.tsx 的 addToCart 调用处添加动画
<button onClick={() => {
  addToCart(product);
  // 触发自定义动画
  toast.success('已加入购物车');  // 需要安装 sonner
}}>
  加入购物车
</button>
```

### 场景 4: 修改后台主题色

**文件**: `src/pages/Admin.tsx`

后台强制白底黑字，搜索 `style={{ backgroundColor: '#f4f4f5', color: '#000' }}` 找到最外层容器，修改颜色值。

### 场景 5: 添加多语言支持

**Step 1**: 创建语言文件
```typescript
// src/locales/zh.ts
export default {
  home: {
    title: '精选商品',
    subtitle: '为您精心挑选的设计好物',
  },
  // ...
};

// src/locales/en.ts
export default {
  home: {
    title: 'Featured Products',
    subtitle: 'Carefully selected for you',
  },
  // ...
};
```

**Step 2**: 在组件中使用
```tsx
const { siteConfig } = useStore();
const t = siteConfig.language === 'en' ? en : zh;

<h2>{t.home.title}</h2>
```

## 5. 组件开发规范

### 5.1 新建页面组件模板

```tsx
// src/pages/MyNewPage.tsx
import { useStore } from '@/contexts/StoreContext';

export default function MyNewPage() {
  const { products, siteConfig } = useStore();
  
  return (
    <main className="min-h-screen pt-[60px]" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-12 py-12">
        <h1 style={{ color: 'var(--color-text)' }}>页面标题</h1>
        {/* 内容 */}
      </div>
    </main>
  );
}
```

> 必须添加 `pt-[60px]` 为导航栏留出空间

### 5.2 使用主题变量

所有颜色/字体应通过 CSS 变量引用：

```tsx
// 正确 ✅
<div style={{ color: 'var(--color-text)', backgroundColor: 'var(--color-bg)' }}>

// 错误 ❌
<div style={{ color: '#000000', backgroundColor: '#ffffff' }}>
```

### 5.3 使用 shadcn/ui 组件

```tsx
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';

<Button variant="default">点击</Button>
<Dialog>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>标题</DialogTitle>
    </DialogHeader>
  </DialogContent>
</Dialog>
```

### 5.4 使用 Lucide 图标

```tsx
import { ShoppingCart, Star, ArrowRight } from 'lucide-react';

<ShoppingCart size={18} strokeWidth={1.5} />
<Star className="text-yellow-500 fill-yellow-500" />
```

## 6. 调试技巧

### 6.1 查看 localStorage 数据

Chrome DevTools → Application → Local Storage → http://localhost:3000

### 6.2 快速清空数据

```js
// 控制台执行
localStorage.removeItem('siteConfig');
localStorage.removeItem('registeredUsers');
location.reload();
```

### 6.3 查看当前主题变量

```js
// 控制台执行
getComputedStyle(document.body).getPropertyValue('--color-bg');
getComputedStyle(document.body).getPropertyValue('--color-text');
```

### 6.4 模拟管理员登录

```js
// 控制台执行 (会刷新页面)
localStorage.setItem('siteConfig', JSON.stringify({ theme: 'default' }));
location.reload();
```

然后在登录页使用 `admin@next.store` / `admin123` 登录。

## 7. 注意事项

| 注意项 | 说明 |
|--------|------|
| 单引号转义 | TypeScript 字符串中 `' → \'`，`" → \"` |
| HashRouter | 路由使用 `/#/path` 格式，`<Link to="/">` 自动处理 |
| 图片跨域 | 商品图片来自 `cdn.dummyjson.com`，确保网络可达 |
| localStorage 大小限制 | 约 5MB，大量图片应使用 URL 而非 base64 |
| Admin 强制样式 | 后台 `backgroundColor: '#f4f4f5'` 和 `color: '#000'` 覆盖主题 |
| 移动端适配 | 使用 `md:` 断点（768px），Navbar 自动切换汉堡菜单 |
| 性能 | `useCallback` 已包裹所有 Action，避免不必要的重渲染 |
| 类型安全 | 修改接口后需同步更新 `StoreState` 和 Provider value |

## 8. 推荐开发工具

| 工具 | 用途 |
|------|------|
| VSCode + ESLint | 代码检查和格式化 |
| React DevTools | 组件树和状态查看 |
| Redux DevTools | Context 状态追踪 (需安装扩展) |
| Tailwind CSS IntelliSense | 类名自动补全 |

## 9. 版本升级建议

| 升级项 | 优先级 | 工作量 |
|--------|--------|--------|
| 接入真实后端 API | 高 | 中等 |
| 接入真实支付 (微信/支付宝) | 高 | 中等 |
| 添加 TypeScript 严格模式 | 中 | 低 |
| 使用 React.lazy 代码分割 | 中 | 低 |
| 添加单元测试 (Vitest) | 中 | 高 |
| 添加 SEO (react-helmet) | 低 | 低 |
| PWA 支持 | 低 | 中等 |
| SSR / SSG (Next.js 迁移) | 低 | 高 |
