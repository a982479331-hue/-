import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Star, ShoppingCart, Filter, SlidersHorizontal } from 'lucide-react';
import { useStore } from '@/contexts/StoreContext';
import Footer from '@/sections/Footer';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

const categories = ['全部', '艺术品', '服饰', '家居', '鞋履', '配饰'];
const sortOptions = [
  { label: '默认排序', value: 'default' },
  { label: '价格从低到高', value: 'price-asc' },
  { label: '价格从高到低', value: 'price-desc' },
  { label: '销量优先', value: 'sales' },
  { label: '评分优先', value: 'rating' },
];

export default function Products() {
  const { products, addToCart } = useStore();
  const [searchParams] = useSearchParams();
  const urlCategory = searchParams.get('category');

  const [activeCategory, setActiveCategory] = useState(urlCategory || '全部');
  const [sortBy, setSortBy] = useState('default');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000]);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeCategory !== '全部') {
      result = result.filter(p => p.category === activeCategory);
    }

    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'sales':
        result.sort((a, b) => b.sales - a.sales);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [products, activeCategory, sortBy, priceRange]);

  return (
    <main className="min-h-screen pt-[60px]">
      <div className="px-6 lg:px-12 py-10 max-w-7xl mx-auto">
        <div className="mb-10">
          <h1 className="text-[28px] md:text-[36px] font-semibold text-black mb-2">
            全部商品
          </h1>
          <p className="text-[14px] text-[#52525b]">
            共 {filteredProducts.length} 件商品
          </p>
        </div>

        <div className="flex items-center justify-between mb-8">
          <div className="hidden md:flex items-center gap-2 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-[12px] rounded-full border transition-all ${
                  activeCategory === cat
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-[#52525b] border-gray-200 hover:border-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Sheet open={showFilters} onOpenChange={setShowFilters}>
              <SheetTrigger asChild>
                <button className="md:hidden flex items-center gap-2 px-4 py-2 text-[12px] border border-gray-200 rounded-full">
                  <Filter size={14} />
                  筛选
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px]">
                <SheetHeader>
                  <SheetTitle>筛选条件</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-6">
                  <div>
                    <h4 className="text-[13px] font-semibold mb-3">分类</h4>
                    <div className="flex flex-wrap gap-2">
                      {categories.map(cat => (
                        <button
                          key={cat}
                          onClick={() => setActiveCategory(cat)}
                          className={`px-3 py-1.5 text-[12px] rounded-full border transition-all ${
                            activeCategory === cat
                              ? 'bg-black text-white border-black'
                              : 'bg-white text-[#52525b] border-gray-200'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-[13px] font-semibold mb-3">价格区间</h4>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={priceRange[0]}
                        onChange={e => setPriceRange([Number(e.target.value), priceRange[1]])}
                        className="w-full px-3 py-2 text-[12px] border border-gray-200 rounded-md"
                        placeholder="最低"
                      />
                      <span className="text-[#52525b]">-</span>
                      <input
                        type="number"
                        value={priceRange[1]}
                        onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
                        className="w-full px-3 py-2 text-[12px] border border-gray-200 rounded-md"
                        placeholder="最高"
                      />
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            <div className="relative">
              <SlidersHorizontal size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#52525b]" />
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="pl-9 pr-4 py-2 text-[12px] border border-gray-200 rounded-full bg-white appearance-none cursor-pointer"
              >
                {sortOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[15px] text-[#52525b]">暂无符合条件的商品</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
            {filteredProducts.map(product => (
              <div key={product.id} className="group">
                <Link to={`/products/${product.id}`} className="block">
                  <div className="relative aspect-[3/4] mb-3 overflow-hidden rounded-[4px] bg-[#f4f4f5]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {product.originalPrice && (
                      <span className="absolute top-2 left-2 px-2 py-1 text-[10px] font-medium bg-[var(--color-red)] text-white rounded-full">
                        优惠
                      </span>
                    )}
                  </div>
                </Link>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <Link to={`/products/${product.id}`}>
                      <h3 className="text-[13px] font-medium text-black truncate group-hover:text-[var(--color-purple)] transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="flex items-center gap-1 mt-1">
                      <Star size={11} className="text-yellow-500 fill-yellow-500" />
                      <span className="text-[11px] text-[#52525b]">{product.rating}</span>
                      <span className="text-[11px] text-[#52525b]">({product.sales})</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-[13px] font-semibold text-black">
                      &yen;{product.price.toLocaleString()}
                    </p>
                    {product.originalPrice && (
                      <p className="text-[11px] text-[#52525b] line-through">
                        &yen;{product.originalPrice.toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => addToCart(product)}
                  className="w-full mt-3 py-2 text-[12px] border border-black/10 rounded-[4px] hover:bg-black hover:text-white transition-all flex items-center justify-center gap-1"
                >
                  <ShoppingCart size={12} />
                  加入购物车
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </main>
  );
}
