import { Plus, Minus, ShoppingCart, Tag, Star } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

export function ProductCard({ product }: { product: Product }) {
  const { addItem, removeItem, items } = useCart();
  const { language } = useLanguage();
  
  const cartItem = items.find(i => i.product.id === product.id);
  const quantity = cartItem?.quantity || 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -12 }}
      className="group bg-white rounded-[3rem] overflow-hidden border border-gray-100/50 shadow-[0_20px_60px_rgba(0,0,0,0.03)] hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] transition-all duration-700 flex flex-col relative"
    >
      <div className="relative aspect-[1/1] overflow-hidden bg-gray-50 m-3 rounded-[2.5rem]">
        <img 
          src={product.image} 
          alt={product.name.en}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          loading="lazy"
        />
        
        <div className="absolute top-5 left-5">
           <div className="bg-white/95 backdrop-blur-xl px-4 py-2 rounded-2xl flex items-center gap-2 border border-white shadow-xl shadow-black/5">
             <Star size={12} className="text-amber-400 fill-amber-400" />
             <span className="text-[10px] font-[900] text-gray-900 uppercase tracking-widest">Top Choice</span>
           </div>
        </div>

        <AnimatePresence>
          {quantity > 0 && (
            <motion.div 
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0 }}
              className="absolute top-5 right-5 bg-emerald-600 text-white w-12 h-12 rounded-[1.5rem] flex items-center justify-center font-black text-lg shadow-2xl shadow-emerald-500/40 border-4 border-white"
            >
              {quantity}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="p-8 pt-4 flex flex-col flex-1">
        <div className="mb-3 flex items-center gap-2">
           <div className="h-1 w-4 bg-emerald-400 rounded-full" />
           <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.25em]">Premium Quality</span>
        </div>
        
        <h3 className="text-xl font-black text-gray-900 leading-tight min-h-[3.5rem] flex items-start mb-6 group-hover:text-emerald-700 transition-colors">
          {product.name[language]}
        </h3>
        
        <div className="mt-auto space-y-6">
          <div className="flex flex-col gap-1">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-emerald-600 tracking-tighter">
                {product.price}
              </span>
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em]">
                ETB / {product.unit[language]}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => addItem(product)}
              className="flex-1 bg-gray-950 hover:bg-emerald-600 text-white font-black py-4 px-6 rounded-[2rem] transition-all duration-300 flex items-center justify-center gap-3 shadow-xl shadow-gray-200 group/btn"
            >
              <Plus className="w-5 h-5 group-hover/btn:rotate-90 transition-transform" />
              <span className="text-xs uppercase tracking-[0.15em] font-black">Add to Cart</span>
            </motion.button>
            
            {quantity > 0 && (
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => removeItem(product.id)}
                className="w-16 bg-red-50 hover:bg-red-500 hover:text-white text-red-500 font-black py-4 rounded-[2rem] transition-all flex items-center justify-center shadow-lg shadow-red-100/50"
              >
                <Minus className="w-5 h-5" />
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}