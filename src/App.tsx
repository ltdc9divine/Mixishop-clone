import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import ProductList from './pages/ProductList';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import OrderTracking from './pages/OrderTracking';
import ProductDetail from './pages/ProductDetail';
import Register from './pages/Register';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Cart from './pages/Cart';
import Search from './pages/Search';
import Wishlist from './pages/Wishlist';
import AddressBook from './pages/AddressBook';
import Checkout from './pages/Checkout';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="pages/about-us" element={<About />} />
        <Route path="collections/all" element={<ProductList />} />
        <Route path="collections/:category" element={<ProductList />} />
        <Route path="blogs/news" element={<Blog />} />
        <Route path="pages/lien-he" element={<Contact />} />
        <Route path="pages/chinh-sach-bao-mat" element={<PrivacyPolicy />} />
        <Route path="pages/huong-dan-kiem-tra-don-hang" element={<OrderTracking />} />
        <Route path="products/:slug" element={<ProductDetail />} />
        <Route path="account/register" element={<Register />} />
        <Route path="account/login" element={<Login />} />
        <Route path="account" element={<Profile />} />
        <Route path="account/addresses" element={<AddressBook />} />
        <Route path="cart" element={<Cart />} />
        <Route path="search" element={<Search />} />
        <Route path="pages/wishlist" element={<Wishlist />} />
        <Route path="checkout" element={<Checkout />} />
      </Route>
    </Routes>
  );
}
