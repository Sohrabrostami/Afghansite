import React, { useState, useRef } from 'react';
import { useAdmin } from '../Context/AdminContext';
import AdminLogin from '../Components/AdminLogin';
import { api } from '../utils/api';
import './AddProduct.css';

export default function AddProduct() {
  const { isAdmin } = useAdmin();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'نورپردازی',
    badge: '',
    image: '',
    stock: '',
    sku: '',
    weight: '',
    dimensions: {
      width: '',
      height: '',
      depth: ''
    },
    tags: '',
    featured: false,
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const categories = ['نورپردازی', 'مبلمان', 'الکترونیک', 'لوازم جانبی', 'دکوراسیون', 'سایر'];
  const badges = ['پرفروش‌ترین', 'ست استارتر', 'جدید', 'محدود', 'پیشنهاد ویژه', ''];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.startsWith('dimensions.')) {
      const dimKey = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        dimensions: {
          ...prev.dimensions,
          [dimKey]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
      setError('لطفاً یک فایل تصویری انتخاب کنید');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setFormData(prev => ({
        ...prev,
        image: event.target.result
      }));
    };
    reader.onerror = () => {
      setError('خطا در خواندن تصویر');
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (!formData.name.trim()) {
      setError('لطفاً نام محصول را وارد کنید');
      return;
    }
    if (!formData.price.trim()) {
      setError('لطفاً قیمت محصول را وارد کنید');
      return;
    }
    if (!formData.image) {
      setError('لطفاً تصویر محصول را انتخاب کنید');
      return;
    }

    try {
      // تبدیل قیمت به عدد
      const priceNumber = parseInt(formData.price.replace(/,/g, '')) || 0;
      if (priceNumber <= 0) {
        setError('قیمت باید یک عدد معتبر باشد');
        return;
      }

      // آماده‌سازی داده برای API
      const productData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        priceAfn: priceNumber, // قیمت به افغانی
        category: formData.category,
        badge: formData.badge || undefined,
        image: formData.image,
        stock: formData.stock ? parseInt(formData.stock) : undefined,
        sku: formData.sku.trim() || `SKU-${Date.now()}`,
        weight: formData.weight.trim() || undefined,
        dimensions: formData.dimensions.width || formData.dimensions.height || formData.dimensions.depth
          ? formData.dimensions
          : undefined,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        featured: formData.featured,
        published: true,
      };

      // ارسال به API
      await api.createProduct(productData);

      setSuccess('محصول با موفقیت اضافه شد!');
      
      // Reset form
      setFormData({
        name: '',
        description: '',
        price: '',
        category: 'نورپردازی',
        badge: '',
        image: '',
        stock: '',
        sku: '',
        weight: '',
        dimensions: {
          width: '',
          height: '',
          depth: ''
        },
        tags: '',
        featured: false,
      });
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message || 'خطا در ثبت محصول. لطفاً دوباره تلاش کنید.');
    }
  };

  if (!isAdmin) {
    return (
      <div className="add-product-page">
        <AdminLogin />
      </div>
    );
  }

  return (
    <div className="add-product-page" dir="rtl">
      <AdminLogin />
      <div className="product-form-container">
        <header className="form-header">
          <h1>افزودن محصول جدید</h1>
          <p>فرم پیشرفته برای افزودن محصولات به فروشگاه</p>
        </header>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit} className="product-form">
          <div className="form-section">
            <h2>اطلاعات اصلی</h2>
            <div className="form-grid">
              <div className="form-group">
                <label>نام محصول *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="مثال: لامپ هوشمند محیطی"
                />
              </div>

              <div className="form-group">
                <label>قیمت (افغانی) *</label>
                <input
                  type="text"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  placeholder="مثال: ۸۵,۵۴۰,۰۰۰"
                />
              </div>

              <div className="form-group">
                <label>دسته‌بندی *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>نشان (Badge)</label>
                <select
                  name="badge"
                  value={formData.badge}
                  onChange={handleChange}
                >
                  {badges.map(badge => (
                    <option key={badge} value={badge}>{badge || 'بدون نشان'}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>توضیحات محصول</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                placeholder="توضیحات کامل محصول..."
              />
            </div>
          </div>

          <div className="form-section">
            <h2>تصویر محصول</h2>
            <div className="image-upload-area">
              {formData.image ? (
                <div className="image-preview">
                  <img src={formData.image} alt="Preview" />
                  <button
                    type="button"
                    onClick={() => {
                      setFormData(prev => ({ ...prev, image: '' }));
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                    className="btn btn-danger"
                  >
                    حذف تصویر
                  </button>
                </div>
              ) : (
                <div className="image-placeholder">
                  <p>تصویری انتخاب نشده</p>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="btn btn-primary"
                  >
                    انتخاب تصویر
                  </button>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                style={{ display: 'none' }}
              />
            </div>
          </div>

          <div className="form-section">
            <h2>اطلاعات فنی</h2>
            <div className="form-grid">
              <div className="form-group">
                <label>کد محصول (SKU)</label>
                <input
                  type="text"
                  name="sku"
                  value={formData.sku}
                  onChange={handleChange}
                  placeholder="خودکار تولید می‌شود"
                />
              </div>

              <div className="form-group">
                <label>موجودی</label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  min="0"
                  placeholder="تعداد موجود"
                />
              </div>

              <div className="form-group">
                <label>وزن (گرم)</label>
                <input
                  type="text"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  placeholder="مثال: 500"
                />
              </div>
            </div>

            <div className="dimensions-group">
              <label>ابعاد (سانتی‌متر)</label>
              <div className="dimensions-inputs">
                <input
                  type="text"
                  name="dimensions.width"
                  value={formData.dimensions.width}
                  onChange={handleChange}
                  placeholder="عرض"
                />
                <span>×</span>
                <input
                  type="text"
                  name="dimensions.height"
                  value={formData.dimensions.height}
                  onChange={handleChange}
                  placeholder="ارتفاع"
                />
                <span>×</span>
                <input
                  type="text"
                  name="dimensions.depth"
                  value={formData.dimensions.depth}
                  onChange={handleChange}
                  placeholder="عمق"
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2>سایر تنظیمات</h2>
            <div className="form-group">
              <label>تگ‌ها (با کاما جدا کنید)</label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="مثال: هوشمند, لامپ, دیجیتال"
              />
            </div>

            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleChange}
                />
                محصول ویژه (نمایش در صفحه اصلی)
              </label>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-large">
              انتشار محصول
            </button>
            <button
              type="button"
              onClick={() => window.location.href = '/فروشگاه'}
              className="btn btn-secondary"
            >
              مشاهده فروشگاه
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

