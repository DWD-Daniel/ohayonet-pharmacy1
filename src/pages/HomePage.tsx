import { ArrowRight, Shield, Clock, Award } from 'lucide-react';

interface HomePageProps {
  onNavigateToProducts: () => void;
}

export default function HomePage({ onNavigateToProducts }: HomePageProps) {
  return (
    <div className="pt-16">
      <section
        className="relative h-screen flex items-center justify-center"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(https://images.pexels.com/photos/3683041/pexels-photo-3683041.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
            Advanced Healthcare
            <br />
            Solutions
          </h1>
          <p className="text-xl text-gray-100 mb-12 max-w-2xl mx-auto leading-relaxed">
            Delivering premium pharmaceutical products with precision, care, and innovation
            for better health outcomes worldwide.
          </p>
          <button
            onClick={onNavigateToProducts}
            className="group bg-red-600 hover:bg-red-700 text-white px-12 py-4 rounded-full text-lg font-semibold transition-all hover:scale-105 inline-flex items-center gap-3"
          >
            Order Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-6">
                <Shield className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-black mb-4">FDA Approved</h3>
              <p className="text-gray-600 leading-relaxed">
                All our products meet the highest standards of safety and efficacy with full
                regulatory approval.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-6">
                <Clock className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-black mb-4">Fast Delivery</h3>
              <p className="text-gray-600 leading-relaxed">
                Express shipping available nationwide with temperature-controlled logistics for
                product integrity.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-6">
                <Award className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-black mb-4">Quality Assured</h3>
              <p className="text-gray-600 leading-relaxed">
                Certified manufacturing facilities with rigorous quality control at every stage
                of production.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-black mb-6">
                Trusted by Healthcare Professionals
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                For over a decade, Ohayonet Pharmacy has been at the forefront of pharmaceutical
                innovation, partnering with hospitals, clinics, and healthcare providers to
                deliver life-changing medications.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Our commitment to research, development, and patient safety has made us a
                preferred choice for medical professionals worldwide.
              </p>
            </div>
            <div
              className="h-96 rounded-2xl shadow-2xl"
              style={{
                backgroundImage:
                  'url(https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=800)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
          </div>
        </div>
      </section>

      <footer className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-400">
            &copy; 2026 Ohayonet Pharmacy. All rights reserved. | Terms & Conditions | Privacy Policy
          </p>
        </div>
      </footer>
    </div>
  );
}
