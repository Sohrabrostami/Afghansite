import { Link } from 'react-router-dom';
import { useCart } from '../Context/CartContext';
import './Cart.css';

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal } = useCart();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fa-IR').format(price);
  };

  const getItemPrice = (item) => {
    if (typeof item.price === 'string') {
      return parseInt(item.price.replace(/,/g, '')) || 0;
    }
    return item.price || item.priceNumber || 0;
  };

  const subtotal = getCartTotal();
  const shipping = 50; // 50 افغانی
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-cart">
          <h1>سبد خرید شما خالی است</h1>
          <p>محصولاتی را به سبد خرید خود اضافه کنید</p>
          <Link to="/فروشگاه" className="btn btn-primary">
            بازگشت به فروشگاه
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>سبد خرید</h1>
      
      <div className="cart-content">
        <div className="cart-items">
          {cartItems.map(item => {
            const itemPrice = getItemPrice(item);
            return (
              <article key={item.id} className="cart-item">
                <div className="item-image">
                  <img src={item.image || 'https://via.placeholder.com/200'} alt={item.name} />
                </div>
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="item-price">{formatPrice(itemPrice)} افغانی</p>
                </div>
                <div className="item-quantity">
                  <button 
                    className="qty-btn" 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button 
                    className="qty-btn" 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <div className="item-total">
                  <span>{formatPrice(itemPrice * item.quantity)} افغانی</span>
                </div>
                <button 
                  className="remove-btn" 
                  onClick={() => removeFromCart(item.id)}
                  title="حذف"
                >
                  ×
                </button>
              </article>
            );
          })}
        </div>

        <aside className="cart-summary">
          <div className="summary-card">
            <h2>خلاصه سفارش</h2>
            <div className="summary-row">
              <span>جمع جزء:</span>
              <span>{formatPrice(subtotal)} افغانی</span>
            </div>
            <div className="summary-row">
              <span>ارسال:</span>
              <span>{formatPrice(shipping)} افغانی</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row total">
              <span>جمع کل:</span>
              <span>{formatPrice(total)} افغانی</span>
            </div>
            <Link to="/پرداخت" className="btn btn-primary checkout-btn" style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}>
              ادامه به پرداخت
            </Link>
            <Link to="/فروشگاه" className="continue-shopping">
              ← ادامه خرید
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

