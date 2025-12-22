export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-gray-600">
            We provide a wide range of dairy services to ensure you get the best quality products.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Milk", icon: "🥛", desc: "Fresh cow and buffalo milk delivered daily." },
            { title: "Butter", icon: "🧈", desc: "Homemade style butter, rich and creamy." },
            { title: "Cream", icon: "☕", desc: "Thick fresh cream for your culinary needs." },
            { title: "Cheese", icon: "🧀", desc: "Artisanal cheese made from fresh milk." },
          ].map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-gray-100 text-center group">
              <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 text-sm mb-6">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
