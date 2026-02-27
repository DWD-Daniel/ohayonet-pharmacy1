import { ArrowRight } from 'lucide-react';
import { PRODUCTS_DATA } from '../data/products';

interface CategoryCard {
  id: string;
  title: string;
  description: string;
  image: string;
}

const CATEGORY_CARDS: CategoryCard[] = [
  {
    id: 'immunity',
    title: 'Immunity Support',
    description: 'Supportive supplements to boost immune system health',
    image: 'https://images.unsplash.com/photo-1638272467190-4ff6f773315c?q=80&w=1015&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: 'metabolism',
    title: 'Metabolic Health',
    description: 'Weight loss and diabetes management solutions',
    image: 'https://images.unsplash.com/photo-1613685044678-0a9ae422cf5a?q=80&w=465&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: 'respiratory',
    title: 'Respiratory Care',
    description: 'Asthma and COPD treatment medications',
    image: 'https://images.unsplash.com/photo-1558554142-0b016c857381?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: 'skin',
    title: 'Skin Health',
    description: 'Professional dermatological treatments',
    image: 'https://images.unsplash.com/photo-1573461160327-b450ce3d8e7f?q=80&w=465&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: 'cardiovascular',
    title: 'Heart Health',
    description: 'Cardiovascular support medications',
    image: 'https://images.unsplash.com/photo-1690787628851-d36e285c29b0?q=80&w=851&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: 'pain',
    title: 'Pain Relief',
    description: 'Comprehensive pain management products',
    image: 'https://images.unsplash.com/photo-1768507423533-b87b62769758?q=80&w=327&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
];

interface ProductsPageProps {
  onSelectCategory?: (categoryId: string) => void;
}

export default function ProductsPage({ onSelectCategory }: ProductsPageProps) {
  const handleCategoryClick = (categoryId: string) => {
    if (onSelectCategory) {
      onSelectCategory(categoryId);
    }
  };

  return (
    <div className="pt-16 min-h-screen">
      <section
        className="relative py-32"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(https://images.pexels.com/photos/159211/headache-pain-pills-medication-159211.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">Our Product Categories</h1>
          <p className="text-xl text-gray-100 max-w-2xl mx-auto">
            Explore our comprehensive range of pharmaceutical solutions organized by category
          </p>
        </div>
      </section>

      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CATEGORY_CARDS.map((card) => (
              <div
                key={card.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2"
              >
                <div className="relative h-56 overflow-hidden bg-gray-200">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{
                      backgroundImage: `url(${card.image})`,
                    }}
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all" />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-black mb-2">{card.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{card.description}</p>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-red-600">
                      {PRODUCTS_DATA[card.id]?.products.length || 0} Products
                    </span>
                    <button
                      onClick={() => handleCategoryClick(card.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full font-semibold transition-all hover:scale-105 inline-flex items-center gap-2"
                    >
                      View All
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Help Finding What You Need?</h2>
          <p className="text-gray-400 mb-8">
            Our pharmaceutical experts are available to assist you with product selection and recommendations
          </p>
          <button 
            onClick={() => onNavigate('contact')}
            className="bg-white text-black hover:bg-gray-100 px-8 py-3 rounded-full font-semibold transition-all">
            Contact Our Team
          </button>
        </div>
      </section>

      <footer className="bg-black text-white py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-400">
            &copy; 2026 Ohayonet Pharmacy. All rights reserved. | Terms & Conditions | Privacy Policy
          </p>
        </div>
      </footer>
    </div>
  );
}
