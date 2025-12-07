import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import { api } from "../utils/api";
import "./Home.css";

const categories = [
  { name: "محصولات پرفروش", icon: "🔥", image: "https://images.unsplash.com/photo-1513708929605-6dd0e1b08148?w=400&h=300&fit=crop" },
  { name: "جدیدترین‌ها", icon: "✨", image: "https://images.unsplash.com/photo-1514996937319-344454492b37?w=400&h=300&fit=crop" },
  { name: "پکیج‌های افغان بیوتی", icon: "🎁", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop" },
  { name: "تخفیف‌های ویژه", icon: "💸", image: "https://images.unsplash.com/photo-1526498460520-4c246339dccb?w=400&h=300&fit=crop" },
];

const featuredProducts = [
  {
    id: 1,
    title: "کرم ضد آفتاب SPF 50+",
    description: "محافظت کامل در برابر اشعه‌های مضر خورشید",
    badge: "پرفروش‌ترین",
    price: "۱,۲۰۰",
    priceNumber: 1200,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    title: "سرم ویتامین C",
    description: "روشن‌کننده و درخشان‌کننده پوست",
    badge: "جدید",
    price: "۱,۵۵۰",
    priceNumber: 1550,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    title: "ماسک صورت آلوئه ورا",
    description: "آبرسانی عمیق و تسکین‌دهنده پوست",
    badge: "محبوب",
    price: "۱,۴۰۰",
    priceNumber: 1400,
    image: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    title: "کرم شب ضد پیری",
    description: "تجدید سلول‌های پوست و کاهش چین و چروک",
    badge: "ویژه",
    price: "۲,۰۰۰",
    priceNumber: 2000,
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=400&fit=crop",
  },
  {
    id: 5,
    title: "تونر روشن کننده",
    description: "پاکسازی عمیق و روشن‌کننده پوست",
    badge: "پرفروش‌ترین",
    price: "۱,۸۰۰",
    priceNumber: 1800,
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400&h=400&fit=crop",
  },
  {
    id: 6,
    title: "کرم دور چشم",
    description: "کاهش پف و تیرگی دور چشم",
    badge: "جدید",
    price: "۱,۹۰۰",
    priceNumber: 1900,
    image: "https://images.unsplash.com/photo-1631214557147-bc8fd36aaf48?w=400&h=400&fit=crop",
  },
];

const brandHighlights = [
  {
    title: "تجربه خرید مطمئن",
    icon: "🛡️",
    description: "پرداخت امن، پیگیری سفارش و پشتیبانی همراه شما در تمام مراحل خرید از افغان بیوتی.",
  },
  {
    title: "تحویل در سراسر افغانستان",
    icon: "🚚",
    description: "ارسال سفارش‌ها به بیشتر شهرهای افغانستان با زمان‌بندی شفاف و قابل پیگیری.",
  },
  {
    title: "انتخاب هوشمندانه محصولات",
    icon: "🎯",
    description: "محصولات منتخب و تست‌شده تا با خیال راحت برای خود و خانواده‌تان خرید کنید.",
  },
  {
    title: "پیشنهادهای شخصی‌سازی‌شده",
    icon: "💡",
    description: "بر اساس علایق و خریدهای شما، بهترین پیشنهادها را در صفحه اصلی می‌بینید.",
  },
];

const stats = [
  { label: "سفارش موفق ثبت‌شده", value: "۱,۲۰۰+", icon: "🛍️" },
  { label: "مشتری فعال", value: "۸۵۰+", icon: "👥" },
  { label: "محصول فعال در افغان بیوتی", value: "۲۰۰+", icon: "📦" },
  { label: "رضایت مشتریان", value: "۹۴%", icon: "⭐" },
];

export default function Home() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [sliderIndex, setSliderIndex] = useState(0);

  useEffect(() => {
    // Load products from API
    const loadProducts = async () => {
      try {
        const apiProducts = await api.getProducts();
        if (apiProducts && apiProducts.length > 0) {
          // تبدیل فرمت API به فرمت مورد نیاز فرانت
          const formatted = apiProducts
            .filter(p => p.published !== false)
            .slice(0, 8)
            .map(p => ({
              id: p._id,
              title: p.name,
              name: p.name,
              description: p.description || '',
              price: new Intl.NumberFormat('fa-IR').format(p.priceAfn || 0),
              priceNumber: p.priceAfn || 0,
              image: p.image || 'https://via.placeholder.com/400',
              badge: p.badge || '',
            }));
          setProducts(formatted);
        } else {
          // Fallback به محصولات پیش‌فرض
          setProducts(featuredProducts);
        }
      } catch (error) {
        console.error('Error loading products:', error);
        // Fallback به محصولات پیش‌فرض در صورت خطا
        setProducts(featuredProducts);
      }
    };
    loadProducts();
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
    alert('محصول به سبد خرید اضافه شد!');
  };

  return (
    <div className="home">
      {/* Hero Slider Section */}
      <section className="hero-slider">
        <div className="slider-container">
          <div className="slider-track" style={{ transform: `translateX(-${sliderIndex * 100}%)` }}>
            {featuredProducts.slice(0, 3).map((product, index) => (
              <div key={index} className="slide">
                <div className="slide-content">
                  <div className="slide-text">
                    <h1 className="slide-title">افغان بیوتی</h1>
                    <h2 className="slide-subtitle">هر چیزی که برای یک روز خوب لازم داری</h2>
                    <p className="slide-description">
                      از محصولات روزمره تا انتخاب‌های ویژه؛ در افغان بیوتی می‌توانی به‌سادگی
                      سفارش بدهی و درب منزل در سراسر افغانستان تحویل بگیری.
                    </p>
                    <div className="slide-price">
                      شروع قیمت‌ها از {featuredProducts[0].price} افغانی
                    </div>
                    <div className="slide-actions">
                      <Link to="/فروشگاه" className="btn btn-primary btn-large">
                        مشاهده محصولات
                      </Link>
                      <button 
                        onClick={() => handleAddToCart(product)}
                        className="btn btn-outline btn-large"
                      >
                        افزودن به سبد
                      </button>
                    </div>
                  </div>
                  <div className="slide-image">
                    <img src={product.image} alt={product.title} />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="slider-controls">
            <button 
              className="slider-btn prev"
              onClick={() => setSliderIndex((prev) => (prev === 0 ? 2 : prev - 1))}
            >
              ‹
            </button>
            <button 
              className="slider-btn next"
              onClick={() => setSliderIndex((prev) => (prev === 2 ? 0 : prev + 1))}
            >
              ›
            </button>
          </div>
          <div className="slider-dots">
            {[0, 1, 2].map((index) => (
              <button
                key={index}
                className={`dot ${sliderIndex === index ? 'active' : ''}`}
                onClick={() => setSliderIndex(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">چه چیزی در افغان بیوتی پیدا می‌کنید؟</h2>
          <div className="categories-grid">
            {categories.map((category, index) => (
              <Link to="/فروشگاه" key={index} className="category-card">
                <div className="category-image">
                  <img src={category.image} alt={category.name} />
                  <div className="category-overlay"></div>
                </div>
                <div className="category-content">
                  <span className="category-icon">{category.icon}</span>
                  <h3>{category.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((item, index) => (
              <div className="stat-card" key={index}>
                <span className="stat-icon">{item.icon}</span>
                <h3>{item.value}</h3>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-label">گزیده افغان بیوتی</p>
              <h2 className="section-title">محصولات منتخب برای شروع خرید</h2>
            </div>
            <Link to="/فروشگاه" className="view-all-btn">
              مشاهده همه
            </Link>
          </div>
          <div className="products-grid">
            {products.slice(0, 6).map((product) => (
              <article className="product-card" key={product.id}>
                {product.badge && <div className="product-badge">{product.badge}</div>}
                <Link to="/فروشگاه" className="product-image-link">
                  <div className="product-image">
                    <img src={product.image || 'https://via.placeholder.com/400'} alt={product.title || product.name} />
                    <div className="product-overlay">
                      <button 
                        className="btn-quick-add"
                        onClick={(e) => {
                          e.preventDefault();
                          handleAddToCart(product);
                        }}
                      >
                        افزودن به سبد
                      </button>
                    </div>
                  </div>
                </Link>
                <div className="product-info">
                  <h3>{product.title || product.name}</h3>
                  <p>{product.description}</p>
                  <div className="product-footer">
                    <span className="product-price">{(product.price || '0').replace(/,/g, '')} افغانی</span>
                    <button 
                      className="btn-add-cart"
                      onClick={() => handleAddToCart(product)}
                    >
                      <span>+</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            {brandHighlights.map((item, index) => (
              <div className="feature-card" key={index}>
                <span className="feature-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
