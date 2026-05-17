import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Settings,
  Search,
  Plus,
  Pencil,
  Trash2,
  Eye,
  Download,
  Play,
  Pause,
  RotateCcw,
  PlusCircle,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Users,
  DollarSign,
  X,
  Upload,
  Check,
  FileText,
  AlertCircle,
} from 'lucide-react';
import { useStore } from '@/contexts/StoreContext';
import type { Product, Order, CollectionTask, SiteConfig } from '@/contexts/StoreContext';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const sidebarItems = [
  { id: 'dashboard', label: '数据概览', icon: LayoutDashboard },
  { id: 'products', label: '商品管理', icon: Package },
  { id: 'import', label: '商品导入', icon: Upload },
  { id: 'orders', label: '订单管理', icon: ShoppingCart },
  { id: 'users', label: '用户管理', icon: Users },
  { id: 'collection', label: '采集管理', icon: Download },
  { id: 'settings', label: '系统设置', icon: Settings },
];

function Dashboard() {
  const { products, orders } = useStore();

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = orders.length;
  const totalProducts = products.length;
  const totalCustomers = new Set(orders.map(o => o.email)).size;

  const recentOrders = orders.slice(0, 5);

  const stats = [
    { label: '总营收', value: `¥${totalRevenue.toLocaleString()}`, icon: DollarSign, color: '#713ce7' },
    { label: '订单数', value: totalOrders, icon: ShoppingCart, color: '#e5463a' },
    { label: '商品数', value: totalProducts, icon: Package, color: '#222222' },
    { label: '客户数', value: totalCustomers, icon: Users, color: '#713ce7' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className="bg-white p-5 rounded-[8px] border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[12px] text-[#52525b]">{s.label}</span>
              <s.icon size={16} style={{ color: s.color }} />
            </div>
            <p className="text-[24px] font-semibold text-black">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-[8px] border border-gray-100">
          <h3 className="text-[14px] font-semibold text-black mb-4">营收趋势</h3>
          <div className="h-[200px] flex items-end justify-between gap-2">
            {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 95, 100].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full rounded-t-[2px] transition-all"
                  style={{ height: `${h * 1.5}px`, backgroundColor: i === 11 ? '#713ce7' : '#e5e5e5' }}
                />
                <span className="text-[9px] text-[#52525b]">{i + 1}月</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-[8px] border border-gray-100">
          <h3 className="text-[14px] font-semibold text-black mb-4">最近订单</h3>
          <div className="space-y-3">
            {recentOrders.map(order => (
              <div key={order.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-[12px] font-medium text-black">{order.id}</p>
                  <p className="text-[11px] text-[#52525b]">{order.customer}</p>
                </div>
                <div className="text-right">
                  <p className="text-[12px] font-medium text-black">¥{order.total.toLocaleString()}</p>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                    order.status === 'paid' ? 'bg-green-100 text-green-700' :
                    order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {order.status === 'paid' ? '已支付' :
                     order.status === 'pending' ? '待处理' :
                     order.status === 'shipped' ? '已发货' :
                     order.status === 'delivered' ? '已送达' : '已取消'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-[8px] border border-gray-100">
        <h3 className="text-[14px] font-semibold text-black mb-4">热门商品</h3>
        <div className="space-y-3">
          {products.slice().sort((a, b) => b.sales - a.sales).slice(0, 5).map((p, i) => (
            <div key={p.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
              <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-[11px] font-medium text-[#52525b]">
                {i + 1}
              </span>
              <div className="w-10 h-10 rounded-[4px] overflow-hidden bg-gray-100 flex-shrink-0">
                <img src={p.image} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-medium text-black truncate">{p.name}</p>
                <p className="text-[11px] text-[#52525b]">已售 {p.sales} 件</p>
              </div>
              <p className="text-[12px] font-medium text-black">¥{p.price.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductManagement() {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: '', price: '', originalPrice: '', category: '艺术品',
    description: '', image: '/images/1.jpg', inStock: true,
  });

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.includes(search)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      name: formData.name,
      price: Number(formData.price),
      originalPrice: formData.originalPrice ? Number(formData.originalPrice) : undefined,
      category: formData.category,
      description: formData.description,
      image: formData.image,
      features: ['新品上市'],
      inStock: formData.inStock,
      rating: 5,
      sales: 0,
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, data);
    } else {
      addProduct(data);
    }
    setShowForm(false);
    setEditingProduct(null);
    setFormData({ name: '', price: '', originalPrice: '', category: '艺术品', description: '', image: '/images/1.jpg', inStock: true });
  };

  const openEdit = (p: Product) => {
    setEditingProduct(p);
    setFormData({
      name: p.name,
      price: String(p.price),
      originalPrice: p.originalPrice ? String(p.originalPrice) : '',
      category: p.category,
      description: p.description,
      image: p.image,
      inStock: p.inStock,
    });
    setShowForm(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="搜索商品..."
            className="w-full pl-9 pr-4 py-2.5 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black"
          />
        </div>
        <button
          onClick={() => {
            setEditingProduct(null);
            setFormData({ name: '', price: '', originalPrice: '', category: '艺术品', description: '', image: '/images/1.jpg', inStock: true });
            setShowForm(true);
          }}
          className="btn-primary flex items-center gap-2 text-[12px]"
        >
          <Plus size={14} />
          添加商品
        </button>
      </div>

      <div className="bg-white rounded-[8px] border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#52525b] uppercase tracking-wider">商品</th>
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#52525b] uppercase tracking-wider">分类</th>
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#52525b] uppercase tracking-wider">价格</th>
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#52525b] uppercase tracking-wider">库存</th>
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#52525b] uppercase tracking-wider">销量</th>
                <th className="text-right px-4 py-3 text-[11px] font-semibold text-[#52525b] uppercase tracking-wider">操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-[4px] overflow-hidden bg-gray-100 flex-shrink-0">
                        <img src={p.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <span className="font-medium text-black truncate max-w-[150px]">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[#52525b]">{p.category}</td>
                  <td className="px-4 py-3">
                    <span className="font-medium">¥{p.price.toLocaleString()}</span>
                    {p.originalPrice && (
                      <span className="text-[10px] text-[#52525b] line-through ml-1">¥{p.originalPrice.toLocaleString()}</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-[11px] px-2 py-0.5 rounded-full ${p.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {p.inStock ? '有库存' : '缺货'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#52525b]">{p.sales}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openEdit(p)} className="p-1.5 hover:bg-gray-100 rounded-full transition-colors">
                        <Pencil size={13} className="text-[#52525b]" />
                      </button>
                      <button onClick={() => deleteProduct(p.id)} className="p-1.5 hover:bg-red-50 rounded-full transition-colors">
                        <Trash2 size={13} className="text-red-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingProduct ? '编辑商品' : '添加商品'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 mt-2">
            <div>
              <label className="block text-[12px] text-[#52525b] mb-1">商品名称 *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[12px] text-[#52525b] mb-1">价格 *</label>
                <input
                  type="number"
                  required
                  value={formData.price}
                  onChange={e => setFormData({ ...formData, price: e.target.value })}
                  className="w-full px-3 py-2 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black"
                />
              </div>
              <div>
                <label className="block text-[12px] text-[#52525b] mb-1">原价</label>
                <input
                  type="number"
                  value={formData.originalPrice}
                  onChange={e => setFormData({ ...formData, originalPrice: e.target.value })}
                  className="w-full px-3 py-2 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black"
                />
              </div>
            </div>
            <div>
              <label className="block text-[12px] text-[#52525b] mb-1">分类 *</label>
              <select
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black"
              >
                {['艺术品', '服饰', '家居', '鞋履', '配饰'].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[12px] text-[#52525b] mb-1">描述</label>
              <textarea
                rows={3}
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black resize-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="inStock"
                checked={formData.inStock}
                onChange={e => setFormData({ ...formData, inStock: e.target.checked })}
                className="rounded"
              />
              <label htmlFor="inStock" className="text-[12px] text-[#52525b]">有库存</label>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2.5 text-[12px] border border-gray-200 rounded-[4px] hover:bg-gray-50 transition-colors">
                取消
              </button>
              <button type="submit" className="flex-1 btn-primary text-[12px]">
                {editingProduct ? '保存修改' : '添加商品'}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function OrderManagement() {
  const { orders, updateOrderStatus } = useStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filtered = orders.filter(o => {
    const matchSearch = o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.includes(search);
    const matchStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const statusOptions = [
    { value: 'all', label: '全部' },
    { value: 'pending', label: '待处理' },
    { value: 'paid', label: '已支付' },
    { value: 'shipped', label: '已发货' },
    { value: 'delivered', label: '已送达' },
    { value: 'cancelled', label: '已取消' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="搜索订单号或客户..."
            className="w-full pl-9 pr-4 py-2.5 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black"
          />
        </div>
        <div className="flex gap-1">
          {statusOptions.map(s => (
            <button
              key={s.value}
              onClick={() => setStatusFilter(s.value)}
              className={`px-3 py-2 text-[11px] rounded-[4px] transition-colors ${
                statusFilter === s.value ? 'bg-black text-white' : 'bg-white border border-gray-200 text-[#52525b] hover:border-gray-300'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-[8px] border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#52525b] uppercase">订单号</th>
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#52525b] uppercase">客户</th>
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#52525b] uppercase">金额</th>
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#52525b] uppercase">状态</th>
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#52525b] uppercase">日期</th>
                <th className="text-right px-4 py-3 text-[11px] font-semibold text-[#52525b] uppercase">操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(order => (
                <tr key={order.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                  <td className="px-4 py-3 font-mono text-[11px]">{order.id}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-black">{order.customer}</p>
                    <p className="text-[10px] text-[#52525b]">{order.email}</p>
                  </td>
                  <td className="px-4 py-3 font-medium">¥{order.total.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <select
                      value={order.status}
                      onChange={e => updateOrderStatus(order.id, e.target.value as Order['status'])}
                      className={`text-[11px] px-2 py-1 rounded-full border-0 cursor-pointer ${
                        order.status === 'paid' ? 'bg-green-100 text-green-700' :
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                        order.status === 'delivered' ? 'bg-gray-100 text-gray-600' :
                        'bg-red-100 text-red-700'
                      }`}
                    >
                      <option value="pending">待处理</option>
                      <option value="paid">已支付</option>
                      <option value="shipped">已发货</option>
                      <option value="delivered">已送达</option>
                      <option value="cancelled">已取消</option>
                    </select>
                  </td>
                  <td className="px-4 py-3 text-[#52525b]">{order.createdAt}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="p-1.5 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      <Eye size={13} className="text-[#52525b]" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>订单详情</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4 mt-2">
              <div className="grid grid-cols-2 gap-4 text-[12px]">
                <div>
                  <p className="text-[#52525b] mb-0.5">订单号</p>
                  <p className="font-mono font-medium">{selectedOrder.id}</p>
                </div>
                <div>
                  <p className="text-[#52525b] mb-0.5">下单日期</p>
                  <p className="font-medium">{selectedOrder.createdAt}</p>
                </div>
                <div>
                  <p className="text-[#52525b] mb-0.5">客户</p>
                  <p className="font-medium">{selectedOrder.customer}</p>
                </div>
                <div>
                  <p className="text-[#52525b] mb-0.5">邮箱</p>
                  <p className="font-medium">{selectedOrder.email}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-[#52525b] mb-0.5">收货地址</p>
                  <p className="font-medium">{selectedOrder.address}</p>
                </div>
                <div>
                  <p className="text-[#52525b] mb-0.5">支付方式</p>
                  <p className="font-medium">{selectedOrder.paymentMethod}</p>
                </div>
              </div>
              <div className="border-t pt-4">
                <p className="text-[12px] font-semibold mb-2">商品清单</p>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-[4px] overflow-hidden bg-gray-100">
                        <img src={item.product.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <span className="text-[12px] flex-1">{item.product.name}</span>
                      <span className="text-[11px] text-[#52525b]">x{item.quantity}</span>
                      <span className="text-[12px] font-medium">¥{(item.product.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-t pt-4 flex justify-between items-center">
                <span className="text-[13px] font-medium">合计</span>
                <span className="text-[18px] font-semibold">¥{selectedOrder.total.toLocaleString()}</span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function UserManagement() {
  const { registeredUsers, deleteUser } = useStore();
  const [search, setSearch] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  const filtered = registeredUsers.filter(u =>
    u.name.includes(search) || u.email.includes(search)
  );

  const totalUsers = registeredUsers.length;
  const adminCount = registeredUsers.filter(u => u.isAdmin).length;
  const newThisMonth = registeredUsers.filter(u => {
    const d = new Date(u.createdAt);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-[8px] border border-gray-100">
          <p className="text-[12px] text-[#52525b] mb-1">总用户数</p>
          <p className="text-[24px] font-semibold text-black">{totalUsers}</p>
        </div>
        <div className="bg-white p-5 rounded-[8px] border border-gray-100">
          <p className="text-[12px] text-[#52525b] mb-1">管理员</p>
          <p className="text-[24px] font-semibold text-black">{adminCount}</p>
        </div>
        <div className="bg-white p-5 rounded-[8px] border border-gray-100">
          <p className="text-[12px] text-[#52525b] mb-1">本月新增</p>
          <p className="text-[24px] font-semibold text-black">{newThisMonth}</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="搜索用户名或邮箱..."
            className="w-full pl-9 pr-4 py-2.5 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black"
          />
        </div>
      </div>

      <div className="bg-white rounded-[8px] border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#52525b] uppercase">用户ID</th>
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#52525b] uppercase">姓名</th>
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#52525b] uppercase">邮箱</th>
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#52525b] uppercase">电话</th>
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#52525b] uppercase">角色</th>
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#52525b] uppercase">注册日期</th>
                <th className="text-right px-4 py-3 text-[11px] font-semibold text-[#52525b] uppercase">操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(user => (
                <tr key={user.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                  <td className="px-4 py-3 font-mono text-[11px]">{user.id}</td>
                  <td className="px-4 py-3 font-medium text-black">{user.name}</td>
                  <td className="px-4 py-3 text-[#52525b]">{user.email}</td>
                  <td className="px-4 py-3 text-[#52525b]">{user.phone || '-'}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[11px] px-2 py-0.5 rounded-full ${
                      user.isAdmin ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {user.isAdmin ? '管理员' : '普通用户'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#52525b]">{user.createdAt}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => setShowDeleteConfirm(user.id)}
                      className="p-1.5 hover:bg-red-50 rounded-full transition-colors"
                      title="删除"
                    >
                      <Trash2 size={13} className="text-red-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-[13px] text-[#52525b]">未找到匹配的用户</div>
        )}
      </div>

      <Dialog open={!!showDeleteConfirm} onOpenChange={() => setShowDeleteConfirm(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>确认删除</DialogTitle>
          </DialogHeader>
          <p className="text-[13px] text-[#52525b] mb-4">确定要删除该用户吗？此操作不可撤销。</p>
          <div className="flex gap-3">
            <button onClick={() => setShowDeleteConfirm(null)} className="flex-1 py-2.5 text-[12px] border border-gray-200 rounded-[4px] hover:bg-gray-50">取消</button>
            <button
              onClick={() => { if (showDeleteConfirm) { deleteUser(showDeleteConfirm); setShowDeleteConfirm(null); } }}
              className="flex-1 btn-primary text-[12px] bg-red-500 hover:bg-red-600"
            >
              确认删除
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function CollectionManagement() {
  const { collectionTasks, addCollectionTask, updateCollectionTask, deleteCollectionTask, addProduct } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', apiEndpoint: '', category: '艺术品', schedule: '每天 08:00' });
  const [runningTask, setRunningTask] = useState<string | null>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addCollectionTask(formData);
    setShowForm(false);
    setFormData({ name: '', apiEndpoint: '', category: '艺术品', schedule: '每天 08:00' });
  };

  const handleRun = async (task: CollectionTask) => {
    setRunningTask(task.id);
    updateCollectionTask(task.id, { status: 'running' });

    // 模拟采集过程
    await new Promise(resolve => setTimeout(resolve, 3000));

    // 模拟采集到商品
    const newProductNames = ['采集商品-A', '采集商品-B', '采集商品-C'];
    const newProductPrices = [Math.floor(Math.random() * 1000) + 100, Math.floor(Math.random() * 2000) + 500, Math.floor(Math.random() * 500) + 50];

    for (let i = 0; i < 3; i++) {
      addProduct({
        name: `${newProductNames[i]} (${task.category})`,
        price: newProductPrices[i],
        category: task.category,
        description: `通过采集任务「${task.name}」自动导入的商品`,
        image: `/images/${(i % 6) + 1}.jpg`,
        features: ['自动采集', task.category],
        inStock: true,
        rating: 4 + Math.random(),
        sales: Math.floor(Math.random() * 100),
        source: 'collected',
        sourceUrl: task.apiEndpoint,
      });
    }

    updateCollectionTask(task.id, {
      status: 'completed',
      lastRun: new Date().toLocaleString('zh-CN'),
      itemsCollected: task.itemsCollected + 3,
    });
    setRunningTask(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-[13px] text-[#52525b]">管理商品采集任务，对接外部API自动获取商品数据</p>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center gap-2 text-[12px]"
        >
          <PlusCircle size={14} />
          新建任务
        </button>
      </div>

      <div className="grid gap-4">
        {collectionTasks.map(task => (
          <div key={task.id} className="bg-white p-5 rounded-[8px] border border-gray-100">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-[14px] font-semibold text-black">{task.name}</h3>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                    task.status === 'running' ? 'bg-blue-100 text-blue-700' :
                    task.status === 'completed' ? 'bg-green-100 text-green-700' :
                    task.status === 'failed' ? 'bg-red-100 text-red-700' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {task.status === 'running' ? '运行中' :
                     task.status === 'completed' ? '已完成' :
                     task.status === 'failed' ? '失败' : '待执行'}
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-[12px]">
                  <div>
                    <p className="text-[#52525b] mb-0.5">API 端点</p>
                    <p className="font-mono text-[11px] truncate">{task.apiEndpoint}</p>
                  </div>
                  <div>
                    <p className="text-[#52525b] mb-0.5">分类</p>
                    <p>{task.category}</p>
                  </div>
                  <div>
                    <p className="text-[#52525b] mb-0.5">采集数量</p>
                    <p className="font-medium">{task.itemsCollected} 件</p>
                  </div>
                  <div>
                    <p className="text-[#52525b] mb-0.5">上次执行</p>
                    <p>{task.lastRun || '从未'}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 ml-4">
                {task.status !== 'running' && (
                  <button
                    onClick={() => handleRun(task)}
                    disabled={runningTask !== null}
                    className="p-2 hover:bg-green-50 rounded-full transition-colors disabled:opacity-50"
                    title="立即执行"
                  >
                    <Play size={14} className="text-green-600" />
                  </button>
                )}
                {task.status === 'running' && (
                  <button
                    onClick={() => updateCollectionTask(task.id, { status: 'idle' })}
                    className="p-2 hover:bg-yellow-50 rounded-full transition-colors"
                    title="暂停"
                  >
                    <Pause size={14} className="text-yellow-600" />
                  </button>
                )}
                <button
                  onClick={() => {
                    updateCollectionTask(task.id, { status: 'idle', itemsCollected: 0, lastRun: undefined });
                  }}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  title="重置"
                >
                  <RotateCcw size={14} className="text-[#52525b]" />
                </button>
                <button
                  onClick={() => deleteCollectionTask(task.id)}
                  className="p-2 hover:bg-red-50 rounded-full transition-colors"
                  title="删除"
                >
                  <Trash2 size={14} className="text-red-400" />
                </button>
              </div>
            </div>
            {runningTask === task.id && (
              <div className="mt-3 flex items-center gap-2 text-[12px] text-blue-600">
                <div className="w-3 h-3 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                正在采集数据...
              </div>
            )}
          </div>
        ))}
      </div>

      {collectionTasks.length === 0 && (
        <div className="text-center py-16 bg-white rounded-[8px] border border-gray-100">
          <Download size={32} className="mx-auto mb-3 text-gray-300" />
          <p className="text-[14px] text-[#52525b] mb-1">暂无采集任务</p>
          <p className="text-[12px] text-[#52525b]">点击「新建任务」创建您的第一个采集任务</p>
        </div>
      )}

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>新建采集任务</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAdd} className="space-y-4 mt-2">
            <div>
              <label className="block text-[12px] text-[#52525b] mb-1">任务名称 *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black"
                placeholder="例如：淘宝热门商品采集"
              />
            </div>
            <div>
              <label className="block text-[12px] text-[#52525b] mb-1">API 端点 *</label>
              <input
                type="text"
                required
                value={formData.apiEndpoint}
                onChange={e => setFormData({ ...formData, apiEndpoint: e.target.value })}
                className="w-full px-3 py-2 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black"
                placeholder="https://api.example.com/v1/items"
              />
              <p className="text-[10px] text-[#52525b] mt-1">对接成熟的电商API，如淘宝开放平台、京东API等</p>
            </div>
            <div>
              <label className="block text-[12px] text-[#52525b] mb-1">目标分类 *</label>
              <select
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black"
              >
                {['艺术品', '服饰', '家居', '鞋履', '配饰', '数码'].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[12px] text-[#52525b] mb-1">执行计划</label>
              <select
                value={formData.schedule}
                onChange={e => setFormData({ ...formData, schedule: e.target.value })}
                className="w-full px-3 py-2 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black"
              >
                <option value="每小时">每小时</option>
                <option value="每天 08:00">每天 08:00</option>
                <option value="每周一 09:00">每周一 09:00</option>
                <option value="每月 1日">每月 1日</option>
              </select>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2.5 text-[12px] border border-gray-200 rounded-[4px] hover:bg-gray-50">
                取消
              </button>
              <button type="submit" className="flex-1 btn-primary text-[12px]">
                创建任务
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function SettingsPage() {
  const { siteConfig, updateSiteConfig } = useStore();
  const [form, setForm] = useState({ ...siteConfig });
  const [logoPreview, setLogoPreview] = useState(siteConfig.logo);
  const [saved, setSaved] = useState(false);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setLogoPreview(dataUrl);
      setForm(prev => ({ ...prev, logo: dataUrl }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    updateSiteConfig(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    const defaults = {
      siteTitle: 'NEXT.STORE',
      logo: '',
      companyName: 'Next Store Inc.',
      icpNumber: '',
      companyAddress: '',
      companyPhone: '',
      companyEmail: 'hello@next.store',
      tickerWords: 'SMART STORES MODERN COMMERCE DIGITAL RETAIL',
      tickerEnabled: true,
      category1Title: '精选商品',
      category1Subtitle: '为您精心挑选的设计好物',
      category2Title: '精选好物',
      category2Subtitle: '独立精选，专属推荐',
      theme: 'default' as const,
      heroSubtitle: '没有集成费用的现代电商基础设施。从商品管理到支付结算，一站式解决您的电商需求。',
      heroButtonText: '立即体验',
      heroBackgroundImages: ['/images/1.jpg', '/images/2.jpg', '/images/3.jpg', '/images/4.jpg', '/images/5.jpg', '/images/6.jpg'],
    };
    setForm(defaults);
    setLogoPreview('');
    updateSiteConfig(defaults);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-2xl space-y-6">
      {/* 网站基础设置 */}
      <div className="bg-white p-6 rounded-[8px] border border-gray-100">
        <h3 className="text-[14px] font-semibold text-black mb-4">网站基础设置</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-[12px] text-[#52525b] mb-1.5">网站标题</label>
            <input
              type="text"
              value={form.siteTitle}
              onChange={e => setForm(prev => ({ ...prev, siteTitle: e.target.value }))}
              className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
              placeholder="NEXT.STORE"
            />
            <p className="text-[10px] text-[#52525b] mt-1">显示在浏览器标签页标题和导航栏</p>
          </div>

          <div>
            <label className="block text-[12px] text-[#52525b] mb-1.5">主题风格</label>
            <select
              value={form.theme}
              onChange={e => setForm(prev => ({ ...prev, theme: e.target.value as SiteConfig['theme'] }))}
              className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors bg-white"
            >
              <option value="default">极简黑白 - 居中Hero + 视差悬浮图</option>
              <option value="editorial">杂志风 - 不对称布局 + 瀑布流错位</option>
              <option value="brutalism">粗野主义 - 粗边框 + 硬阴影 + 撞色</option>
              <option value="japanese">日式极简 - 大留白 + 圆角 + 禅意</option>
            </select>
            <p className="text-[10px] text-[#52525b] mt-1">切换前台整体配色风格</p>
          </div>

          <div>
            <label className="block text-[12px] text-[#52525b] mb-1.5">网站 Logo</label>
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 border border-gray-200 rounded-[4px] flex items-center justify-center bg-[#f4f4f5] overflow-hidden flex-shrink-0">
                {logoPreview ? (
                  <img src={logoPreview} alt="logo" className="w-full h-full object-contain" />
                ) : (
                  <span className="text-[11px] text-[#52525b]">无Logo</span>
                )}
              </div>
              <div className="flex-1">
                <label className="btn-primary text-[11px] inline-flex items-center gap-1.5 cursor-pointer px-3 py-2">
                  <Upload size={12} />
                  上传 Logo
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleLogoUpload}
                  />
                </label>
                {logoPreview && (
                  <button
                    onClick={() => { setLogoPreview(''); setForm(prev => ({ ...prev, logo: '' })); }}
                    className="ml-2 text-[11px] text-red-500 hover:text-red-600 px-2 py-2"
                  >
                    移除
                  </button>
                )}
                <p className="text-[10px] text-[#52525b] mt-1">建议尺寸 200x60，支持 PNG、JPG、SVG</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <label className="block text-[12px] text-[#52525b] mb-1.5">走马灯文字</label>
              <input
                type="text"
                value={form.tickerWords}
                onChange={e => setForm(prev => ({ ...prev, tickerWords: e.target.value }))}
                className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
                placeholder="SMART STORES MODERN COMMERCE"
                disabled={!form.tickerEnabled}
              />
              <p className="text-[10px] text-[#52525b] mt-1">用空格分隔多个单词，用于首页滚动文字条</p>
            </div>
            <label className="flex items-center gap-2 ml-4 flex-shrink-0 cursor-pointer">
              <span className="text-[12px] text-[#52525b]">显示走马灯</span>
              <div
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer ${
                  form.tickerEnabled ? 'bg-[var(--color-purple)]' : 'bg-gray-300'
                }`}
                onClick={() => setForm(prev => ({ ...prev, tickerEnabled: !prev.tickerEnabled }))}
              >
                <span
                  className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform ${
                    form.tickerEnabled ? 'translate-x-5' : 'translate-x-0.5'
                  }`}
                />
              </div>
            </label>
          </div>
        </div>
      </div>

      {/* 公司信息设置 */}
      <div className="bg-white p-6 rounded-[8px] border border-gray-100">
        <h3 className="text-[14px] font-semibold text-black mb-4">公司信息</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-[12px] text-[#52525b] mb-1.5">公司名称</label>
            <input
              type="text"
              value={form.companyName}
              onChange={e => setForm(prev => ({ ...prev, companyName: e.target.value }))}
              className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
              placeholder="Next Store Inc."
            />
            <p className="text-[10px] text-[#52525b] mt-1">显示在页脚版权信息</p>
          </div>

          <div>
            <label className="block text-[12px] text-[#52525b] mb-1.5">IPC 备案号</label>
            <input
              type="text"
              value={form.icpNumber}
              onChange={e => setForm(prev => ({ ...prev, icpNumber: e.target.value }))}
              className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
              placeholder="京ICP备XXXXXXXX号"
            />
            <p className="text-[10px] text-[#52525b] mt-1">显示在页脚底部，如: 京ICP备12345678号</p>
          </div>

          <div>
            <label className="block text-[12px] text-[#52525b] mb-1.5">公司地址</label>
            <input
              type="text"
              value={form.companyAddress}
              onChange={e => setForm(prev => ({ ...prev, companyAddress: e.target.value }))}
              className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
              placeholder="北京市朝阳区建国路88号"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] text-[#52525b] mb-1.5">联系电话</label>
              <input
                type="text"
                value={form.companyPhone}
                onChange={e => setForm(prev => ({ ...prev, companyPhone: e.target.value }))}
                className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
                placeholder="400-888-8888"
              />
            </div>
            <div>
              <label className="block text-[12px] text-[#52525b] mb-1.5">联系邮箱</label>
              <input
                type="email"
                value={form.companyEmail}
                onChange={e => setForm(prev => ({ ...prev, companyEmail: e.target.value }))}
                className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
                placeholder="hello@next.store"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Hero 区域设置 */}
      <div className="bg-white p-6 rounded-[8px] border border-gray-100">
        <h3 className="text-[14px] font-semibold text-black mb-4">Hero 区域</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-[12px] text-[#52525b] mb-1.5">副标题文字</label>
            <textarea
              rows={2}
              value={form.heroSubtitle}
              onChange={e => setForm(prev => ({ ...prev, heroSubtitle: e.target.value }))}
              className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors resize-none"
              placeholder="没有集成费用的现代电商基础设施。"
            />
          </div>
          <div>
            <label className="block text-[12px] text-[#52525b] mb-1.5">按钮文字</label>
            <input
              type="text"
              value={form.heroButtonText}
              onChange={e => setForm(prev => ({ ...prev, heroButtonText: e.target.value }))}
              className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
              placeholder="立即体验"
            />
          </div>
          <div>
            <label className="block text-[12px] text-[#52525b] mb-1.5">背景图片</label>
            <p className="text-[10px] text-[#52525b] mb-2">每行一个图片URL，支持外部链接</p>
            <textarea
              rows={4}
              value={form.heroBackgroundImages?.join('\n') || ''}
              onChange={e => {
                const lines = e.target.value.split('\n').map(s => s.trim()).filter(Boolean);
                setForm(prev => ({ ...prev, heroBackgroundImages: lines }));
              }}
              className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors resize-none font-mono"
              placeholder="/images/1.jpg&#10;https://example.com/hero.jpg"
            />
          </div>
        </div>
      </div>

      {/* 商品分类设置 */}
      <div className="bg-white p-6 rounded-[8px] border border-gray-100">
        <h3 className="text-[14px] font-semibold text-black mb-4">商品分类</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] text-[#52525b] mb-1.5">分类1标题</label>
              <input
                type="text"
                value={form.category1Title}
                onChange={e => setForm(prev => ({ ...prev, category1Title: e.target.value }))}
                className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
                placeholder="精选商品"
              />
            </div>
            <div>
              <label className="block text-[12px] text-[#52525b] mb-1.5">分类1副标题</label>
              <input
                type="text"
                value={form.category1Subtitle}
                onChange={e => setForm(prev => ({ ...prev, category1Subtitle: e.target.value }))}
                className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
                placeholder="为您精心挑选的设计好物"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] text-[#52525b] mb-1.5">分类2标题</label>
              <input
                type="text"
                value={form.category2Title}
                onChange={e => setForm(prev => ({ ...prev, category2Title: e.target.value }))}
                className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
                placeholder="精选好物"
              />
            </div>
            <div>
              <label className="block text-[12px] text-[#52525b] mb-1.5">分类2副标题</label>
              <input
                type="text"
                value={form.category2Subtitle}
                onChange={e => setForm(prev => ({ ...prev, category2Subtitle: e.target.value }))}
                className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-[4px] focus:outline-none focus:border-black transition-colors"
                placeholder="独立精选，专属推荐"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 支付设置 */}
      <div className="bg-white p-6 rounded-[8px] border border-gray-100">
        <h3 className="text-[14px] font-semibold text-black mb-4">支付设置</h3>
        <div className="space-y-3">
          {['微信支付', '支付宝', '信用卡'].map(method => (
            <div key={method} className="flex items-center justify-between py-2">
              <span className="text-[13px]">{method}</span>
              <div className="relative inline-flex h-5 w-9 items-center rounded-full bg-green-500">
                <span className="inline-block h-3.5 w-3.5 transform translate-x-5 rounded-full bg-white transition" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 数据管理 */}
      <div className="bg-white p-6 rounded-[8px] border border-gray-100">
        <h3 className="text-[14px] font-semibold text-black mb-4">数据管理</h3>
        <div className="space-y-3">
          <button className="w-full py-2.5 text-[12px] border border-gray-200 rounded-[4px] hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
            <Download size={14} />
            导出订单数据 (CSV)
          </button>
          <button className="w-full py-2.5 text-[12px] border border-gray-200 rounded-[4px] hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
            <Download size={14} />
            导出商品数据 (CSV)
          </button>
        </div>
      </div>

      <div className="flex gap-3">
        <button onClick={handleSave} className="flex-1 btn-primary text-[12px] flex items-center justify-center gap-2">
          <Check size={14} />
          {saved ? '已保存' : '保存设置'}
        </button>
        <button onClick={handleReset} className="px-6 py-2.5 text-[12px] border border-gray-200 rounded-[4px] hover:bg-gray-50 transition-colors">
          恢复默认
        </button>
      </div>
    </div>
  );
}

function ProductImport() {
  const { importProducts } = useStore();
  const [, setCsvText] = useState('');
  const [previewItems, setPreviewItems] = useState<Array<Partial<Product> & { name: string; price: number; category: string }>>([]);
  const [importedCount, setImportedCount] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [dragOver, setDragOver] = useState(false);

  const parseCSV = (text: string) => {
    const lines = text.trim().split('\n');
    if (lines.length < 2) {
      setErrors(['CSV文件格式不正确，需要包含表头和至少一行数据']);
      return;
    }

    const headers = lines[0].split(',').map(h => h.replace(/^﻿/, '').trim());

    const nameIdx = headers.findIndex(h => h.includes('商品名称'));
    const catIdx = headers.findIndex(h => h.includes('商品分类'));
    const priceIdx = headers.findIndex(h => h.includes('销售价'));
    const origPriceIdx = headers.findIndex(h => h.includes('划线价'));
    const statusIdx = headers.findIndex(h => h.includes('商品状态'));
    const stockIdx = headers.findIndex(h => h.includes('库存'));
    const salesIdx = headers.findIndex(h => h.includes('销量'));
    const descIdx = headers.findIndex(h => h.includes('促销语'));

    if (nameIdx === -1 || priceIdx === -1) {
      setErrors(['CSV必须包含"商品名称"和"销售价"列']);
      return;
    }

    const items: typeof previewItems = [];
    const errs: string[] = [];

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      const cols = line.split(',');
      if (cols.length < 2) continue;

      const name = cols[nameIdx]?.trim() || '';
      const priceStr = cols[priceIdx]?.trim() || '0';
      const price = parseFloat(priceStr);
      const category = cols[catIdx]?.trim() || '未分类';
      const originalPrice = origPriceIdx >= 0 ? parseFloat(cols[origPriceIdx]?.trim() || '0') || undefined : undefined;
      const inStock = stockIdx >= 0 ? parseInt(cols[stockIdx]?.trim() || '0') > 0 : true;
      const sales = salesIdx >= 0 ? parseInt(cols[salesIdx]?.trim() || '0') : 0;
      const description = descIdx >= 0 ? cols[descIdx]?.trim() : undefined;
      const status = statusIdx >= 0 ? cols[statusIdx]?.trim() : undefined;

      if (!name) {
        errs.push(`第 ${i + 1} 行: 商品名称为空，已跳过`);
        continue;
      }
      if (isNaN(price) || price <= 0) {
        errs.push(`第 ${i + 1} 行: "${name}" 价格无效，已跳过`);
        continue;
      }

      items.push({
        name,
        price,
        category,
        originalPrice: originalPrice && originalPrice > price ? originalPrice : undefined,
        inStock,
        sales,
        description: description || name,
        image: `/images/${(items.length % 6) + 1}.jpg`,
        features: [category, status || 'CSV导入'],
        rating: 4.5 + Math.random() * 0.5,
        source: 'collected' as const,
      });
    }

    setPreviewItems(items);
    setErrors(errs);
    if (items.length === 0) {
      errs.push('未能解析到有效商品，请检查CSV格式');
    }
    setErrors([...errs]);
  };

  const handleFileUpload = (file: File) => {
    setErrors([]);
    setPreviewItems([]);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      setCsvText(text);
      parseCSV(text);
    };
    reader.readAsText(file);
  };

  const handleConfirmImport = () => {
    if (previewItems.length === 0) return;
    const count = importProducts(previewItems);
    setImportedCount(count);
    setShowSuccess(true);
    setPreviewItems([]);
    setCsvText('');
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && file.name.endsWith('.csv')) {
      handleFileUpload(file);
    } else {
      setErrors(['请上传CSV格式的文件']);
    }
  };

  return (
    <div className="space-y-6">
      {/* 上传区域 */}
      <div
        className={`bg-white p-8 rounded-[8px] border-2 border-dashed transition-all text-center ${
          dragOver ? 'border-[var(--color-purple)] bg-purple-50/30' : 'border-gray-200'
        }`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <Upload size={40} className="mx-auto mb-3 text-gray-300" />
        <p className="text-[14px] text-[#52525b] mb-2">拖拽CSV文件到此处，或点击选择文件</p>
        <p className="text-[11px] text-[#52525b] mb-4">
          支持格式：商品名称, 商品分类, 销售价, 划线价, 库存, 销量, 商品状态
        </p>
        <label className="btn-primary inline-flex items-center gap-2 text-[12px] cursor-pointer">
          <Upload size={14} />
          选择CSV文件
          <input
            type="file"
            accept=".csv"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFileUpload(file);
              e.target.value = '';
            }}
          />
        </label>
        <div className="mt-4 flex items-center justify-center gap-4">
          <button
            onClick={async () => {
              const res = await fetch('/商品数据.csv');
              const text = await res.text();
              setCsvText(text);
              parseCSV(text);
            }}
            className="text-[12px] text-[var(--color-purple)] hover:underline flex items-center gap-1"
          >
            <FileText size={13} />
            加载示例数据
          </button>
          <button
            onClick={() => {
              const blob = new Blob([
                '\uFEFF商品名称,商品分类,销售价,划线价,库存,销量,商品状态,促销语\n示例商品A,健身器材,99.00,129.00,100,50,销售中,限时优惠\n示例商品B,热卖专区,59.00,79.00,200,30,销售中,新品上市'
              ], { type: 'text/csv;charset=utf-8;' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = '商品导入模板.csv';
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="text-[12px] text-[#52525b] hover:text-black flex items-center gap-1"
          >
            <Download size={13} />
            下载模板
          </button>
        </div>
      </div>

      {/* 错误提示 */}
      {errors.length > 0 && (
        <div className="bg-red-50 border border-red-100 rounded-[8px] p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle size={14} className="text-red-500" />
            <span className="text-[13px] font-medium text-red-600">
              解析提示 ({errors.length} 条)
            </span>
          </div>
          <div className="max-h-[120px] overflow-y-auto space-y-1">
            {errors.map((err, i) => (
              <p key={i} className="text-[11px] text-red-500">{err}</p>
            ))}
          </div>
        </div>
      )}

      {/* 导入预览 */}
      {previewItems.length > 0 && (
        <div className="bg-white rounded-[8px] border border-gray-100 overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-gray-100">
            <div>
              <h3 className="text-[14px] font-semibold text-black">
                导入预览 ({previewItems.length} 条)
              </h3>
              <p className="text-[11px] text-[#52525b] mt-0.5">确认无误后点击「确认导入」</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => { setPreviewItems([]); setCsvText(''); setErrors([]); }}
                className="px-4 py-2 text-[12px] border border-gray-200 rounded-[4px] hover:bg-gray-50 transition-colors"
              >
                清空
              </button>
              <button
                onClick={handleConfirmImport}
                className="btn-primary text-[12px] flex items-center gap-2"
              >
                <Check size={13} />
                确认导入 ({previewItems.length} 件)
              </button>
            </div>
          </div>
          <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
            <table className="w-full text-[12px]">
              <thead className="sticky top-0 bg-gray-50">
                <tr className="border-b border-gray-100">
                  <th className="text-left px-4 py-2.5 text-[11px] font-semibold text-[#52525b]">序号</th>
                  <th className="text-left px-4 py-2.5 text-[11px] font-semibold text-[#52525b]">商品名称</th>
                  <th className="text-left px-4 py-2.5 text-[11px] font-semibold text-[#52525b]">分类</th>
                  <th className="text-left px-4 py-2.5 text-[11px] font-semibold text-[#52525b]">价格</th>
                  <th className="text-left px-4 py-2.5 text-[11px] font-semibold text-[#52525b]">划线价</th>
                  <th className="text-left px-4 py-2.5 text-[11px] font-semibold text-[#52525b]">库存</th>
                  <th className="text-left px-4 py-2.5 text-[11px] font-semibold text-[#52525b]">销量</th>
                </tr>
              </thead>
              <tbody>
                {previewItems.map((item, i) => (
                  <tr key={i} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                    <td className="px-4 py-2.5 text-[#52525b]">{i + 1}</td>
                    <td className="px-4 py-2.5 font-medium max-w-[300px] truncate" title={item.name}>{item.name}</td>
                    <td className="px-4 py-2.5">
                      <span className="px-2 py-0.5 bg-gray-100 rounded-full text-[10px]">{item.category}</span>
                    </td>
                    <td className="px-4 py-2.5 font-medium">¥{item.price.toFixed(2)}</td>
                    <td className="px-4 py-2.5 text-[#52525b]">
                      {item.originalPrice ? `¥${item.originalPrice.toFixed(2)}` : '-'}
                    </td>
                    <td className="px-4 py-2.5">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${item.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {item.inStock ? '有库存' : '无库存'}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-[#52525b]">{item.sales}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 导入成功提示 */}
      {showSuccess && (
        <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Check size={24} className="text-green-600" />
                </div>
                <p className="text-center">导入成功</p>
              </DialogTitle>
            </DialogHeader>
            <p className="text-center text-[14px] text-[#52525b] mb-4">
              成功导入 <strong className="text-black">{importedCount}</strong> 件商品
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="w-full btn-primary text-[12px]"
            >
              知道了
            </button>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

export default function Admin() {
  const navigate = useNavigate();
  const { currentUser, logout } = useStore();
  const [activeTab, setActiveTab] = useState(() => {
    return sessionStorage.getItem('adminTab') || 'dashboard';
  });
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    if (!currentUser?.isAdmin) {
      const timer = setTimeout(() => {
        if (!currentUser?.isAdmin) {
          navigate('/login', { state: { from: '/admin' } });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    sessionStorage.setItem('adminTab', activeTab);
  }, [activeTab]);

  if (!currentUser?.isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f4f4f5]">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-black border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[14px] text-[#52525b]">验证权限中...</p>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'products': return <ProductManagement />;
      case 'orders': return <OrderManagement />;
      case 'collection': return <CollectionManagement />;
      case 'import': return <ProductImport />;
      case 'users': return <UserManagement />;
      case 'settings': return <SettingsPage />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen flex bg-[#f4f4f5]" style={{ backgroundColor: '#f4f4f5', color: '#000' }}>
      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen z-40 transition-all duration-300 ${
          sidebarOpen ? 'w-[240px] translate-x-0' : 'w-0 -translate-x-full lg:w-[60px] lg:translate-x-0'
        } overflow-hidden`}
        style={{ backgroundColor: 'var(--color-footer)' }}
      >
        <div className="h-full flex flex-col p-4" style={{ width: 240 }}>
          <div className="flex items-center justify-between mb-8 px-2">
            <Link to="/" className="text-[15px] font-semibold text-white tracking-tight">
              NEXT.STORE
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 hover:bg-white/10 rounded-full"
            >
              <X size={16} className="text-white" />
            </button>
          </div>

          <nav className="flex-1 space-y-1">
            {sidebarItems.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-[6px] text-[13px] transition-all ${
                    activeTab === item.id
                      ? 'bg-[var(--color-purple)] text-white'
                      : 'text-white/60 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon size={16} />
                  <span className="whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-white/10">
            <div className="flex items-center gap-3 px-3 py-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-[var(--color-purple)] flex items-center justify-center text-[12px] font-medium text-white">
                {currentUser.name[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] text-white font-medium truncate">{currentUser.name}</p>
                <p className="text-[10px] text-white/50 truncate">{currentUser.email}</p>
              </div>
            </div>
            <button
              onClick={() => { logout(); navigate('/'); }}
              className="w-full flex items-center gap-3 px-3 py-2 text-[12px] text-white/50 hover:text-white hover:bg-white/10 rounded-[6px] transition-all"
            >
              <LogOut size={15} />
              退出登录
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0" style={{ backgroundColor: '#f4f4f5', color: '#000' }}>
        <header className="sticky top-0 z-20 bg-white border-b border-gray-100 px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            {sidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
          </button>
          <h2 className="text-[16px] font-semibold text-black">
            {sidebarItems.find(i => i.id === activeTab)?.label}
          </h2>
          <div className="ml-auto flex items-center gap-3">
            <span className="text-[12px] text-[#52525b]">{currentUser.name}</span>
            <Link to="/" className="text-[12px] text-[var(--color-purple)] hover:underline">
              返回前台
            </Link>
          </div>
        </header>

        <main className="p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
