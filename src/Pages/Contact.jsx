import "./Contact.css";

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("پیام شما با موفقیت ثبت شد. به زودی با شما تماس می‌گیریم.");
  };

  return (
    <div className="contact-page" dir="rtl">
      <section className="contact-hero">
        <div className="contact-hero-content">
          <h1>تماس با افغان بیوتی</h1>
          <p>
            اگر سوالی درباره سفارش، محصول یا همکاری دارید، فرم زیر را پر کنید تا
            تیم پشتیبانی افغان بیوتی در کوتاه‌ترین زمان با شما ارتباط بگیرد.
          </p>
          <div className="contact-info-inline">
            <span>شماره تماس مستقیم: </span>
            <a href="tel:0795677205">0795677205</a>
          </div>
        </div>
      </section>

      <section className="contact-content">
        <div className="contact-form-card">
          <h2>فرم ارتباط با ما</h2>
          <p>لطفاً اطلاعات خود را دقیق وارد کنید تا بتوانیم بهتر پاسخگو باشیم.</p>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <label>نام و نام خانوادگی</label>
                <input type="text" name="name" placeholder="مثال: سحر احمدی" required />
              </div>
              <div className="form-group">
                <label>شماره تماس</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="مثال: 0795677205"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>ایمیل</label>
                <input
                  type="email"
                  name="email"
                  placeholder="مثال: you@example.com"
                  required
                />
              </div>
              <div className="form-group">
                <label>موضوع پیام</label>
                <input
                  type="text"
                  name="subject"
                  placeholder="مثال: پیگیری سفارش یا سوال درباره محصول"
                />
              </div>
            </div>

            <div className="form-group">
              <label>متن پیام</label>
              <textarea
                name="message"
                rows="5"
                placeholder="پیام خود را اینجا بنویسید..."
                required
              />
            </div>

            <button type="submit" className="contact-submit-btn">
              ارسال پیام
            </button>
          </form>
        </div>

        <aside className="contact-side-card">
          <h3>ساعات پاسخ‌گویی</h3>
          <p>هر روز هفته از ساعت ۹ صبح تا ۹ شب.</p>
          <h3>راه‌های ارتباطی دیگر</h3>
          <ul>
            <li>
              واتساپ: <span>0795677205</span>
            </li>
            <li>
              ایمیل پشتیبانی: <span>support@afghan-beauty.com</span>
            </li>
            <li>
              فیسبوک: <span>sohrab rostami</span>
            </li>
            <li>
              اینستاگرام: <span>@itissohrab</span>
            </li>
          </ul>
        </aside>
      </section>
    </div>
  );
}


