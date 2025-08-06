import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import Navbarcomponent from './components/navbar';
import Home from './pages/home';
import Footer from './components/footer';

import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import ProductPage from './pages/product';
import Account from './pages/account';
import LoginPage from './pages/login';
import Register from './pages/register';
import EditProfile from './pages/profile';
import Logout from './pages/logout';
import About from './pages/about';
import Contact from './pages/contact';
import AdminLogin from './pages/admin/adminlogin';
import Dashboard from './pages/admin/dashboard';
import AdminProducts from './pages/admin/adminproduct';
import AdminLayout from './pages/admin/adminlayout';
import AdminOrders from './pages/admin/adminorder';
import AdminCustomers from './pages/admin/admincustomer';
import AdminRoute from './components/adminroute';
import SingleProduct from './pages/singleproduct';
import UserRoute from './components/userroute';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import CartPage from './pages/cart';
import { CartProvider } from './context/cartcontext';
import Checkout from './pages/checkout';



function AppWrapper() {
  const location = useLocation();

  // Define routes where you want to hide Navbar/Footer
  const hideLayoutRoutes = ['/login', '/register', '/admin', '/admin/dashboard', '/admin/products', '/admin/orders', '/admin/customers'];

  const hideLayout = hideLayoutRoutes.includes(location.pathname);



  return (
    <>
      <CartProvider>
        <ToastContainer position="top-center" autoClose={3000} />
        {!hideLayout && <Navbarcomponent />}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductPage />} />
          <Route path="/account" element={<Account />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<Register />} />
          {/* Add more routes if needed */}
          <Route path="/account" element={<Account />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/product/:id" element={<SingleProduct />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<UserRoute><Checkout /></UserRoute>} />


          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminRoute><Dashboard /></AdminRoute>} />
          <Route path="/admin/products" element={<AdminRoute><AdminLayout> <AdminProducts /> </AdminLayout></AdminRoute>} />
          <Route path="/admin/orders" element={<AdminRoute><AdminLayout> <AdminOrders /> </AdminLayout></AdminRoute>} />
          <Route path="/admin/customers" element={<AdminRoute><AdminLayout> <AdminCustomers /> </AdminLayout></AdminRoute>} />


        </Routes>

        {!hideLayout && <Footer />}
      </CartProvider>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  );
}
