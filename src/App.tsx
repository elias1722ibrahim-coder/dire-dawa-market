import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { CheckoutBar } from './components/CheckoutBar';
import { Footer } from './components/Footer';
import { Chatbot } from './components/Chatbot';
import { Booking } from './components/Booking';
import { DeploymentInfo } from './components/DeploymentInfo';
import { products } from './data/products';
import { LanguageProvider } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';
import { Toaster } from 'sonner';

function MarketApp() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-gray-900 font-sans selection:bg-emerald-100 selection:text-emerald-900 flex flex-col relative overflow-x-hidden">
      <Header />
      
      <main className="container mx-auto px-4 md:px-10 py-16 flex-1 relative z-10">
        <Hero />
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16 mt-24">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 text-emerald-600 mb-6">
              <div className="h-1.5 w-12 bg-emerald-600 rounded-full" />
              <span className="text-[11px] font-[900] uppercase tracking-[0.4em]">Premium Marketplace</span>
            </div>
            <h3 className="text-4xl md:text-6xl font-[900] text-gray-900 tracking-tighter italic leading-[0.9]">
              Fresh <span className="text-emerald-600">Pickings</span>
              <br />
              <span className="text-2xl md:text-3xl font-black not-italic text-gray-300 mt-2 block">Daily Harvest Delivered</span>
            </h3>
          </div>
          
          <div className="flex gap-3 bg-gray-100/80 backdrop-blur-sm p-1.5 rounded-[2rem] self-start border border-gray-200/50 shadow-inner">
            {['All', 'Vegetables', 'Groceries', 'Dairy'].map(cat => (
              <button 
                key={cat} 
                className={`px-8 py-3.5 rounded-[1.5rem] text-xs font-black uppercase tracking-widest transition-all ${
                  cat === 'All' ? 'bg-white shadow-xl text-gray-900' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-10 md:gap-14">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        <div className="mt-32 mb-20 p-12 rounded-[4rem] bg-emerald-950 text-white relative overflow-hidden">
           <div className="relative z-10 max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Can't find what you need?</h2>
              <p className="text-emerald-200/70 text-lg font-medium mb-10 leading-relaxed">
                Tell us what items you're looking for and we'll source the freshest quality for you within 24 hours.
              </p>
              <button className="bg-emerald-500 hover:bg-emerald-400 text-white px-10 py-5 rounded-[2rem] font-black uppercase tracking-widest transition-all shadow-2xl shadow-emerald-500/20 active:scale-95">
                 Request Other Items
              </button>
           </div>
           <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-emerald-800/20 rounded-full blur-[100px]" />
        </div>
      </main>

      <DeploymentInfo />
      <Footer />
      <CheckoutBar />
      <Chatbot />
      <Booking />
      <Toaster position="top-center" richColors expand={false} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <MarketApp />
      </CartProvider>
    </LanguageProvider>
  );
}