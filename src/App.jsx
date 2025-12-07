import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import Blog from "./Pages/Blog";
import Posts from "./Pages/Posts";
import Shop from "./Pages/Shop";
import About from "./Pages/About";
import Cart from "./Pages/Cart";
import AddProduct from "./Pages/AddProduct";
import Checkout from "./Pages/Checkout";
import Orders from "./Pages/Orders";
import Contact from "./Pages/Contact";

export default function App() {
  return (
    <Router>
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900" dir="rtl">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/فروشگاه" element={<Shop />} />
            <Route path="/بلاگ" element={<Blog />} />
            <Route path="/مطالب" element={<Posts />} />
            <Route path="/درباره-ما" element={<About />} />
            <Route path="/سبد-خرید" element={<Cart />} />
            <Route path="/افزودن-محصول" element={<AddProduct />} />
            <Route path="/پرداخت" element={<Checkout />} />
            <Route path="/سفارشات" element={<Orders />} />
            <Route path="/تماس-با-ما" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
