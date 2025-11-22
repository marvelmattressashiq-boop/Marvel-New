import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-marvel-blue text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 border-b border-gray-800 pb-16">
          {/* Brand Info */}
          <div>
            <h2 className="text-3xl font-serif font-bold mb-6">
              MARVEL<span className="text-marvel-red">.</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed max-w-md mb-8">
              Factory-direct comfort at unbeatable prices. We bring premium mattresses and furniture straight from our factory to your home.
            </p>
            <div className="text-sm text-gray-500 uppercase tracking-widest font-semibold">
              Kerala's Trusted Choice
            </div>
          </div>

          {/* Newsletter */}
          <div className="bg-gray-800/30 p-8 rounded-sm backdrop-blur-sm">
            <h3 className="text-xl font-serif mb-4">Subscribe for offers & updates</h3>
            <p className="text-gray-400 mb-6 text-sm">
              Get exclusive factory deals and sleep-care tips straight to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 bg-gray-900 border border-gray-700 text-white px-6 py-3 focus:outline-none focus:border-marvel-red transition-colors"
              />
              <button
                type="button"
                className="bg-marvel-red hover:bg-red-800 px-8 py-3 text-white font-medium uppercase tracking-wider text-sm transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Marvel Mattress & Furnitures. All rights reserved.
          </div>
          <div className="flex gap-8 text-gray-400 text-sm font-medium">
             <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
             <a href="#" className="hover:text-white transition-colors">Contact Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
};