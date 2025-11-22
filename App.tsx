import React, { Suspense } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { About } from './components/About';
import { Products } from './components/Products';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';

// Using simple section-based navigation for a landing page within App.tsx
// This avoids complex routing for a single page requirement while maintaining structure.

const App: React.FC = () => {
  return (
    <div className="font-sans antialiased text-marvel-blue bg-white selection:bg-marvel-red selection:text-white">
      <Header />
      
      <main>
        <Hero />
        <Stats />
        <About />
        <Products />
        <Testimonials />
      </main>
      
      <Footer />
    </div>
  );
};

export default App;