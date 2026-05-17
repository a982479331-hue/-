import Hero from '@/sections/Hero';
import Features from '@/sections/Features';
import Ticker from '@/sections/Ticker';
import Footer from '@/sections/Footer';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { useStore } from '@/contexts/StoreContext';
import ProductGrid from '@/sections/ProductGrid';

function ProductShowcase() {
  const { siteConfig, getThemeProducts } = useStore();
  const allProducts = getThemeProducts(siteConfig.theme || 'default');
  const featured = allProducts.filter(p => p.category === '影音数码');

  return (
    <section className="py-[12vw] px-6 lg:px-12" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-[28px] md:text-[36px] font-semibold mb-2" style={{ color: 'var(--color-text)', fontFamily: 'var(--font-heading)' }}>
              {siteConfig.category1Title || '精选商品'}
            </h2>
            <p className="text-[14px]" style={{ color: 'var(--color-text-muted)' }}>
              {siteConfig.category1Subtitle || '为您精心挑选的设计好物'}
            </p>
          </div>
          <Link to="/products" className="hidden md:flex items-center gap-1 text-[13px] transition-colors" style={{ color: 'var(--color-text)' }}>
            查看全部 <ArrowRight size={14} />
          </Link>
        </div>
        <ProductGrid products={featured} />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Hero />
      <ProductShowcase />
      <Features />
      <Ticker />
      <Footer />
    </main>
  );
}
