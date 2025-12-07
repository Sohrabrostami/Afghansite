import { useState, useEffect } from 'react';
import { useAdmin } from '../Context/AdminContext';
import AdminLogin from '../Components/AdminLogin';
import { api } from '../utils/api';
import './Orders.css';

export default function Orders() {
  const { isAdmin } = useAdmin();
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('all'); // all, pending, customer_confirmed, admin_confirmed, completed

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const apiOrders = await api.getOrders();
      // تبدیل فرمت API به فرمت مورد نیاز فرانت
      const formatted = apiOrders.map(o => ({
        id: o._id,
        customerName: o.customerName,
        customerPhone: o.customerPhone,
        customerAddress: o.customerAddress,
        items: o.items || [],
        subtotal: o.subtotal || 0,
        shipping: o.shipping || 0,
        total: o.total || 0,
        paymentProof: o.paymentProof || '',
        status: o.status || 'pending',
        customerConfirmed: o.customerConfirmed || false,
        adminConfirmed: o.adminConfirmed || false,
        createdAt: o.createdAt ? new Date(o.createdAt).toLocaleString('fa-IR') : '',
        customerConfirmedAt: o.customerConfirmedAt || null,
        adminConfirmedAt: o.adminConfirmedAt || null,
      }));
      setOrders(formatted);
    } catch (error) {
      console.error('Error loading orders:', error);
    }
  };

  const confirmOrder = async (orderId) => {
    if (!confirm('آیا مطمئنید که این سفارش تایید شود؟')) return;

    try {
      await api.confirmOrder(orderId, 'admin');
      alert('سفارش تایید شد!');
      // بارگذاری مجدد لیست سفارش‌ها
      loadOrders();
    } catch (err) {
      alert(err.message || 'خطا در تایید سفارش. لطفاً دوباره تلاش کنید.');
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fa-IR').format(price);
  };

  const getStatusLabel = (status) => {
    const labels = {
      pending: 'در انتظار پرداخت',
      customer_confirmed: 'تایید شده توسط مشتری',
      admin_confirmed: 'تایید شده توسط ادمین',
      completed: 'تکمیل شده',
    };
    return labels[status] || status;
  };

  const getStatusClass = (status) => {
    const classes = {
      pending: 'status-pending',
      customer_confirmed: 'status-customer',
      admin_confirmed: 'status-admin',
      completed: 'status-completed',
    };
    return classes[status] || '';
  };

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(order => {
        if (filter === 'pending') return order.status === 'pending';
        if (filter === 'customer_confirmed') return order.status === 'customer_confirmed';
        if (filter === 'admin_confirmed') return order.status === 'admin_confirmed';
        if (filter === 'completed') return order.status === 'completed';
        return true;
      });

  if (!isAdmin) {
    return (
      <div className="orders-page">
        <AdminLogin />
      </div>
    );
  }

  return (
    <div className="orders-page">
      <AdminLogin />
      <div className="orders-container">
        <header className="orders-header">
          <h1>مدیریت سفارشات</h1>
          <div className="filter-buttons">
            <button
              className={filter === 'all' ? 'active' : ''}
              onClick={() => setFilter('all')}
            >
              همه
            </button>
            <button
              className={filter === 'pending' ? 'active' : ''}
              onClick={() => setFilter('pending')}
            >
              در انتظار پرداخت
            </button>
            <button
              className={filter === 'customer_confirmed' ? 'active' : ''}
              onClick={() => setFilter('customer_confirmed')}
            >
              تایید مشتری
            </button>
            <button
              className={filter === 'admin_confirmed' ? 'active' : ''}
              onClick={() => setFilter('admin_confirmed')}
            >
              تایید ادمین
            </button>
            <button
              className={filter === 'completed' ? 'active' : ''}
              onClick={() => setFilter('completed')}
            >
              تکمیل شده
            </button>
          </div>
        </header>

        {filteredOrders.length === 0 ? (
          <div className="empty-orders">
            <p>هیچ سفارشی یافت نشد</p>
          </div>
        ) : (
          <div className="orders-list">
            {filteredOrders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <div>
                    <h3>سفارش #{order.id.substring(0, 8)}</h3>
                    <p className="order-date">{order.createdAt}</p>
                  </div>
                  <span className={`status-badge ${getStatusClass(order.status)}`}>
                    {getStatusLabel(order.status)}
                  </span>
                </div>

                <div className="order-details">
                  <div className="detail-section">
                    <h4>اطلاعات مشتری</h4>
                    <p><strong>نام:</strong> {order.customerName}</p>
                    <p><strong>شماره تماس:</strong> {order.customerPhone}</p>
                    <p><strong>آدرس:</strong> {order.customerAddress}</p>
                  </div>

                  <div className="detail-section">
                    <h4>محصولات</h4>
                    <div className="order-items">
                      {order.items.map((item, index) => (
                        <div key={index} className="order-item">
                          <span>{item.name} × {item.quantity}</span>
                          <span>{formatPrice((item.priceAfn || item.priceNumber || item.price || 0) * item.quantity)} افغانی</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="detail-section">
                    <h4>خلاصه قیمت</h4>
                    <div className="price-summary">
                      <div className="price-row">
                        <span>جمع جزء:</span>
                        <span>{formatPrice(order.subtotal)} افغانی</span>
                      </div>
                      <div className="price-row">
                        <span>ارسال:</span>
                        <span>{formatPrice(order.shipping)} افغانی</span>
                      </div>
                      <div className="price-row total">
                        <span>جمع کل:</span>
                        <span>{formatPrice(order.total)} افغانی</span>
                      </div>
                    </div>
                  </div>

                  {order.paymentProof && (
                    <div className="detail-section">
                      <h4>رسید پرداخت</h4>
                      <div className="payment-proof">
                        <img src={order.paymentProof} alt="Payment proof" />
                      </div>
                    </div>
                  )}

                  {order.customerConfirmed && (
                    <div className="detail-section">
                      <p className="confirmation-info">
                        ✓ مشتری در تاریخ {order.customerConfirmedAt} پرداخت را تایید کرده است
                      </p>
                    </div>
                  )}

                  {order.adminConfirmed && (
                    <div className="detail-section">
                      <p className="confirmation-info">
                        ✓ ادمین در تاریخ {order.adminConfirmedAt} سفارش را تایید کرده است
                      </p>
                    </div>
                  )}
                </div>

                {order.status === 'customer_confirmed' && (
                  <div className="order-actions">
                    <button
                      onClick={() => confirmOrder(order.id)}
                      className="btn btn-primary"
                    >
                      تایید و تکمیل سفارش
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

