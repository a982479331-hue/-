import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { LogIn, Eye, EyeOff, UserPlus } from 'lucide-react';
import { useStore } from '@/contexts/StoreContext';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, siteConfig } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const from = (location.state as { from?: string })?.from || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    await new Promise(resolve => setTimeout(resolve, 500));

    const success = login(email, password);
    if (success) {
      navigate(from, { replace: true });
    } else {
      setError('邮箱或密码不正确');
    }
    setIsLoading(false);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f4f4f5] px-6">
      <div className="w-full max-w-[400px] bg-white p-8 rounded-[8px] shadow-sm">
        <div className="text-center mb-8">
          <h1 className="text-[20px] font-semibold text-black mb-1">{siteConfig.siteTitle || 'NEXT.STORE'}</h1>
          <p className="text-[13px] text-[#52525b]">登录您的账户</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[12px] text-[#52525b] mb-1.5">邮箱</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-3 text-[13px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
              placeholder="admin@next.store"
              required
            />
          </div>
          <div>
            <label className="block text-[12px] text-[#52525b] mb-1.5">密码</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 text-[13px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors pr-10"
                placeholder="admin123"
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

          {error && (
            <p className="text-[12px] text-red-500 bg-red-50 px-3 py-2 rounded-[4px]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? (
              <span className="animate-pulse">登录中...</span>
            ) : (
              <>
                <LogIn size={14} />
                登录
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-gray-100">
          <button
            onClick={() => navigate('/register')}
            className="w-full mb-4 py-2.5 text-[12px] border border-gray-200 rounded-[4px] hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 text-[#52525b]"
          >
            <UserPlus size={14} />
            还没有账户？去注册
          </button>
          <p className="text-[11px] text-[#52525b] text-center mb-2">测试账号</p>
          <div className="flex gap-2 justify-center">
            <button
              type="button"
              onClick={() => { setEmail('admin@next.store'); setPassword('admin123'); }}
              className="text-[11px] px-3 py-1.5 bg-gray-100 rounded-full text-[#52525b] hover:bg-gray-200 transition-colors"
            >
              管理员
            </button>
            <button
              type="button"
              onClick={() => { setEmail('user@example.com'); setPassword('user123'); }}
              className="text-[11px] px-3 py-1.5 bg-gray-100 rounded-full text-[#52525b] hover:bg-gray-200 transition-colors"
            >
              普通用户
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
