import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";
import ProductDetails from './pages/ProductDetails.jsx';
import Header from './components/Header.jsx';
import Cart from './pages/Cart.jsx';
import Hero from './components/Hero.jsx';
import Products from './components/Products.jsx';
import Catalog from './pages/Catalog.jsx';
import Checkout from './pages/Checkout.jsx';
import OrderSuccess from "./pages/OrderSuccess.jsx";
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ForgotPassword from "./pages/ForgotPassword.jsx";
import ResetPassword from './pages/ResetPassword.jsx';
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Profile from './pages/Profile.jsx';
import About from "./pages/About.jsx";
import Contacts from "./pages/Contacts.jsx";
function Home() {
    return (
        <main>
            <Hero />
            <Products />
        </main>
    );
}
function App() {
    return (
        <CartProvider>
          <BrowserRouter basename="/noir-store">
              <Header />
              <Routes>
                  <Route path="/" element={<Home />}/>
                  <Route path="/catalog" element={<Catalog />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={
                    <ProtectedRoute>
                        <Checkout />
                    </ProtectedRoute>
                  }
                  />
                  <Route path="/order-success" element={<OrderSuccess />} />
                  <Route path="/product/:id" element={<ProductDetails />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />
                  <Route path="/reset-password" element={<ResetPassword />} />
                  <Route path="/profile" element={<ProtectedRoute> <Profile /> </ProtectedRoute>} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contacts" element={<Contacts />} />
              </Routes>
          </BrowserRouter>
        </CartProvider>
    );
}
export default App;
