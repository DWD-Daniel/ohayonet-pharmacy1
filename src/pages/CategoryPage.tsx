import { ShoppingCart, ArrowLeft } from 'lucide-react';
import { PRODUCTS_DATA } from '../data/products';

interface CategoryPageProps {
  categoryId: string;
  onNavigateBack: () => void;
}

export default function CategoryPage({ categoryId, onNavigateBack }: CategoryPageProps) {
  const category = PRODUCTS_DATA[categoryId];

  if (!category) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-black mb-4">Category Not Found</h1>
          <button
            onClick={onNavigateBack}
            className="text-red-600 hover:text-red-700 font-medium"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen">
      <button
        onClick={onNavigateBack}
        className="fixed top-20 left-6 z-40 flex items-center gap-2 text-black hover:text-red-600 transition-colors font-medium"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </button>

      <section
        className="relative py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${category.heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">{category.title}</h1>
          <p className="text-xl text-gray-100 max-w-2xl mx-auto">{category.description}</p>
        </div>
      </section>

      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {category.products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
              >
                <div className="h-48 bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center p-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-red-600 mb-2">
                      {product.name.charAt(0)}
                    </div>
                    <p className="text-sm text-gray-600">{product.name}</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-black mb-4 line-clamp-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-red-600">{product.price}</span>
                    <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-semibold transition-all hover:scale-105 inline-flex items-center gap-2">
                      <ShoppingCart className="w-4 h-4" />
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-400">
            &copy; 2026 Ohayonet Pharmacy. All rights reserved. | Terms & Conditions | Privacy
            Policy
          </p>
        </div>
      </footer>
    </div>
  );
}
