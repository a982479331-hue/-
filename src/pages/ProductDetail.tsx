import { useParams, useNavigate } from 'react-router';
import { Star, ShoppingCart, ArrowLeft, Check, Minus, Plus } from 'lucide-react';
import { useStore } from '@/contexts/StoreContext';
import { useState } from 'react';
import Footer from '@/sections/Footer';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addToCart } = useStore();
  const [quantity, setQuantity] = useState(1);

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <main className="min-h-screen pt-[60px] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-[20px] font-medium text-black mb-2">商品不存在</h1>
          <p className="text-[14px] text-[#52525b] mb-4">该商品可能已被下架或删除</p>
          <button onClick={() => navigate('/products')} className="btn-primary">
            返回商品列表
          </button>
        </div>
      </main>
    );
  }

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <main className="min-h-screen pt-[60px]">
      <div className="px-6 lg:px-12 py-8 max-w-6xl mx-auto">
        <button
          onClick={() => navigate('/products')}
          className="flex items-center gap-1 text-[13px] text-[#52525b] hover:text-black transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          返回商品列表
        </button>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 mb-20">
          <div className="aspect-[3/4] bg-[#f4f4f5] rounded-[4px] overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 text-[11px] bg-[#f4f4f5] text-[#52525b] rounded-full">
                {product.category}
              </span>
              {product.source === 'collected' && (
                <span className="px-3 py-1 text-[11px] bg-[var(--color-purple)]/10 text-[var(--color-purple)] rounded-full">
                  采集商品
                </span>
              )}
            </div>

            <h1 className="text-[24px] md:text-[32px] font-semibold text-black mb-3">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-1">
                <Star size={14} className="text-yellow-500 fill-yellow-500" />
                <span className="text-[13px] font-medium">{product.rating}</span>
              </div>
              <span className="text-[13px] text-[#52525b]">
                已售 {product.sales} 件
              </span>
            </div>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-[28px] font-semibold text-black">
                &yen;{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-[16px] text-[#52525b] line-through">
                  &yen;{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            <p className="text-[14px] text-[#52525b] leading-relaxed mb-6">
              {product.description}
            </p>

            <div className="mb-8">
              <h3 className="text-[13px] font-semibold text-black mb-3">商品特点</h3>
              <ul className="space-y-2">
                {product.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-[13px] text-[#52525b]">
                    <Check size={14} className="text-[var(--color-purple)]" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <span className="text-[13px] font-medium text-black">数量</span>
              <div className="flex items-center border border-gray-200 rounded-[4px]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-gray-50 transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="px-4 py-2 text-[13px] font-medium min-w-[48px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 hover:bg-gray-50 transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
              <span className={`text-[12px] ${product.inStock ? 'text-green-600' : 'text-red-500'}`}>
                {product.inStock ? '有库存' : '暂时缺货'}
              </span>
            </div>

            <div className="flex gap-3 mt-auto">
              <button
                onClick={() => {
                  for (let i = 0; i < quantity; i++) addToCart(product);
                }}
                className="flex-1 btn-primary flex items-center justify-center gap-2"
              >
                <ShoppingCart size={15} />
                加入购物车
              </button>
              <button
                onClick={() => {
                  for (let i = 0; i < quantity; i++) addToCart(product);
                  navigate('/cart');
                }}
                className="flex-1 btn-ghost-purple"
              >
                立即购买
              </button>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-[20px] font-semibold text-black mb-6">相关推荐</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {relatedProducts.map(p => (
                <div
                  key={p.id}
                  className="cursor-pointer group"
                  onClick={() => {
                    navigate(`/products/${p.id}`);
                    window.scrollTo(0, 0);
                  }}
                >
                  <div className="aspect-[3/4] mb-2 overflow-hidden rounded-[4px] bg-[#f4f4f5]">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="text-[12px] font-medium text-black truncate group-hover:text-[var(--color-purple)] transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-[12px] text-[#52525b]">&yen;{p.price.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </main>
  );
}
