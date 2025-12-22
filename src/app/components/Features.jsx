export default function Features() {
  return (
    <section className="py-12 bg-white" aria-label="Features">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-green-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-green-100">
            <div className="text-4xl mb-4">🌱</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Organic Farming</h3>
            <p className="text-gray-600">Our animals are raised on organic pastures and fed natural feed without hormones.</p>
          </div>
          <div className="bg-blue-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-blue-100">
            <div className="text-4xl mb-4">❄️</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Cold Chain</h3>
            <p className="text-gray-600">State-of-the-art cooling ensures freshness from farm to doorstep.</p>
          </div>
          <div className="bg-yellow-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-yellow-100">
            <div className="text-4xl mb-4">🔬</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Quality Tested</h3>
            <p className="text-gray-600">Every batch is tested in our lab for purity and nutrient levels.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
