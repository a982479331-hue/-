import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { useStore } from '@/contexts/StoreContext';

/* ===== 默认主题 Hero: 居中对称 + 视差悬浮图 ===== */
function HeroDefault() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const { siteConfig } = useStore();

  const heroImages = siteConfig.heroBackgroundImages?.length
    ? siteConfig.heroBackgroundImages.map((src, i) => ({
        src,
        x: ['10%', '75%', '5%', '80%', '45%', '55%'][i % 6],
        y: ['15%', '10%', '60%', '55%', '8%', '65%'][i % 6],
        size: [160, 130, 140, 120, 110, 150][i % 6],
        delay: [0, 0.1, 0.2, 0.15, 0.25, 0.05][i % 6],
      }))
    : [
        { src: '/images/1.jpg', x: '10%', y: '15%', size: 160, delay: 0 },
        { src: '/images/2.jpg', x: '75%', y: '10%', size: 130, delay: 0.1 },
        { src: '/images/3.jpg', x: '5%', y: '60%', size: 140, delay: 0.2 },
        { src: '/images/4.jpg', x: '80%', y: '55%', size: 120, delay: 0.15 },
        { src: '/images/5.jpg', x: '45%', y: '8%', size: 110, delay: 0.25 },
        { src: '/images/6.jpg', x: '55%', y: '65%', size: 150, delay: 0.05 },
      ];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePos({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      });
    };
    const container = containerRef.current;
    if (container) container.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => { if (container) container.removeEventListener('mousemove', handleMouseMove); };
  }, []);

  return (
    <section ref={containerRef} className="relative w-full min-h-[100dvh] overflow-hidden flex items-center justify-center" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="absolute inset-0 pointer-events-none">
        {heroImages.map((img, i) => {
          const offsetX = (mousePos.x - 0.5) * (i % 2 === 0 ? -20 : 20);
          const offsetY = (mousePos.y - 0.5) * (i % 2 === 0 ? 20 : -20);
          const distFromCenter = Math.sqrt(Math.pow(parseFloat(img.x) / 100 - mousePos.x, 2) + Math.pow(parseFloat(img.y) / 100 - mousePos.y, 2));
          const blur = Math.min(distFromCenter * 8, 3);
          return (
            <div key={i} className="absolute transition-transform duration-700 ease-out" style={{ left: img.x, top: img.y, width: img.size, height: img.size * 1.33, transform: `translate(-50%, -50%) translate(${offsetX}px, ${offsetY}px)`, filter: `blur(${blur}px)`, transitionDelay: `${img.delay}s`, zIndex: 1 }}>
              <img src={img.src} alt="" className="w-full h-full object-cover" style={{ borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow-style)', border: 'var(--card-border)' }} loading="eager" />
            </div>
          );
        })}
      </div>
      <div className="relative z-10 text-center px-6 max-w-2xl">
        <h1 className="text-[42px] md:text-[64px] font-semibold leading-[1.1] mb-5" style={{ color: 'var(--color-text)', fontFamily: 'var(--font-heading)', wordBreak: 'keep-all' }}>Simplify Commerce</h1>
        <p className="text-[15px] md:text-[16px] leading-relaxed mb-8" style={{ color: 'var(--color-text-muted)' }}>{siteConfig.heroSubtitle || '没有集成费用的现代电商基础设施。'}</p>
        <div className="flex items-center justify-center gap-4">
          <Link to="/products" className="btn-primary inline-flex items-center gap-2">{siteConfig.heroButtonText || '立即体验'}<ArrowRight size={14} /></Link>
          <Link to="/products" className="btn-ghost-purple">浏览商品</Link>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-[var(--color-bg)] to-transparent z-[5] pointer-events-none" />
    </section>
  );
}

