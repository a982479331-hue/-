import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { ShoppingCart, Menu, User, LogOut, Shield } from 'lucide-react';
import { useStore } from '@/contexts/StoreContext';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount, currentUser, logout, siteConfig } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const theme = siteConfig.theme || 'default';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.title = siteConfig.siteTitle || 'NEXT.STORE';
  }, [siteConfig.siteTitle]);

  const isHome = location.pathname === '/';
  const isAdmin = currentUser?.isAdmin;

  const navLinks = [
    { label: '首页', href: '/' },
    { label: '全部商品', href: '/products' },
    { label: '购物车', href: '/cart' },
  ];

  // 粗野主义导航栏特殊样式
  if (theme === 'brutalism') {
    return (
      <nav className="fixed top-0 left-0 right-0 z-50 border-b-[3px] border-black" style={{ height: 'var(--nav-height)', backgroundColor: '#000000' }}>
        <div className="w-full px-4 lg:px-8 flex items-center justify-between h-full">
          <Link to="/" className="text-[15px] font-black tracking-tight text-white uppercase">{siteConfig.siteTitle || 'NEXT.STORE'}</Link>
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <Link key={link.href} to={link.href} className="text-[12px] font-bold text-white uppercase tracking-wider hover:text-[#FF006E] transition-colors">{link.label}</Link>
            ))}
            {isAdmin && <Link to="/admin" className="text-[12px] font-bold text-[#FF006E] uppercase tracking-wider flex items-center gap-1"><Shield size={12} />后台</Link>}
          </div>
          <div className="flex items-center gap-3">
            <Link to="/cart" className="relative p-2 text-white hover:text-[#FFBE0B] transition-colors">
              <ShoppingCart size={18} />
              {cartCount > 0 && <span className="absolute -top-0.5 -right-0.5 w-[18px] h-[18px] bg-[#FF006E] text-white text-[10px] font-bold flex items-center justify-center border-2 border-black">{cartCount}</span>}
            </Link>
            {currentUser ? <button onClick={logout} className="text-[10px] font-bold text-white uppercase">退出</button> : <button onClick={() => navigate('/login')} className="px-4 py-1.5 text-[10px] font-bold uppercase" style={{ backgroundColor: '#FF006E', color: '#000', border: '2px solid #000' }}>登录</button>}
          </div>
        </div>
      </nav>
    );
  }

  // 默认 / 杂志风 / 日式 导航栏
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 h-[60px] flex items-center transition-all duration-300 ${scrolled || !isHome ? 'border-b' : ''}`}
      style={{ height: 'var(--nav-height)', backgroundColor: scrolled || !isHome ? 'var(--color-bg)' : 'var(--nav-bg)', borderColor: 'var(--color-border)' }}>
      <div className="w-full px-6 lg:px-12 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-[15px] font-semibold tracking-tight" style={{ color: 'var(--nav-text)', fontFamily: theme === 'editorial' ? "Georgia, 'Times New Roman', serif" : undefined }}>
          {siteConfig.logo ? <img src={siteConfig.logo} alt={siteConfig.siteTitle} className="h-8 w-auto object-contain" /> : <span>{siteConfig.siteTitle || 'NEXT.STORE'}</span>}
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link key={link.href} to={link.href} className="link-hover text-[13px] transition-colors" style={{ color: 'var(--nav-text)' }}>{link.label}</Link>
          ))}
          {isAdmin && <Link to="/admin" className="link-hover text-[13px] transition-colors flex items-center gap-1" style={{ color: 'var(--color-purple)' }}><Shield size={13} />后台管理</Link>}
        </div>
        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative p-2 transition-colors" style={{ color: 'var(--nav-text)' }}>
            <ShoppingCart size={18} strokeWidth={1.5} />
            {cartCount > 0 && <span className="absolute -top-0.5 -right-0.5 w-[18px] h-[18px] flex items-center justify-center text-white text-[10px] font-medium rounded-full" style={{ backgroundColor: 'var(--color-purple)' }}>{cartCount}</span>}
          </Link>
          {currentUser ? (
            <div className="hidden md:flex items-center gap-3">
              <span className="text-[12px] flex items-center gap-1" style={{ color: 'var(--color-text-muted)' }}><User size={13} />{currentUser.name}</span>
              <button onClick={logout} className="p-1.5 transition-colors" style={{ color: 'var(--color-text-muted)' }}><LogOut size={15} /></button>
            </div>
          ) : (
            <button onClick={() => navigate('/login')} className="hidden md:block btn-primary text-[12px] py-2 px-5">登录</button>
          )}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild><button className="md:hidden p-2"><Menu size={18} strokeWidth={1.5} style={{ color: 'var(--nav-text)' }} /></button></SheetTrigger>
            <SheetContent side="right" className="w-[280px] p-0" style={{ backgroundColor: 'var(--color-bg)' }}>
              <div className="flex flex-col h-full p-5">
                <div className="flex items-center justify-between mb-8"><span className="text-[15px] font-semibold" style={{ color: 'var(--color-text)' }}>MENU</span></div>
                {navLinks.map(link => <Link key={link.href} to={link.href} onClick={() => setMobileMenuOpen(false)} className="block py-3 text-[14px] transition-colors" style={{ color: 'var(--color-text-muted)' }}>{link.label}</Link>)}
                {isAdmin && <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="block py-3 text-[14px]" style={{ color: 'var(--color-purple)' }}>后台管理</Link>}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
