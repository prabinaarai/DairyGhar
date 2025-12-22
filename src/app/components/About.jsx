export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <span className="text-green-600 font-bold tracking-wider text-sm uppercase mb-2 block">Our Story</span>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">About Dairy Ghar</h2>
            <p className="text-gray-600 leading-relaxed mb-6 text-lg">
              We are a family-owned dairy farm focused on delivering fresh and healthy dairy products. Our mission is to promote sustainable farming and provide nutritious produce to local communities.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Founded in 2022, we started with a farm and a dream. Today, we serve thousands of happy families with our range of organic milk, curd, paneer, and ghee.
            </p>
          </div>

          <div className="flex-1 flex justify-center">
            <div className="relative w-full max-w-md aspect-square bg-linear-to-b from-white to-green-50 rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              <img src="/logo.jpeg" alt="Dairy Ghar Logo" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
