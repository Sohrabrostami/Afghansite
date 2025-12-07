// Utility برای فراخوانی API
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const api = {
  // Products
  async getProducts() {
    const res = await fetch(`${API_URL}/api/products`);
    if (!res.ok) throw new Error('خطا در دریافت محصولات');
    return res.json();
  },

  async createProduct(productData) {
    const res = await fetch(`${API_URL}/api/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData),
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || 'خطا در ثبت محصول');
    }
    return res.json();
  },

  // Orders
  async createOrder(orderData) {
    const res = await fetch(`${API_URL}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || 'خطا در ثبت سفارش');
    }
    return res.json();
  },

  async getOrders() {
    const res = await fetch(`${API_URL}/api/orders`);
    if (!res.ok) throw new Error('خطا در دریافت سفارشات');
    return res.json();
  },

  async confirmOrder(orderId, role) {
    const res = await fetch(`${API_URL}/api/orders/${orderId}/confirm`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role }),
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || 'خطا در تایید سفارش');
    }
    return res.json();
  },
};

