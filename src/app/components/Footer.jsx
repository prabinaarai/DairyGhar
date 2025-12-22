export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-green-800 text-white pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-white flex items-center">
              <span className="text-green-500 text-4xl">D</span>
              <span className="text-white">airy Ghar</span>
            </h3>
            <p className="text-gray-100 leading-relaxed">
              Fresh and organic dairy products delivered from local farms to your home. Committed to quality and sustainability.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-gray-800 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-100 hover:text-green-400 transition-colors">Home</a></li>
              <li><a href="#products" className="text-gray-100 hover:text-green-400 transition-colors">Products</a></li>
              <li><a href="#about" className="text-gray-100 hover:text-green-400 transition-colors">About</a></li>
              <li><a href="#contact" className="text-gray-100 hover:text-green-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-gray-800 pb-2 inline-block">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors group" aria-label="Facebook">
                <svg className="w-5 h-5 text-gray-100 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition-colors group" aria-label="Instagram">
                <svg className="w-5 h-5 text-gray-100 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465 1.067-.047 1.409-.06 3.809-.06zm1.472 4.961h-2.916a8.315 8.315 0 00-2.62.685c-1.71.686-2.999 1.975-3.685 3.685-.467 1.168-.685 2.768-.685 6.007v.575c0 3.24.218 4.84.685 6.007.686 1.71 1.975 2.999 3.685 3.685 1.168.467 2.768.685 6.007.685h.575c3.24 0 4.84-.218 6.007-.685 1.71-.686 2.999-1.975 3.685-3.685.467-1.168.685-2.768.685-6.007v-.575c0-3.24-.218-4.84-.685-6.007-.686-1.71-1.975-2.999-3.685-3.685-1.168-.467-2.768-.685-6.007-.685zM12 7.692a4.308 4.308 0 110 8.615 4.308 4.308 0 010-8.615zm0 2.215a2.093 2.093 0 100 4.185 2.093 2.093 0 000-4.185zm6.769-3.538a1.231 1.231 0 110 2.462 1.231 1.231 0 010-2.462z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-100 text-sm">
          © {year} Dairy Ghar. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
