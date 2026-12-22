import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import BottomNav from './components/BottomNav/BottomNav';
import Footer from './components/Footer/Footer';
import Header from './components/Header/Header';
import ToastContainer from './components/Toast/Toast';
import About from './pages/About/About';
import Cart from './pages/Cart/Cart';
import Contact from './pages/Contact/Contact';
import Home from './pages/Home/Home';
import ItemDetail from './pages/ItemDetail/ItemDetail';
import Menu from './pages/Menu/Menu';
import Reviews from './pages/Reviews/Reviews';
import Search from './pages/Search/Search';

function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="app-container">
      <div className="main-layout">
        <Header />
        <main className={location.pathname === '/' ? 'content-area landing-content-area' : 'content-area'}>
          <div className="container-fluid">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/about" element={<About />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Navigate to="/cart" replace />} />
              <Route path="/food/:id" element={<ItemDetail type="food" />} />
              <Route path="/drink/:id" element={<ItemDetail type="drink" />} />
              <Route path="/search" element={<Search />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
        <Footer />
        <BottomNav />
      </div>
      <ToastContainer />

      <style jsx="true">{`
        .app-container {
          display: flex;
          min-height: 100vh;
        }

        .main-layout {
          flex: 1;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .content-area {
          flex: 1;
          width: 100%;
          padding: var(--space-8);
        }

        .content-area.landing-content-area {
          display: flex;
          flex-direction: column;
          padding: 0;
        }

        .landing-content-area > .container-fluid {
          display: flex;
          flex: 1;
          flex-direction: column;
          max-width: none;
        }

        .landing-content-area .hero-banner {
          flex: 1;
        }

        .container-fluid {
          max-width: var(--max-width);
          margin: 0 auto;
          width: 100%;
        }

        @media (max-width: 768px) {
          .content-area {
            padding: var(--space-6) var(--space-4);
            padding-bottom: 96px;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
