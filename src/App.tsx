import { useState } from 'react';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ContactPage from './pages/ContactPage';
import CategoryPage from './pages/CategoryPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('');

  const handleNavigate = (page: string, category?: string) => {
    setCurrentPage(page);
    if (category) {
      setSelectedCategory(category);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigateToProducts={() => handleNavigate('products')} />;
      case 'products':
        return (
          <ProductsPage
            onSelectCategory={(categoryId) => handleNavigate('category', categoryId)}
          />
        );
      case 'category':
        return (
          <CategoryPage
            categoryId={selectedCategory}
            onNavigateBack={() => handleNavigate('home')}
          />
        );
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onNavigateToProducts={() => handleNavigate('products')} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      {renderPage()}
    </div>
  );
}

export default App;
