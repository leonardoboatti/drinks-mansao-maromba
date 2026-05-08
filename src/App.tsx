
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { Vip } from './pages/Vip';
import { Mixology } from './pages/Mixology';
import { Product } from './pages/Product';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Login } from './pages/Login';
import { Contact } from './pages/Contact';
import { Story } from './pages/Story';
import { Faq } from './pages/Faq';
import { Terms } from './pages/Terms';
import { Shipping } from './pages/Shipping';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-black text-white selection:bg-electric-magenta selection:text-white overflow-x-hidden">
        <div className="fixed inset-0 pointer-events-none z-0 opacity-5 bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuDLUXRS-lJoySHG5O7u3zqj0iroBr3VxHRe47Xdhtu4y3X0hMIZc29kad87f9TkSLjeOUxj2DT4q0Lvo3Xb6JwPOGdEEewwosSxC0ptPdO6WH7oP5GdfpDKQzqvFQ7W3oIKkof5UFnr9-klPWZ1uZ69G1MjOnDe4__8d17aXUseaLYsZDZI-eUl78WmzAaJC0g5niOdbt869QLTitmWMa1-in2ms--DE6cd_4jWt0nFbgfmRHkdESdNBqQ9QLB0fBL09dJVk0QwONQ')]"></div>
        <Header />
        <main className="flex-grow relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/colecao" element={<Shop />} />
            <Route path="/vip" element={<Vip />} />
            <Route path="/mixology" element={<Mixology />} />
            <Route path="/produto" element={<Product />} />
            <Route path="/carrinho" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/login" element={<Login />} />
            <Route path="/contato" element={<Contact />} />
            <Route path="/sobre" element={<Story />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/shipping" element={<Shipping />} />
            {/* Add more routes here as we migrate them */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
