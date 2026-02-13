import Link from "next/link";
import { products, orders, categories } from "@/lib/data";

export default function AdminDashboard() {
  // Calculate statistics
  const totalProducts = products.length;
  const totalCategories = categories.length;
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(order => order.status === "pending").length;
  const processingOrders = orders.filter(order => order.status === "processing").length;
  const deliveredOrders = orders.filter(order => order.status === "delivered").length;
  const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
  const outOfStock = products.filter(product => !product.inStock).length;

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Header */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              <span className="multicolor-text">Admin Dashboard</span>
            </h1>
            <p className="text-gray-400">Welcome back, Hafiz Sajid</p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/admin/login"
              className="px-4 py-2 rounded-lg glass-effect text-gray-300 hover:text-white transition-colors duration-300"
            >
              ← Back to Login
            </Link>
            <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:shadow-lg transition-all duration-300">
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Total Products */}
          <div className="glass-effect rounded-2xl p-6 transform transition-all duration-500 hover:scale-105">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">🌿</div>
              <span className="text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-400">+12%</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{totalProducts}</h3>
            <p className="text-gray-400 text-sm">Total Products</p>
            <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full w-3/4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full" />
            </div>
          </div>

          {/* Total Orders */}
          <div className="glass-effect rounded-2xl p-6 transform transition-all duration-500 hover:scale-105">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">📦</div>
              <span className="text-xs px-2 py-1 rounded-full bg-blue-500/20 text-blue-400">+8%</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{totalOrders}</h3>
            <p className="text-gray-400 text-sm">Total Orders</p>
            <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full w-1/2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" />
            </div>
          </div>

          {/* Total Revenue */}
          <div className="glass-effect rounded-2xl p-6 transform transition-all duration-500 hover:scale-105">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">💰</div>
              <span className="text-xs px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-400">+23%</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">${totalRevenue.toFixed(2)}</h3>
            <p className="text-gray-400 text-sm">Total Revenue</p>
            <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full w-2/3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full" />
            </div>
          </div>

          {/* Categories */}
          <div className="glass-effect rounded-2xl p-6 transform transition-all duration-500 hover:scale-105">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">📑</div>
              <span className="text-xs px-2 py-1 rounded-full bg-purple-500/20 text-purple-400">+2</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{totalCategories}</h3>
            <p className="text-gray-400 text-sm">Categories</p>
            <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full w-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Order Statistics */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-8">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="glass-effect rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-yellow-400 mb-1">{pendingOrders}</div>
            <p className="text-xs text-gray-400">Pending</p>
          </div>
          <div className="glass-effect rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-blue-400 mb-1">{processingOrders}</div>
            <p className="text-xs text-gray-400">Processing</p>
          </div>
          <div className="glass-effect rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-green-400 mb-1">{deliveredOrders}</div>
            <p className="text-xs text-gray-400">Delivered</p>
          </div>
          <div className="glass-effect rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-red-400 mb-1">{outOfStock}</div>
            <p className="text-xs text-gray-400">Out of Stock</p>
          </div>
          <div className="glass-effect rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-purple-400 mb-1">{totalCategories}</div>
            <p className="text-xs text-gray-400">Categories</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: "➕", label: "Add Product", color: "from-pink-500 to-purple-500" },
            { icon: "📝", label: "Manage Orders", color: "from-blue-500 to-cyan-500" },
            { icon: "🏷️", label: "Add Category", color: "from-yellow-500 to-orange-500" },
            { icon: "👥", label: "View Users", color: "from-green-500 to-teal-500" }
          ].map((action, index) => (
            <button
              key={index}
              className={`group relative p-6 rounded-2xl overflow-hidden transition-all duration-500 hover:scale-105`}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${action.color} opacity-20 group-hover:opacity-30 transition-opacity duration-300`} />
              <div className="relative z-10 text-center">
                <div className="text-3xl mb-2">{action.icon}</div>
                <p className="text-white font-semibold">{action.label}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-white">Recent Orders</h2>
          <Link href="/admin/orders" className="text-sm text-purple-400 hover:text-purple-300 transition-colors duration-300">
            View All →
          </Link>
        </div>
        
        <div className="glass-effect rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Order ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Customer</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Amount</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-white/5 hover:bg-white/5 transition-colors duration-300">
                    <td className="px-6 py-4 text-sm text-white">#{order.id}</td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm text-white">{order.customerName}</p>
                        <p className="text-xs text-gray-400">{order.customerEmail}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-white">${order.totalAmount.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold
                        ${order.status === 'delivered' ? 'bg-green-500/20 text-green-400' : ''}
                        ${order.status === 'processing' ? 'bg-blue-500/20 text-blue-400' : ''}
                        ${order.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : ''}
                        ${order.status === 'shipped' ? 'bg-purple-500/20 text-purple-400' : ''}
                        ${order.status === 'cancelled' ? 'bg-red-500/20 text-red-400' : ''}
                      `}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400">{order.orderDate}</td>
                    <td className="px-6 py-4">
                      <button className="text-sm text-purple-400 hover:text-purple-300 transition-colors duration-300">
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Products Overview */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-white">Products Overview</h2>
          <Link href="/admin/products" className="text-sm text-purple-400 hover:text-purple-300 transition-colors duration-300">
            Manage Products →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.slice(0, 4).map((product) => (
            <div key={product.id} className="glass-effect rounded-xl p-4 flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold mb-1">{product.name}</h3>
                <p className="text-sm text-gray-400 mb-2">${product.price.toFixed(2)}</p>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    product.inStock 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-red-500/20 text-red-400'
                  }`}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                  <span className="text-xs text-gray-400">Rating: {product.rating} ★</span>
                </div>
              </div>
              <button className="px-3 py-1 rounded-lg bg-white/5 text-sm text-gray-300 hover:bg-white/10 transition-colors duration-300">
                Edit
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-8">
        <h2 className="text-xl font-semibold text-white mb-4">Recent Activity</h2>
        <div className="glass-effect rounded-2xl p-6">
          <div className="space-y-4">
            {[
              { action: "New order received", time: "5 minutes ago", icon: "🛒" },
              { action: "Product added: Organic Turmeric", time: "1 hour ago", icon: "🌿" },
              { action: "Order #1002 status updated", time: "3 hours ago", icon: "📦" },
              { action: "New customer registered", time: "5 hours ago", icon: "👤" },
              { action: "Stock updated for Mint Leaves", time: "1 day ago", icon: "📊" }
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-4 py-3 border-b border-white/5 last:border-0">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center">
                  <span>{activity.icon}</span>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm">{activity.action}</p>
                  <p className="text-xs text-gray-400">{activity.time}</p>
                </div>
                <button className="text-xs text-purple-400 hover:text-purple-300 transition-colors duration-300">
                  Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}