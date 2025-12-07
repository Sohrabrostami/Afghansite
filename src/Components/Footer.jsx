import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner" dir="rtl">
        <div className="footer-brand">
          <h2>افغان بیوتی</h2>
          <p>
            فروشگاه آنلاین محصولات منتخب؛ تجربه خرید ساده، سریع و مطمئن در سراسر
            افغانستان با افغان بیوتی.
          </p>
        </div>

        <div className="footer-contact">
          <h3>ارتباط با ما</h3>
          <p>
            <span>شماره تماس:</span>
            <a href="tel:0795677205">0795677205</a>
          </p>
          <p>
            <span>ایمیل:</span>
            <a href="mailto:contact@riha.store">contact@riha.store</a>
          </p>
        </div>

        <div className="footer-newsletter">
          <h3>خبرنامه افغان بیوتی</h3>
          <p>برای دریافت تخفیف‌ها و محصولات جدید، ایمیل خود را ثبت کنید.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("ایمیل شما با موفقیت ثبت شد.");
            }}
          >
            <input type="email" placeholder="ایمیل شما" required />
            <button type="submit">ثبت</button>
          </form>
        </div>

        <div className="footer-social">
          <h3>شبکه‌های اجتماعی</h3>
          <div className="social-links">
            <a
              href="https://wa.me/93795677205"
              target="_blank"
              rel="noreferrer"
              className="social-pill whatsapp"
            >
              <span className="icon">💬</span>
              <span>واتساپ: 0795677205</span>
            </a>
            <a
              href="https://t.me/0795677205"
              target="_blank"
              rel="noreferrer"
              className="social-pill telegram"
            >
              <span className="icon">📨</span>
              <span>تلگرام: 0795677205</span>
            </a>
            <a
              href="https://facebook.com/sohrabrostami"
              target="_blank"
              rel="noreferrer"
              className="social-pill facebook"
            >
              <span className="icon">📘</span>
              <span>Facebook: sohrab rostami</span>
            </a>
            <a
              href="https://instagram.com/itissohrab"
              target="_blank"
              rel="noreferrer"
              className="social-pill instagram"
            >
              <span className="icon">📷</span>
              <span>Instagram: @itissohrab</span>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} افغان بیوتی - تمامی حقوق محفوظ است.</p>
      </div>
    </footer>
  );
}


