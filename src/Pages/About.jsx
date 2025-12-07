import './About.css';

const team = [
  {
    name: "سارا احمدی",
    role: "بنیان‌گذار و مدیر طراحی",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300"
  },
  {
    name: "علی رضایی",
    role: "مدیر فنی",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300"
  },
  {
    name: "مریم کریمی",
    role: "مدیر بازاریابی",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300"
  }
];

const values = [
  {
    title: "کیفیت برتر",
    description: "ما فقط محصولاتی را انتخاب می‌کنیم که استانداردهای بالای کیفیت ما را برآورده کنند."
  },
  {
    title: "پشتیبانی مشتری",
    description: "تیم ما همیشه آماده کمک به شما در هر مرحله از سفر خرید شماست."
  },
  {
    title: "پایداری",
    description: "ما متعهد به همکاری با سازندگان مسئول و انتشار داستان منشاء هر محصول هستیم."
  }
];

export default function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <h1>درباره افغان بیوتی</h1>
        <p className="hero-subtitle">
          ما یک فروشگاه آنلاین هستیم که محصولات منتخب را برای زندگی مدرن گردآوری می‌کنیم.
          از اولین قهوه تا خاموش کردن چراغ‌ها، ما همه چیز را برای شما فراهم می‌کنیم.
        </p>
      </section>

      <section className="about-story">
        <div className="story-content">
          <h2>داستان ما</h2>
          <p>
            افغان بیوتی در سال ۱۴۰۰ با این ایده ساده شروع شد: خرید آنلاین باید ساده، لذت‌بخش و قابل اعتماد باشد.
            ما مجموعه‌ای از محصولات با کیفیت را گردآوری کرده‌ایم که به شما کمک می‌کنند فضای خود را به مکانی
            راحت و زیبا تبدیل کنید.
          </p>
          <p>
            هر محصولی که ما ارائه می‌دهیم توسط تیم طراحی داخلی ما بررسی شده و از نظر کیفیت، دوام و زیبایی
            آزمایش شده است. ما با سازندگان مستقل و برندهای معتبر همکاری می‌کنیم تا بهترین محصولات را
            برای شما بیاوریم.
          </p>
        </div>
        <div className="story-image">
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600" alt="داستان ما" />
        </div>
      </section>

      <section className="about-values">
        <h2>ارزش‌های ما</h2>
        <div className="values-grid">
          {values.map((value, index) => (
            <article key={index} className="value-card">
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-team">
        <h2>تیم ما</h2>
        <div className="team-grid">
          {team.map((member, index) => (
            <article key={index} className="team-card">
              <div className="team-image">
                <img src={member.image} alt={member.name} />
              </div>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-cta">
        <h2>با ما در تماس باشید</h2>
        <p>سوالی دارید؟ پیشنهادی دارید؟ ما دوست داریم از شما بشنویم.</p>
        <div className="cta-buttons">
          <a href="mailto:info@afghanbeauty.com" className="btn btn-primary">
            تماس با ما
          </a>
          <a href="tel:+989123456789" className="btn ghost">
            تماس تلفنی
          </a>
        </div>
      </section>
    </div>
  );
}


