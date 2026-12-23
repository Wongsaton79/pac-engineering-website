import { useState, useCallback } from 'react';
import { useHashRouter } from './hooks/useHashRouter';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ServicesPage from './pages/ServicesPage';
import ReferencesPage from './pages/ReferencesPage';
import NewsPage from './pages/NewsPage';
import ArticlesPage from './pages/ArticlesPage';
import FaqPage from './pages/FaqPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const { route, navigate } = useHashRouter();
  const [prefilledProduct, setPrefilledProduct] = useState<string>('');
  const [prefilledMessage, setPrefilledMessage] = useState<string>('');

  const handleInquire = useCallback(
    (productLabel: string, message?: string) => {
      setPrefilledProduct(productLabel);
      setPrefilledMessage(
        message ??
          `สนใจขอข้อมูลเพิ่มเติมและใบเสนอราคาสำหรับ ${productLabel} รบกวนทีมงานติดต่อกลับครับ/ค่ะ`
      );
      navigate('/contact');
    },
    [navigate]
  );

  const renderPage = () => {
    const [section, subId] = route.segments;

    switch (section) {
      case 'products':
        if (subId) {
          return (
            <ProductDetailPage
              productId={subId}
              onNavigate={navigate}
              onInquire={handleInquire}
            />
          );
        }
        return <ProductsPage onNavigate={navigate} onInquire={handleInquire} />;

      case 'services':
        return <ServicesPage onInquire={handleInquire} />;

      case 'references':
        return <ReferencesPage onNavigate={navigate} />;

      case 'news':
        return <NewsPage newsId={subId} onNavigate={navigate} />;

      case 'articles':
        return <ArticlesPage articleId={subId} onNavigate={navigate} />;

      case 'faq':
        return <FaqPage onNavigate={navigate} />;

      case 'about':
        return <AboutPage onNavigate={navigate} />;

      case 'contact':
        return (
          <ContactPage
            prefilledProduct={prefilledProduct}
            prefilledMessage={prefilledMessage}
          />
        );

      default:
        return <HomePage onNavigate={navigate} onInquire={handleInquire} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar currentPath={route.path} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
