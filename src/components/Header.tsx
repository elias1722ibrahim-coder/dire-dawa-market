import { Globe, Mail, Phone, ShoppingCart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

export function Header() {
  const { toggleLanguage, t } = useLanguage();
  const { count } = useCart();

  const logoUrl = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/1659d5fc-7164-4b0f-acc3-27bf0b0e3d2b/modern-logo-for-dire-dawa-fresh-market-4c724b5c-1774364870703.webp";

  return (
    <nav className="sticky top-0 z-50 bg-emerald-950/95 backdrop-blur-2xl border-b border-emerald-800/20 py-4 shadow-2xl shadow-emerald-900/10">
      <div className="container mx-auto px-4 md:px-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative flex items-center justify-center"
          >
            <div className="absolute -inset-2 bg-emerald-500/20 blur-xl rounded-full"></div>
            <img 
              src={logoUrl} 
              alt="Dire Dawa Fresh Market Logo" 
              className="w-14 h-14 md:w-16 md:h-16 rounded-2xl object-cover border-2 border-emerald-400/30 shadow-lg relative z-10"
            />
          </motion.div>
          <div className="flex flex-col">
            <h1 className="text-xl md:text-3xl font-[900] text-white tracking-tight leading-none drop-shadow-sm flex flex-wrap gap-x-2">
              {t('marketTitle').split(' ').map((word, i) => (
                <span key={i} className={i === 1 ? 'text-emerald-400' : ''}>{word}</span>
              ))}
            </h1>
            <div className="hidden lg:flex items-center gap-6 text-[10px] text-emerald-200/60 mt-2 font-bold uppercase tracking-[0.15em]">
              <div className="flex items-center gap-2 group cursor-default">
                <Mail className="w-3.5 h-3.5 text-emerald-400 group-hover:scale-110 transition-transform" />
                <span>{t('contactEmail')}</span>
              </div>
              <div className="flex items-center gap-2 group cursor-default">
                <Phone className="w-3.5 h-3.5 text-emerald-400 group-hover:scale-110 transition-transform" />
                <span>+251 91 515 1722</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-4">
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 md:gap-3 bg-white/5 hover:bg-white/10 px-4 md:px-5 py-2.5 md:py-3 rounded-2xl transition-all border border-white/10 hover:border-emerald-500/50 group backdrop-blur-md"
          >
            <Globe className="w-4 h-4 text-emerald-400 group-hover:rotate-180 transition-transform duration-700" />
            <span className="text-white font-black text-xs md:text-sm uppercase tracking-wider">{t('toggleLang')}</span>
          </button>
          
          {count > 0 && (
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center gap-2 md:gap-3 bg-emerald-500 text-white px-4 md:px-5 py-2.5 md:py-3 rounded-2xl shadow-xl shadow-emerald-500/20 border border-emerald-400/30"
            >
              <ShoppingCart size={18} className="animate-pulse" />
              <span className="text-xs md:text-sm font-black tracking-tighter">{count}</span>
            </motion.div>
          )}
        </div>
      </div>
    </nav>
  );
}