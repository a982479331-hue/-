import { Link } from 'react-router';
import { Star, ShoppingCart } from 'lucide-react';
import { useStore } from '@/contexts/StoreContext';
import type { Product } from '@/contexts/StoreContext';

/* ===== 默认主题: 4列网格 ===== */
function GridDefault({ products }: { products: Product[] }) {
  const { addToCart } = useStore();
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
      {products.map(product => (
        <div key={product.id} className="group">
          <Link to={`/products/${product.id}`} className="block">
            <div className="relative aspect-[3/4] mb-3 overflow-hidden" style={{ backgroundColor: 'var(--color-card-bg)', borderRadius: 'var(--border-radius)', border: 'var(--card-border)', boxShadow: 'var(--card-shadow)' }}>
              <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              {product.originalPrice && (
                <span className="absolute top-2 left-2 px-2 py-1 text-[10px] font-medium bg-[var(--color-red)] text-white rounded-full">优惠</span>
              )}
            </div>
          </Link>
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <Link to={`/products/${product.id}`}>
                <h3 className="text-[13px] font-medium truncate transition-colors" style={{ color: 'var(--color-text)' }}>{product.name}</h3>
              </Link>
              <div className="flex items-center gap-1 mt-1">
                <Star size={11} className="text-yellow-500 fill-yellow-500" />
                <span className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>{product.rating} ({product.sales})</span>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-[13px] font-semibold" style={{ color: 'var(--color-text)' }}>&yen;{product.price.toLocaleString()}</p>
              {product.originalPrice && <p className="text-[11px] line-through" style={{ color: 'var(--color-text-muted)' }}>&yen;{product.originalPrice.toLocaleString()}</p>}
            </div>
          </div>
          <button onClick={() => addToCart(product)} className="w-full mt-3 py-2 text-[12px] border transition-all hover:opacity-80" style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--border-radius)', color: 'var(--color-text)' }}>加入购物车</button>
        </div>
      ))}
    </div>
  );
}

/* ===== 杂志风: Masonry 瀑布流错位 ===== */
function GridEditorial({ products }: { products: Product[] }) {
  const { addToCart } = useStore();
  return (
    <div className="columns-2 md:columns-4 gap-5 md:gap-6">
      {products.map((product, i) => (
        <div key={product.id} className="break-inside-avoid mb-6 group" style={{ marginTop: i % 4 === 1 ? '40px' : i % 4 === 3 ? '20px' : '0' }}>
          <Link to={`/products/${product.id}`} className="block">
            <div className="relative aspect-[3/4] mb-3 overflow-hidden" style={{ backgroundColor: 'var(--color-card-bg)', border: '1px solid #E5E5E5' }}>
              <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
            </div>
          </Link>
          <h3 className="text-[13px] font-medium truncate mb-1" style={{ color: 'var(--color-text)', fontFamily: "Georgia, 'Times New Roman', serif" }}>{product.name}</h3>
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium" style={{ color: 'var(--color-text)' }}>&yen;{product.price.toLocaleString()}</span>
            <button onClick={() => addToCart(product)} className="text-[11px] underline hover:no-underline" style={{ color: 'var(--color-text-muted)' }}>加入购物车</button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ===== 粗野主义: 大边框 + 硬阴影 ===== */
function GridBrutalism({ products }: { products: Product[] }) {
  const { addToCart } = useStore();
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {products.map((product, i) => {
        const accentColors = ['#FF006E', '#FFBE0B', '#00F5FF', '#8338EC'];
        const accent = accentColors[i % 4];
        return (
          <div key={product.id} className="group" style={{ backgroundColor: '#FFFFFF', border: '3px solid #000000', boxShadow: `4px 4px 0px ${accent}` }}>
            <Link to={`/products/${product.id}`} className="block">
              <div className="relative aspect-[3/4] overflow-hidden border-b-[3px] border-black">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
              </div>
            </Link>
            <div className="p-3">
              <h3 className="text-[12px] font-bold truncate mb-2 uppercase tracking-tight" style={{ color: '#000000' }}>{product.name}</h3>
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-black" style={{ color: '#000000' }}>&yen;{product.price.toLocaleString()}</span>
                <button onClick={() => addToCart(product)} className="px-3 py-1 text-[10px] font-bold uppercase" style={{ backgroundColor: accent, color: '#000000', border: '2px solid #000000' }}>
                  <ShoppingCart size={10} className="inline mr-1" /> cart
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ===== 日式极简: 大圆角 + 柔和阴影 ===== */
function GridJapanese({ products }: { products: Product[] }) {
  const { addToCart } = useStore();
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
      {products.map(product => (
        <div key={product.id} className="group">
          <Link to={`/products/${product.id}`} className="block">
            <div className="relative aspect-[4/5] mb-5 overflow-hidden" style={{ borderRadius: '16px', boxShadow: '0 2px 12px rgba(61,43,31,0.06)' }}>
              <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
            </div>
          </Link>
          <h3 className="text-[14px] font-medium mb-2 text-center" style={{ color: 'var(--color-text)' }}>{product.name}</h3>
          <div className="flex items-center justify-center gap-3">
            <span className="text-[14px] font-semibold" style={{ color: 'var(--color-text)' }}>&yen;{product.price.toLocaleString()}</span>
            <button onClick={() => addToCart(product)} className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[10px]" style={{ backgroundColor: '#C4704B' }}>
              <ShoppingCart size={12} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ===== 主入口 ===== */
export default function ProductGrid({ products }: { products: Product[] }) {
  const { siteConfig } = useStore();
  const theme = siteConfig.theme || 'default';

  if (theme === 'editorial') return <GridEditorial products={products} />;
  if (theme === 'brutalism') return <GridBrutalism products={products} />;
  if (theme === 'japanese') return <GridJapanese products={products} />;
  return <GridDefault products={products} />;
}
