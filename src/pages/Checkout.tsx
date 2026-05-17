import { useState } from 'react';
import { useNavigate } from 'react-router';
import { CreditCard, Check, ArrowLeft, Loader2 } from 'lucide-react';
import { useStore } from '@/contexts/StoreContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart, createOrder } = useStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    paymentMethod: 'wechat',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  if (cart.length === 0 && !showSuccess) {
    return (
      <main className="min-h-screen pt-[60px] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-[20px] font-medium text-black mb-2">购物车为空</h1>
          <button onClick={() => navigate('/products')} className="btn-primary mt-4">
            去购物
          </button>
        </div>
      </main>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // 模拟支付处理
    await new Promise(resolve => setTimeout(resolve, 2000));

    const newOrderId = createOrder({
      items: cart,
      total: cartTotal,
      customer: formData.name,
      email: formData.email,
      address: `${formData.city} ${formData.address}`,
      paymentMethod: formData.paymentMethod === 'wechat' ? '微信支付' : formData.paymentMethod === 'alipay' ? '支付宝' : '信用卡',
    });

    setOrderId(newOrderId);
    clearCart();
    setIsSubmitting(false);
    setShowSuccess(true);
  };

  const paymentMethods = [
    { id: 'wechat', label: '微信支付', icon: '/images/wechat.svg' },
    { id: 'alipay', label: '支付宝', icon: '/images/alipay.svg' },
    { id: 'card', label: '信用卡', icon: CreditCard },
  ];

  return (
    <main className="min-h-screen pt-[60px]">
      <div className="px-6 lg:px-12 py-10 max-w-4xl mx-auto">
        <button
          onClick={() => navigate('/cart')}
          className="flex items-center gap-1 text-[13px] text-[#52525b] hover:text-black transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          返回购物车
        </button>

        <h1 className="text-[28px] font-semibold text-black mb-8">结算</h1>

        {!showSuccess ? (
          <form onSubmit={handleSubmit} className="grid md:grid-cols-[1fr_360px] gap-10">
            <div className="space-y-6">
              <div>
                <h3 className="text-[14px] font-semibold text-black mb-4">收货信息</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[12px] text-[#52525b] mb-1.5">姓名 *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 text-[13px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
                      placeholder="请输入收货人姓名"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[12px] text-[#52525b] mb-1.5">邮箱 *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 text-[13px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] text-[#52525b] mb-1.5">电话</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 text-[13px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
                        placeholder="13800000000"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[12px] text-[#52525b] mb-1.5">城市 *</label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={e => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-4 py-3 text-[13px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
                      placeholder="请输入城市"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] text-[#52525b] mb-1.5">详细地址 *</label>
                    <textarea
                      required
                      rows={3}
                      value={formData.address}
                      onChange={e => setFormData({ ...formData, address: e.target.value })}
                      className="w-full px-4 py-3 text-[13px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors resize-none"
                      placeholder="请输入详细收货地址"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-[14px] font-semibold text-black mb-4">支付方式</h3>
                <div className="space-y-2">
                  {paymentMethods.map(method => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, paymentMethod: method.id })}
                      className={`w-full flex items-center gap-3 p-4 border rounded-[4px] transition-all text-left ${
                        formData.paymentMethod === method.id
                          ? 'border-black bg-black/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        formData.paymentMethod === method.id ? 'border-black' : 'border-gray-300'
                      }`}>
                        {formData.paymentMethod === method.id && (
                          <div className="w-2.5 h-2.5 rounded-full bg-black" />
                        )}
                      </div>
                      {typeof method.icon === 'string' ? (
                        <span className="text-[20px]">
                          {method.id === 'wechat' ? '💬' : '💎'}
                        </span>
                      ) : (
                        <method.icon size={20} strokeWidth={1.5} />
                      )}
                      <span className="text-[13px] font-medium">{method.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="h-fit">
              <div className="bg-[#f4f4f5] p-6 rounded-[4px] sticky top-[80px]">
                <h3 className="text-[14px] font-semibold text-black mb-4">订单信息</h3>
                <div className="space-y-3 mb-5 max-h-[200px] overflow-y-auto">
                  {cart.map(item => (
                    <div key={item.product.id} className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-white rounded-[4px] overflow-hidden flex-shrink-0">
                        <img src={item.product.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[12px] text-black truncate">{item.product.name}</p>
                        <p className="text-[11px] text-[#52525b]">x{item.quantity}</p>
                      </div>
                      <p className="text-[12px] font-medium text-black flex-shrink-0">
                        &yen;{(item.product.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-200 pt-4 space-y-2">
                  <div className="flex justify-between text-[13px]">
                    <span className="text-[#52525b]">商品小计</span>
                    <span className="text-black">&yen;{cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[13px]">
                    <span className="text-[#52525b]">运费</span>
                    <span className="text-green-600">免运费</span>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="text-[14px] font-medium text-black">应付金额</span>
                    <span className="text-[20px] font-semibold text-black">
                      &yen;{cartTotal.toLocaleString()}
                    </span>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-5 btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      处理中...
                    </>
                  ) : (
                    <>
                      <CreditCard size={15} />
                      确认支付
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        ) : null}
      </div>

      <Dialog open={showSuccess} onOpenChange={() => {}}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check size={32} className="text-green-600" />
              </div>
              支付成功
            </DialogTitle>
          </DialogHeader>
          <div className="text-center">
            <p className="text-[14px] text-[#52525b] mb-2">
              您的订单已支付成功，我们将尽快为您发货。
            </p>
            <p className="text-[12px] text-[#52525b] mb-6">
              订单号: <span className="font-mono font-medium text-black">{orderId}</span>
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => navigate('/products')}
                className="btn-ghost-purple"
              >
                继续购物
              </button>
              <button
                onClick={() => navigate('/admin')}
                className="btn-primary"
              >
                查看订单
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
