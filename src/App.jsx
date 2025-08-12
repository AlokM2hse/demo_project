import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/home/HomePage';
import AboutUsPage from './pages/aboutUs/AboutUsPage';
import ServicesPage from './pages/services/ServicesPage';
import ContactUsPage from './pages/contactUs/ContactUsPage';
import ProductDetailsPage from './pages/productDetails/ProductDetailsPage';
import CartPage from './pages/cart/CartPage';
import ChartPage from './pages/chart/ChartPage';


const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-100">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutUsPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="contact" element={<ContactUsPage />} />
          <Route path=":name/:id" element={<ProductDetailsPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path='chart' element={<ChartPage />} />
          <Route path="*" element={
            <div className="text-center p-10">
              <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
              <p className='pt-4'>Sorry, the page you are looking for does not exist.</p>
            </div>
          } />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;