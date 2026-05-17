import { useNavigate } from 'react-router';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '@/contexts/StoreContext';
import Footer from '@/sections/Footer';

export default function Cart() {
  const navigate = useNavigate();
  const { cart, cartTotal, cartCount, updateCartQuantity, removeFromCart, clearCart } = useStore();

  if (cart.length === 0) {
    return (
      <main className="min-h-screen pt-[60px]">
        <div className="px-6 lg:px-12 py-20 max-w-4xl mx-auto">
          <h1 className="text-[28px] font-semibold text-black mb-8">购物车</h1>
          <div className="text-center py-20">
            <ShoppingBag size={48} className="mx-auto mb-4 text-gray-300" />
            <p className="text-[16px] text-[#52525b] mb-2">购物车是空的</p>
            <p className="text-[13px] text-[#52525b] mb-6">去挑选一些喜欢的商品吧</p>
            <button onClick={() => navigate('/products')} className="btn-primary">
              去购物
            </button>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-[60px]">
      <div className="px-6 lg:px-12 py-10 max-w-5xl mx-auto">
        <h1 className="text-[28px] font-semibold text-black mb-8">
          购物车 ({cartCount})
        </h1>

        <div className="grid lg:grid-cols-[1fr_360px] gap-10">
          <div className="space-y-4">
            {cart.map(item => (
              <div
                key={item.product.id}
                className="flex gap-4 p-4 bg-white border border-gray-100 rounded-[4px]"
              >
                <div
                  className="w-24 h-24 flex-shrink-0 bg-[#f4f4f5] rounded-[4px] overflow-hidden cursor-pointer"
                  onClick={() => navigate(`/products/${item.product.id}`)}
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3
                      className="text-[14px] font-medium text-black truncate cursor-pointer hover:text-[var(--color-purple)] transition-colors"
                      onClick={() => navigate(`/products/${item.product.id}`)}
                    >
                      {item.product.name}
                    </h3>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="p-1.5 text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <p className="text-[12px] text-[#52525b] mt-0.5">{item.product.category}</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-gray-200 rounded-[4px]">
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                        className="px-2.5 py-1.5 hover:bg-gray-50 transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-3 py-1.5 text-[12px] font-medium min-w-[36px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                        className="px-2.5 py-1.5 hover:bg-gray-50 transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <p className="text-[14px] font-semibold text-black">
                      &yen;{(item.product.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={clearCart}
              className="text-[12px] text-red-500 hover:text-red-600 transition-colors flex items-center gap-1"
            >
              <Trash2 size={12} />
              清空购物车
            </button>
          </div>

          <div className="lg:sticky lg:top-[80px] h-fit">
            <div className="bg-[#f4f4f5] p-6 rounded-[4px]">
              <h3 className="text-[16px] font-semibold text-black mb-5">订单摘要</h3>
              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-[13px]">
                  <span className="text-[#52525b]">商品小计</span>
                  <span className="text-black">&yen;{cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[13px]">
                  <span className="text-[#52525b]">运费</span>
                  <span className="text-green-600">免运费</span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between">
                  <span className="text-[14px] font-medium text-black">合计</span>
                  <span className="text-[18px] font-semibold text-black">
                    &yen;{cartTotal.toLocaleString()}
                  </span>
                </div>
              </div>
              <button
                onClick={() => navigate('/checkout')}
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                去结算
                <ArrowRight size={14} />
              </button>
              <button
                onClick={() => navigate('/products')}
                className="w-full mt-3 py-2.5 text-[13px] text-[#52525b] hover:text-black transition-colors"
              >
                继续购物
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
