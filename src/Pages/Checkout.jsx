import { useState } from 'react';
import { useCart } from '../Context/CartContext';
import { useAdmin } from '../Context/AdminContext';
import { api } from '../utils/api';
import './Checkout.css';

const MOBILE_NUMBER = '0795677205';

export default function Checkout() {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { isAdmin } = useAdmin();
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [paymentProof, setPaymentProof] = useState('');
  const [showPayment, setShowPayment] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const subtotal = getCartTotal();
  const shipping = 50; // 50 افغانی
  const total = subtotal + shipping;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fa-IR').format(price);
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      alert('لطفاً تمام فیلدها را پر کنید');
      return;
    }
    setShowPayment(true);
  };

  const handlePaymentSubmit = async () => {
    if (!paymentProof.trim()) {
      alert('لطفاً عکس رسید پرداخت را آپلود کنید');
      return;
    }

    try {
      // تبدیل آیتم‌های سبد خرید به فرمت API
      const orderItems = cartItems.map(item => ({
        name: item.name,
        quantity: item.quantity,
        priceAfn: item.priceNumber || item.price || 0,
        image: item.image || '',
      }));

      const orderData = {
        customerName,
        customerPhone,
        customerAddress,
        items: orderItems,
        subtotal,
        shipping,
        total,
        paymentProof,
        status: 'pending',
        customerConfirmed: false,
        adminConfirmed: false,
      };

      // ارسال به API
      const result = await api.createOrder(orderData);
      setOrderId(result.id);
      clearCart();
    } catch (err) {
      alert(err.message || 'خطا در ثبت سفارش. لطفاً دوباره تلاش کنید.');
    }
  };

  if (orderId) {
    return (
      <div className="checkout-page">
        <div className="order-success">
          <div className="success-icon">✓</div>
          <h1>سفارش شما ثبت شد!</h1>
          <p>شماره سفارش: {orderId.substring(0, 8)}</p>
          <p className="success-message">
            لطفاً رسید پرداخت خود را به شماره <strong>{MOBILE_NUMBER}</strong> ارسال کرده و سپس دکمه "تایید پرداخت" را بزنید.
          </p>
          <div className="payment-info-box">
            <h3>اطلاعات پرداخت</h3>
            <p><strong>شماره کارت موبایل:</strong> {MOBILE_NUMBER}</p>
            <p><strong>مبلغ قابل پرداخت:</strong> {formatPrice(total)} افغانی</p>
          </div>
          <div className="action-buttons">
            <button 
              className="btn btn-primary"
              onClick={async () => {
                try {
                  await api.confirmOrder(orderId, 'customer');
                  alert('تایید پرداخت شما ثبت شد. منتظر تایید ادمین بمانید.');
                } catch (err) {
                  alert(err.message || 'خطا در تایید پرداخت. لطفاً دوباره تلاش کنید.');
                }
              }}
            >
              تایید پرداخت
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!showPayment) {
    return (
      <div className="checkout-page">
        <h1>تکمیل سفارش</h1>
        <div className="checkout-content">
          <form onSubmit={handleCheckout} className="checkout-form">
            <h2>اطلاعات مشتری</h2>
            <div className="form-group">
              <label>نام و نام خانوادگی *</label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
                placeholder="نام کامل خود را وارد کنید"
              />
            </div>
            <div className="form-group">
              <label>شماره تماس *</label>
              <input
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                required
                placeholder="0791234567"
              />
            </div>
            <div className="form-group">
              <label>آدرس تحویل *</label>
              <textarea
                value={customerAddress}
                onChange={(e) => setCustomerAddress(e.target.value)}
                required
                rows="4"
                placeholder="آدرس کامل تحویل سفارش"
              />
            </div>
            <button type="submit" className="btn btn-primary btn-large">
              ادامه به پرداخت
            </button>
          </form>

          <div className="order-summary">
            <h2>خلاصه سفارش</h2>
            <div className="summary-items">
              {cartItems.map(item => (
                <div key={item.id} className="summary-item">
                  <span>{item.name} × {item.quantity}</span>
                  <span>
                    {formatPrice((item.priceNumber || item.price || 0) * item.quantity)} افغانی
                  </span>
                </div>
              ))}
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row">
              <span>جمع جزء:</span>
              <span>{formatPrice(subtotal)} افغانی</span>
            </div>
            <div className="summary-row">
              <span>ارسال:</span>
              <span>{formatPrice(shipping)} افغانی</span>
            </div>
            <div className="summary-row total">
              <span>جمع کل:</span>
              <span>{formatPrice(total)} افغانی</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>پرداخت</h1>
      <div className="payment-section">
        <div className="payment-instructions">
          <h2>روش پرداخت</h2>
          <div className="payment-info-card">
            <h3>پرداخت از طریق کارت موبایل</h3>
            <div className="payment-details">
              <p><strong>شماره کارت موبایل:</strong></p>
              <p className="mobile-number">{MOBILE_NUMBER}</p>
              <p><strong>مبلغ قابل پرداخت:</strong></p>
              <p className="total-amount">{formatPrice(total)} افغانی</p>
            </div>
            <div className="instructions-list">
              <p><strong>مراحل پرداخت:</strong></p>
              <ol>
                <li>مبلغ {formatPrice(total)} افغانی را به شماره {MOBILE_NUMBER} ارسال کنید</li>
                <li>رسید پرداخت را ذخیره یا عکس بگیرید</li>
                <li>عکس رسید را در زیر آپلود کنید</li>
                <li>سپس دکمه "تایید سفارش" را بزنید</li>
              </ol>
            </div>
          </div>
        </div>

        <div className="payment-proof-section">
          <h2>آپلود رسید پرداخت</h2>
          <div className="proof-upload">
            {paymentProof ? (
              <div className="proof-preview">
                <img src={paymentProof} alt="Payment proof" />
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setPaymentProof('')}
                >
                  تغییر عکس
                </button>
              </div>
            ) : (
              <div className="upload-area">
                <input
                  type="file"
                  accept="image/*"
                  id="payment-proof"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (event) => {
                        setPaymentProof(event.target.result);
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                  style={{ display: 'none' }}
                />
                <label htmlFor="payment-proof" className="upload-label">
                  <span>+</span>
                  <p>عکس رسید پرداخت را اینجا بکشید یا کلیک کنید</p>
                </label>
              </div>
            )}
          </div>
          <button
            onClick={handlePaymentSubmit}
            className="btn btn-primary btn-large"
            disabled={!paymentProof}
          >
            تایید سفارش
          </button>
          <button
            onClick={() => setShowPayment(false)}
            className="btn btn-secondary"
          >
            بازگشت
          </button>
        </div>
      </div>
    </div>
  );
}

