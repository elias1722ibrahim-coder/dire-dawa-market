import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, Leaf, Sparkles, Zap } from 'lucide-react';

export function Hero() {
  const { t, language } = useLanguage();

  return (
    <div className="relative overflow-hidden bg-[#fafafa] rounded-[3rem] mb-12 p-8 md:p-16 border border-gray-100">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
           style={{ backgroundImage: 'url("https://storage.googleapis.com/dala-prod-public-storage/generated-images/1659d5fc-7164-4b0f-acc3-27bf0b0e3d2b/pattern-bg-ad0bb710-1774364283855.webp")', backgroundSize: '400px' }} />
      
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center md:text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-[0.2em] rounded-full mb-8 border border-emerald-100/50">
            <Sparkles size={12} className="animate-pulse" />
            {language === 'en' ? 'Direct from Dire Dawa' : 'ቀጥታ ከድሬደዋ'}
          </div>
          
          <h2 className="text-4xl md:text-7xl font-black text-gray-900 leading-[1] mb-8">
            {language === 'en' 
              ? <>Freshness <span className="text-emerald-600">Delivered</span> To Your Home</> 
              : <>ትኩስ ምርቶች <span className="text-emerald-600">እስከ ቤትዎ</span> እናደርሳለን</>}
          </h2>
          
          <p className="text-gray-500 text-lg md:text-xl font-medium leading-relaxed mb-10 max-w-xl">
            {language === 'en'
              ? 'The highest quality organic vegetables, dairy, and spices sourced locally for your family.'
              : 'ከፍተኛ ጥራት ያላቸው ኦርጋኒክ አትክልቶች፣ ወተት እና ቅመማ ቅመሞች ለእርስዎ እና ለቤተሰብዎ።'}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
             <button className="w-full sm:w-auto bg-gray-900 text-white px-8 py-5 rounded-3xl font-black text-sm uppercase tracking-widest hover:bg-black transition-all flex items-center justify-center gap-3 shadow-2xl shadow-gray-200">
               <span>Start Shopping</span>
               <ArrowRight size={18} />
             </button>
             
             <div className="flex items-center gap-6 px-4">
               <div className="flex flex-col">
                 <span className="text-2xl font-black text-gray-900">500+</span>
                 <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Happy Clients</span>
               </div>
               <div className="h-8 w-px bg-gray-100" />
               <div className="flex flex-col">
                 <span className="text-2xl font-black text-emerald-600 underline decoration-emerald-100 underline-offset-4">15min</span>
                 <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Fast Delivery</span>
               </div>
             </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex-1 w-full max-w-xl aspect-[4/3] relative"
        >
          <div className="absolute inset-0 bg-emerald-100 rounded-[4rem] rotate-3 -z-10" />
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/1659d5fc-7164-4b0f-acc3-27bf0b0e3d2b/hero-bg-42eaea21-1774364282907.webp" 
            alt="Hero"
            className="w-full h-full object-cover rounded-[4rem] shadow-2xl"
          />
          
          {/* Floating elements */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-6 -left-6 bg-white p-4 rounded-3xl shadow-xl border border-gray-50 flex items-center gap-3"
          >
            <div className="bg-emerald-50 p-2 rounded-2xl">
              <Leaf className="text-emerald-600" size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-black text-gray-900">100% Organic</span>
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">No Pesticides</span>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            className="absolute -bottom-6 -right-6 bg-white p-4 rounded-3xl shadow-xl border border-gray-50 flex items-center gap-3"
          >
            <div className="bg-orange-50 p-2 rounded-2xl">
              <Zap className="text-orange-500" size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-black text-gray-900">Flash Sale</span>
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">Ending Soon</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}