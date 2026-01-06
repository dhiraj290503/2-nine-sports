import React, { useMemo } from 'react';

const MyOrders = () => {
  const orders = useMemo(() => {
    try {
      const raw = localStorage.getItem('orders');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.reverse() : [];
    } catch {
      return [];
    }
  }, []);

  if (!orders.length) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">No Orders Yet</h2>
        <p className="text-gray-500">Your recent purchases will appear here.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-emerald-900 mb-8">My Orders</h1>
      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.orderId} className="bg-white rounded-xl shadow-md border border-amber-400/20 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <div>
                <div className="text-sm text-gray-500">Order ID</div>
                <div className="text-lg font-bold text-gray-900">{order.orderId}</div>
              </div>
              <div>
                <div className="text-sm text-gray-500">Date</div>
                <div className="text-lg font-bold text-gray-900">
                  {new Date(order.date).toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-500">Total</div>
                <div className="text-lg font-bold text-emerald-900">
                  <span className="text-amber-500">₹</span>{Number(order.total).toLocaleString('en-IN')}
                </div>
              </div>
            </div>
            <div className="px-6 py-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="h-16 w-16 rounded-lg object-cover" />
                    <div>
                      <div className="font-medium text-gray-900">{item.name}</div>
                      <div className="text-sm text-gray-600">
                        Qty: {item.quantity} • ₹{item.price.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;
