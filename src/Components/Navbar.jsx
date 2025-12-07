import { Link, NavLink } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import { useAdmin } from "../Context/AdminContext";
import "./Navbar.css";

const LINKS = [
  { label: "خانه", to: "/" },
  { label: "فروشگاه", to: "/فروشگاه" },
  { label: "بلاگ", to: "/بلاگ" },
  { label: "مطالب", to: "/مطالب" },
  { label: "درباره ما", to: "/درباره-ما" },
  { label: "تماس با ما", to: "/تماس-با-ما" },
];

export default function Navbar() {
  const { getCartItemCount } = useCart();
  const { isAdmin } = useAdmin();
  const cartCount = getCartItemCount();

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">افغان بیوتی</Link>
      </div>
      <ul className="nav-links">
        {LINKS.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
        <li>
          <NavLink
            to="/سبد-خرید"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            سبد خرید
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </NavLink>
        </li>
        {isAdmin && (
          <>
            <li>
              <NavLink
                to="/افزودن-محصول"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                افزودن محصول
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/سفارشات"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                سفارشات
              </NavLink>
            </li>
          </>
        )}
      </ul>
      {isAdmin ? (
        <Link to="/بلاگ" className="cta-button">
          ویرایشگر بلاگ
        </Link>
      ) : (
        <Link to="/بلاگ" className="cta-button">
          شروع نوشتن
        </Link>
      )}
    </nav>
  );
}
