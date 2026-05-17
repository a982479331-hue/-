import { useState } from 'react';
import { useNavigate } from 'react-router';
import { UserPlus, Eye, EyeOff, Check, ArrowLeft } from 'lucide-react';
import { useStore } from '@/contexts/StoreContext';

export default function Register() {
  const navigate = useNavigate();
  const { register, siteConfig } = useStore();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', phone: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim()) { setError('请输入姓名'); return; }
    if (!form.email.trim()) { setError('请输入邮箱'); return; }
    if (!form.password) { setError('请输入密码'); return; }
    if (form.password.length < 6) { setError('密码至少6位'); return; }
    if (form.password !== form.confirmPassword) { setError('两次密码不一致'); return; }

    setIsLoading(true);
    await new Promise(r => setTimeout(r, 500));

    const ok = register({
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
      phone: form.phone.trim() || undefined,
    });

    if (ok) {
      setSuccess(true);
    } else {
      setError('该邮箱已被注册');
    }
    setIsLoading(false);
  };

  if (success) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f4f4f5] px-6">
        <div className="w-full max-w-[400px] bg-white p-8 rounded-[8px] shadow-sm text-center">
          <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check size={28} className="text-green-600" />
          </div>
          <h2 className="text-[18px] font-semibold text-black mb-2">注册成功</h2>
          <p className="text-[13px] text-[#52525b] mb-6">您的账户已创建成功</p>
          <button onClick={() => navigate('/login')} className="w-full btn-primary">
            去登录
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f4f4f5] px-6">
      <div className="w-full max-w-[400px] bg-white p-8 rounded-[8px] shadow-sm">
        <div className="text-center mb-8">
          <h1 className="text-[20px] font-semibold text-black mb-1">{siteConfig.siteTitle || 'NEXT.STORE'}</h1>
          <p className="text-[13px] text-[#52525b]">创建您的账户</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[12px] text-[#52525b] mb-1.5">姓名 *</label>
            <input
              type="text"
              value={form.name}
              onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-4 py-3 text-[13px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
              placeholder="您的姓名"
              required
            />
          </div>
          <div>
            <label className="block text-[12px] text-[#52525b] mb-1.5">邮箱 *</label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))}
              className="w-full px-4 py-3 text-[13px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
              placeholder="your@email.com"
              required
            />
          </div>
          <div>
            <label className="block text-[12px] text-[#52525b] mb-1.5">电话</label>
            <input
              type="tel"
              value={form.phone}
              onChange={e => setForm(prev => ({ ...prev, phone: e.target.value }))}
              className="w-full px-4 py-3 text-[13px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
              placeholder="13800000000"
            />
          </div>
          <div>
            <label className="block text-[12px] text-[#52525b] mb-1.5">密码 *</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={e => setForm(prev => ({ ...prev, password: e.target.value }))}
                className="w-full px-4 py-3 text-[13px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors pr-10"
                placeholder="至少6位"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-[12px] text-[#52525b] mb-1.5">确认密码 *</label>
            <input
              type="password"
              value={form.confirmPassword}
              onChange={e => setForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
              className="w-full px-4 py-3 text-[13px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
              placeholder="再次输入密码"
              required
            />
          </div>

          {error && (
            <p className="text-[12px] text-red-500 bg-red-50 px-3 py-2 rounded-[4px]">{error}</p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? '注册中...' : <><UserPlus size={14} />注册</>}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-gray-100 text-center">
          <button
            onClick={() => navigate('/login')}
            className="text-[12px] text-[#52525b] hover:text-black flex items-center justify-center gap-1 mx-auto"
          >
            <ArrowLeft size={13} />
            已有账户？去登录
          </button>
        </div>
      </div>
    </main>
  );
}
