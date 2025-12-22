"use client";

export default function Newsletter() {
  return (
    <section className="py-12">
      <div className="container mx-auto px-6">
        <div className="bg-green-700 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="flex-1 text-white z-10">
            <h3 className="text-2xl md:text-3xl font-bold mb-2">Get weekly recipes & offers</h3>
            <p className="text-green-100">Join our mailing list and get 10% off your first order.</p>
          </div>
          
          <div className="w-full md:w-auto flex-1 max-w-md z-10">
            <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                aria-label="Email address" 
                className="flex-1 px-6 py-3 border border-white rounded-full focus:ring-2 focus:ring-green-300 outline-white text-white"
              />
              <button className="bg-yellow-400 hover:bg-yellow-500 text-green-900 font-bold px-8 py-3 rounded-full transition-colors shadow-lg">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