/* ===== 杂志风 Hero: 左6右4不对称布局 ===== */
function HeroEditorial() {
  const { siteConfig } = useStore();
  const heroImages = siteConfig.heroBackgroundImages?.length ? siteConfig.heroBackgroundImages : ['/images/1.jpg', '/images/2.jpg', '/images/3.jpg'];
  const mainImage = heroImages[0] || '/images/1.jpg';

  return (
    <section className="relative w-full min-h-[100dvh] overflow-hidden flex items-center" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* 左侧大图 60% */}
        <div className="md:col-span-7 relative">
          <div className="aspect-[4/5] overflow-hidden" style={{ border: '1px solid #E5E5E5' }}>
            <img src={mainImage} alt="" className="w-full h-full object-cover" />
          </div>
          {/* 错位小图装饰 */}
          {heroImages[1] && (
            <div className="absolute -bottom-8 -right-4 w-40 h-52 overflow-hidden shadow-lg" style={{ border: '1px solid #E5E5E5' }}>
              <img src={heroImages[1]} alt="" className="w-full h-full object-cover" />
            </div>
          )}
        </div>
        {/* 右侧文字 40% */}
        <div className="md:col-span-5 md:pl-8 pt-12 md:pt-0">
          <span className="text-[11px] uppercase tracking-[0.3em] mb-4 block" style={{ color: 'var(--color-text-muted)' }}>Editorial Collection</span>
          <h1 className="text-[48px] md:text-[68px] font-semibold leading-[1.05] mb-6" style={{ color: 'var(--color-text)', fontFamily: "Georgia, 'Times New Roman', serif", wordBreak: 'keep-all' }}>Simplify<br />Commerce</h1>
          <p className="text-[14px] leading-[1.8] mb-8 max-w-sm" style={{ color: 'var(--color-text-muted)' }}>{siteConfig.heroSubtitle || '没有集成费用的现代电商基础设施。从商品管理到支付结算，一站式解决您的电商需求。'}</p>
          <Link to="/products" className="btn-primary inline-flex items-center gap-2 text-[13px]">{siteConfig.heroButtonText || '立即体验'}<ArrowRight size={14} /></Link>
          {/* 竖排装饰线 */}
          <div className="hidden md:block absolute right-12 top-1/2 w-[1px] h-32 -translate-y-1/2" style={{ backgroundColor: '#D4AF37' }} />
        </div>
      </div>
    </section>
  );
}

/* ===== 日式极简 Hero: 大面积留白 + 竖排文字 ===== */
function HeroJapanese() {
  const { siteConfig } = useStore();
  const heroImages = siteConfig.heroBackgroundImages?.length ? siteConfig.heroBackgroundImages : ['/images/1.jpg', '/images/2.jpg'];

  return (
    <section className="relative w-full min-h-[100dvh] overflow-hidden flex items-center" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="w-full max-w-6xl mx-auto px-6 lg:px-12 py-20 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        {/* 左侧竖排日文装饰 + 文字 */}
        <div className="md:col-span-5 relative">
          {/* 竖排日文装饰 */}
          <div className="hidden md:block absolute -left-8 top-0 writing-mode-vertical text-[12px] tracking-[0.5em] opacity-30" style={{ color: 'var(--color-text)', writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
            シンプルコマース
          </div>
          <span className="text-[11px] tracking-[0.2em] mb-6 block opacity-60" style={{ color: 'var(--color-text-muted)' }}>&#x4E00;&#x7AD9;&#x5F0F;&#x7535;&#x5546;&#x89E3;&#x51B3;&#x65B9;&#x6848;</span>
          <h1 className="text-[36px] md:text-[52px] font-semibold leading-[1.2] mb-8" style={{ color: 'var(--color-text)', wordBreak: 'keep-all' }}>Simplify<br />Commerce</h1>
          <p className="text-[14px] leading-[2] mb-10 max-w-sm" style={{ color: 'var(--color-text-muted)' }}>{siteConfig.heroSubtitle || '没有集成费用的现代电商基础设施。从商品管理到支付结算，一站式解决您的电商需求。'}</p>
          <Link to="/products" className="btn-primary inline-flex items-center gap-2 px-8 py-3">{siteConfig.heroButtonText || '立即体验'}<ArrowRight size={14} /></Link>
        </div>
        {/* 右侧大图 */}
        <div className="md:col-span-7 flex justify-center md:justify-end">
          <div className="relative">
            <div className="w-72 h-96 md:w-80 md:h-[480px] overflow-hidden" style={{ borderRadius: '24px', boxShadow: '0 4px 20px rgba(61,43,31,0.08)' }}>
              <img src={heroImages[0]} alt="" className="w-full h-full object-cover" />
            </div>
            {/* 小圆装饰 */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full opacity-20" style={{ backgroundColor: '#C4704B' }} />
            <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full opacity-10" style={{ backgroundColor: '#8B9D83' }} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===== 主入口: 根据主题渲染不同 Hero ===== */
export default function Hero() {
  const { siteConfig } = useStore();
  const theme = siteConfig.theme || 'default';

  if (theme === 'editorial') return <HeroEditorial />;
  if (theme === 'japanese') return <HeroJapanese />;
  return <HeroDefault />;
}
