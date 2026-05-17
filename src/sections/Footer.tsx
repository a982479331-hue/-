import { Link } from 'react-router';
import { MapPin, Phone, Mail } from 'lucide-react';
import { useStore } from '@/contexts/StoreContext';

export default function Footer() {
  const { siteConfig } = useStore();
  const theme = siteConfig.theme || 'default';
  const year = new Date().getFullYear();

  // 粗野主义 Footer
  if (theme === 'brutalism') {
    return (
      <footer className="border-t-[3px] border-black" style={{ backgroundColor: '#000000' }}>
        <div className="px-6 lg:px-12 py-12">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
              <div>
                <h4 className="text-[12px] font-black text-white uppercase tracking-wider mb-4">商品</h4>
                {['全部商品', '影音数码', '电脑周边'].map(l => <Link key={l} to="/products" className="block text-[12px] text-white/60 hover:text-[#FF006E] mb-2 uppercase">{l}</Link>)}
              </div>
              <div>
                <h4 className="text-[12px] font-black text-white uppercase tracking-wider mb-4">服务</h4>
                {['7天无理由退货', '闪电退款', '运费险'].map(l => <span key={l} className="block text-[12px] text-white/60 mb-2 uppercase">{l}</span>)}
              </div>
              <div>
                <h4 className="text-[12px] font-black text-white uppercase tracking-wider mb-4">联系</h4>
                {siteConfig.companyAddress && <span className="block text-[11px] text-white/60 mb-2"><MapPin size={10} className="inline" /> {siteConfig.companyAddress}</span>}
                {siteConfig.companyPhone && <span className="block text-[11px] text-white/60 mb-2"><Phone size={10} className="inline" /> {siteConfig.companyPhone}</span>}
              </div>
              <div>
                <h4 className="text-[12px] font-black text-white uppercase tracking-wider mb-4">关于</h4>
                <p className="text-[11px] text-white/60">{siteConfig.siteTitle || 'NEXT.STORE'}</p>
              </div>
            </div>
            <div className="border-t border-white/20 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
              <p className="text-[14px] md:text-[16px] font-bold text-white/60">&copy; {year} {siteConfig.companyName || 'Next Store Inc.'}</p>
              {siteConfig.icpNumber && <a href="https://beian.miit.gov.cn/#/Integrated/index" target="_blank" rel="noopener noreferrer" className="text-[13px] md:text-[14px] font-semibold text-white/50 hover:text-white/80 transition-colors">{siteConfig.icpNumber}</a>}
            </div>
          </div>
        </div>
      </footer>
    );
  }

  // 默认 / 杂志风 / 日式 Footer
  return (
    <footer style={{ backgroundColor: 'var(--color-footer)' }}>
      <div className="px-6 lg:px-12 pt-20 pb-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-[28px] md:text-[42px] font-medium mb-6" style={{ color: '#ffffff', fontFamily: theme === 'editorial' ? "Georgia, 'Times New Roman', serif" : undefined }}>
            {siteConfig.siteTitle || 'NEXT.STORE'}
          </h2>
          {(siteConfig.companyAddress || siteConfig.companyPhone) && (
            <div className="flex flex-wrap gap-4 mb-12 text-[12px] text-white/50">
              {siteConfig.companyAddress && <span className="flex items-center gap-1"><MapPin size={12} />{siteConfig.companyAddress}</span>}
              {siteConfig.companyPhone && <span className="flex items-center gap-1"><Phone size={12} />{siteConfig.companyPhone}</span>}
              {siteConfig.companyEmail && <span className="flex items-center gap-1"><Mail size={12} />{siteConfig.companyEmail}</span>}
            </div>
          )}
          <div className="mb-16">
            <h4 className="text-[12px] font-semibold text-white/40 uppercase tracking-wider mb-5">服务保障</h4>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {[
                { title: '7天无理由退货', desc: '支持7天无理由退货(拆封后不支持)' },
                { title: '闪电退款', desc: '闪电退款为会员提供的快速退款服务' },
                { title: '货到付款', desc: '支持送货上门后再收款' },
                { title: '运费险', desc: '卖家为您购买的商品投保退货运费险' },
                { title: '公益宝贝', desc: '购买该商品，每笔成交都会有保障' },
              ].map(s => (
                <div key={s.title}>
                  <h4 className="text-[14px] font-medium text-white mb-1">{s.title}</h4>
                  <p className="text-[11px] text-white/50 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[14px] md:text-[16px] font-bold text-white/60">&copy; {year} <span className="font-extrabold">{siteConfig.companyName || 'Next Store Inc.'}</span> 保留所有权利。{siteConfig.icpNumber && <a href="https://beian.miit.gov.cn/#/Integrated/index" target="_blank" rel="noopener noreferrer" className="ml-2 text-[13px] md:text-[14px] font-semibold text-white/50 hover:text-white/80 transition-colors">{siteConfig.icpNumber}</a>}</p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-[12px] text-white/40 hover:text-white/70 transition-colors">服务条款</a>
              <a href="#" className="text-[12px] text-white/40 hover:text-white/70 transition-colors">隐私政策</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
