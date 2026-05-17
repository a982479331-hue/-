import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from '@/contexts/StoreContext';
import ProductGrid from '@/sections/ProductGrid';

gsap.registerPlugin(ScrollTrigger);

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { siteConfig, getThemeProducts } = useStore();
  const allProducts = getThemeProducts(siteConfig.theme || 'default');
  const featured = allProducts.filter(p => p.category === '电脑周边');

  useEffect(() => {
    if (!sectionRef.current) return;
    const cards = sectionRef.current.querySelectorAll('.feature-product-card');
    const ctx = gsap.context(() => {
      cards.forEach((card, i) => {
        gsap.fromTo(card, { opacity: 0, y: 40 }, {
          opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none none' },
          delay: (i % 4) * 0.1,
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-[8vw] px-6 lg:px-12" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-[32px] md:text-[42px] font-semibold mb-4" style={{ color: 'var(--color-text)', fontFamily: 'var(--font-heading)' }}>
            {siteConfig.category2Title || '精选好物'}
          </h2>
          <p className="text-[15px]" style={{ color: 'var(--color-text-muted)' }}>
            {siteConfig.category2Subtitle || '独立精选，专属推荐'}
          </p>
        </div>
        <ProductGrid products={featured} />
      </div>
    </section>
  );
}
