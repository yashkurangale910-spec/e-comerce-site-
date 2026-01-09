import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import FeatureSection from './components/FeatureSection';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <div className="app">
        <Navbar />
        <main>
          <Hero />
          <CategoryGrid />
          <ProductGrid />
          <FeatureSection
            subtitle="Our Philosophy"
            title="Fewer, Better"
            description="We believe in the power of few. We create collections that are built to last, made from the finest materials, and designed to be worn for years to come."
            image="/philosophy.png"
            imageAlt="Valerie Philosophy - Fewer, Better"
          />
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;
