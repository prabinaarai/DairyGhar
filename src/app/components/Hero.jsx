export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-linear-to-b from-green-50 to-white" id="home">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="lg:w-1/2 text-center lg:text-left z-10">
            <span className="inline-block py-1 px-3 rounded-full bg-green-100 text-green-700 text-sm font-bold tracking-wide mb-6">
              FRESH & NATURAL
            </span>
            <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Farm fresh milk & dairy products delivered to your home
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
              From pasture to your table — we take care of the entire process. Sustainably farmed, carefully processed, and packed with love.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#products" className="bg-green-600 hover:bg-green-700 text-white px-8 py-3.5 rounded-full font-bold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                Shop Products
              </a>
              <a href="#about" className="flex items-center justify-center gap-2 text-gray-600 hover:text-green-700 font-semibold px-8 py-3.5 transition-colors">
                Learn more <span>→</span>
              </a>
            </div>
          </div>

          <div className="lg:w-1/2 relative flex justify-center">
            <div className="relative z-10 bg-white rounded-full shadow-2xl animate-float overflow-hidden w-64 h-64 lg:w-96 lg:h-96">
              <img src="/logo.jpeg" alt="Dairy Logo" className="w-full h-full object-cover" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-green-200/30 rounded-full blur-3xl -z-10"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-200/50 rounded-full blur-2xl -z-10"></div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-12 lg:h-24 fill-white">
          <path d="M0,40 C220,140 440,0 720,40 C1000,80 1240,20 1440,60 L1440 120 L0 120 Z"></path>
        </svg>
      </div>
    </section>
  );
}
