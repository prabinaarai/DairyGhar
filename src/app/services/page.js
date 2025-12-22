import Header from "../components/Header";
import Footer from "../components/Footer";
import Services from "../components/Services";

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <div className="bg-green-50 py-20">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We go beyond just selling products. We provide a complete dairy ecosystem.
            </p>
          </div>
        </div>
        <Services />
        
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1">
                <img 
                  src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=1200&auto=format&fit=crop" 
                  alt="Farm Services" 
                  className="rounded-2xl shadow-xl"
                />
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Farm-to-Table Delivery</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Our subscription service ensures you never run out of fresh milk. We deliver every morning before 7 AM, so you can start your day with the freshest dairy.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3">
                    <span className="text-green-600 text-xl">✓</span>
                    <span className="text-gray-700">Daily morning delivery</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-600 text-xl">✓</span>
                    <span className="text-gray-700">Flexible subscription plans</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-600 text-xl">✓</span>
                    <span className="text-gray-700">No minimum order value</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
