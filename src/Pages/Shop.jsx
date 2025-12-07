import { useState, useEffect } from 'react';
import { useCart } from '../Context/CartContext';
import { useAdmin } from '../Context/AdminContext';
import { Link } from 'react-router-dom';
import { api } from '../utils/api';
import './Shop.css';

const defaultProducts = [
  {
    id: 1,
    name: "لامپ هوشمند محیطی",
    description: "نورپردازی تطبیقی با طیف گرم تا سرد و کنترل از طریق اپلیکیشن",
    price: "۱,۲۰۰",
    priceNumber: 1200,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400",
    badge: "پرفروش‌ترین",
    category: "نورپردازی",
    published: true
  },
  {
    id: 2,
    name: "ست میز مینیمال",
    description: "ملزومات انتخابی برای فضای خلاقانه بدون شلوغی",
    price: "۱,۵۵۰",
    priceNumber: 1550,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
    badge: "ست استارتر",
    category: "مبلمان",
    published: true
  },
  {
    id: 3,
    name: "صوتی سلامتی",
    description: "تجربه صوتی غوطه‌ور برای روزهای کاری آرام‌تر",
    price: "۱,۸۰۰",
    priceNumber: 1800,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    badge: "جدید",
    category: "الکترونیک",
    published: true
  },
  {
    id: 4,
    name: "کوله‌پشتی هیبریدی",
    description: "ضد آب، ایمن برای لپ‌تاپ و آماده برای رفت و آمد روزانه",
    price: "۲,۰۰۰",
    priceNumber: 2000,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    badge: "محدود",
    category: "لوازم جانبی",
    published: true
  },
  {
    id: 5,
    name: "صندلی ارگونومیک",
    description: "طراحی شده برای راحتی و سلامت در طولانی مدت",
    price: "۲,۳۰۰",
    priceNumber: 2300,
    image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400",
    badge: "پیشنهاد ویژه",
    category: "مبلمان",
    published: true
  },
  {
    id: 6,
    name: "کیبورد مکانیکی",
    description: "کیبورد حرفه‌ای با سوئیچ‌های مکانیکی برای تایپ راحت",
    price: "۱,۴۵۰",
    priceNumber: 1450,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400",
    badge: "جدید",
    category: "الکترونیک",
    published: true
  }
];

export default function Shop() {
  const { addToCart } = useCart();
  const { isAdmin } = useAdmin();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('همه');
  const [sortBy, setSortBy] = useState('پیشنهادی');
  const [addedProductId, setAddedProductId] = useState(null);

  useEffect(() => {
    // Load products from API
    const loadProducts = async () => {
      try {
        const apiProducts = await api.getProducts();
        if (apiProducts && apiProducts.length > 0) {
          // تبدیل فرمت API به فرمت مورد نیاز فرانت
          const formatted = apiProducts.map(p => ({
            id: p._id,
            name: p.name,
            description: p.description || '',
            price: new Intl.NumberFormat('fa-IR').format(p.priceAfn || 0),
            priceNumber: p.priceAfn || 0,
            image: p.image || 'https://via.placeholder.com/400',
            badge: p.badge || '',
            category: p.category || 'سایر',
            published: p.published !== false,
          }));
          setProducts(formatted);
        } else {
          // Fallback به محصولات پیش‌فرض اگر API خالی بود
          setProducts(defaultProducts);
        }
      } catch (error) {
        console.error('Error loading products from API:', error);
        // Fallback به محصولات پیش‌فرض در صورت خطا
        setProducts(defaultProducts);
      }
    };
    loadProducts();
  }, []);

  useEffect(() => {
    let filtered = [...products];

    // Filter by category
    if (selectedCategory !== 'همه') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Sort
    if (sortBy === 'قیمت: کم به زیاد') {
      filtered.sort((a, b) => (a.priceNumber || 0) - (b.priceNumber || 0));
    } else if (sortBy === 'قیمت: زیاد به کم') {
      filtered.sort((a, b) => (b.priceNumber || 0) - (a.priceNumber || 0));
    } else if (sortBy === 'جدیدترین') {
      filtered.sort((a, b) => {
        const dateA = a.createdAt ? new Date(a.createdAt) : 0;
        const dateB = b.createdAt ? new Date(b.createdAt) : 0;
        return dateB - dateA;
      });
    }

    setFilteredProducts(filtered);
  }, [products, selectedCategory, sortBy]);

  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedProductId(product.id);
    setTimeout(() => setAddedProductId(null), 2000);
  };

  const categories = ['همه', 'نورپردازی', 'مبلمان', 'الکترونیک', 'لوازم جانبی', 'دکوراسیون', 'سایر'];

  return (
    <div className="shop-page">
      <header className="shop-header">
        <h1>فروشگاه افغان بیوتی</h1>
        <p>محصولات منتخب برای زندگی مدرن</p>
        {isAdmin && (
          <Link to="/افزودن-محصول" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>
            افزودن محصول جدید
          </Link>
        )}
      </header>

      <div className="shop-filters">
        <div className="filter-group">
          <label>دسته‌بندی:</label>
          <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label>مرتب‌سازی:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option>پیشنهادی</option>
            <option>قیمت: کم به زیاد</option>
            <option>قیمت: زیاد به کم</option>
            <option>جدیدترین</option>
          </select>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="empty-state" style={{ textAlign: 'center', padding: '3rem' }}>
          <h2>محصولی یافت نشد</h2>
          <p>هنوز محصولی در این دسته‌بندی موجود نیست.</p>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(product => (
            <article key={product.id} className="product-card">
              {product.badge && <div className="product-badge">{product.badge}</div>}
              <div className="product-image">
                <img src={product.image || 'https://via.placeholder.com/400'} alt={product.name} />
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="product-footer">
                  <span className="product-price">{product.price} افغانی</span>
                  <button 
                    className={`btn btn-primary ${addedProductId === product.id ? 'added' : ''}`}
                    onClick={() => handleAddToCart(product)}
                    disabled={addedProductId === product.id}
                  >
                    {addedProductId === product.id ? '✓ افزوده شد' : 'افزودن به سبد'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}


