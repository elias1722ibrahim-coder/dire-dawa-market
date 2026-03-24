import { MapPin, Phone, Mail, Share2, Globe, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

export function Footer() {
  const { t, language } = useLanguage();
  
  return (
    <footer className="bg-white border-t border-gray-100 mt-20 pb-32 md:pb-16 pt-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-100 to-transparent" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-8 text-emerald-600">
              <div className="w-10 h-10 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-emerald-100">
                <Globe size={20} />
              </div>
              <h4 className="text-2xl font-black text-gray-900 tracking-tight">{t('marketTitle')}</h4>
            </div>
            <p className="text-gray-400 max-w-md leading-relaxed mb-10 text-sm font-medium">
              {language === 'en' 
                ? 'Pioneering fresh food delivery in Dire Dawa with 100% organic local produce. We bridge the gap between farmers and your table with technology and care.'
                : 'በድሬዳዋ ትኩስ የምግብ አቅርቦትን በ100% ኦርጋኒክ የሀገር ውስጥ ምርቶች ፈር ቀዳጅ። በቴክኖሎጂ እና በጥንቃቄ በገበሬዎች እና በማዕድዎ መካከል ያለውን ልዩነት እናጥባለን።'}
            </p>
            <div className="flex gap-4">
              {[Share2, Globe, Send].map((Icon, i) => (
                <motion.button 
                  key={i} 
                  whileHover={{ y: -5, backgroundColor: '#10b981', color: '#fff' }}
                  className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center text-gray-400 transition-all cursor-pointer"
                >
                  <Icon className="w-5 h-5" />
                </motion.button>
              ))}
            </div>
          </div>
          
          <div>
            <h5 className="text-[10px] font-black text-gray-900 uppercase tracking-[0.2em] mb-8">Quick Navigation</h5>
            <ul className="space-y-4 text-gray-500 font-bold text-sm">
              {['Marketplace', 'Our Story', 'Delivery Areas', 'Support Center'].map((link) => (
                <li key={link} className="hover:text-emerald-600 transition-colors cursor-pointer flex items-center gap-2 group">
                  <div className="w-1 h-1 bg-transparent group-hover:bg-emerald-600 rounded-full transition-all" />
                  {link}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h5 className="text-[10px] font-black text-gray-900 uppercase tracking-[0.2em] mb-8">Contact Expert</h5>
            <ul className="space-y-6 text-gray-500 font-bold text-sm">
              <li className="flex items-start gap-4">
                <div className="bg-emerald-50 p-2.5 rounded-xl">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                </div>
                <span className="leading-relaxed">Dire Dawa, Kebele 02<br/><span className="text-gray-300 font-medium">Ethiopia</span></span>
              </li>
              <li className="flex items-center gap-4">
                <div className="bg-emerald-50 p-2.5 rounded-xl">
                  <Phone className="w-4 h-4 text-emerald-600" />
                </div>
                <span>+251 91 515 1722</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="bg-emerald-50 p-2.5 rounded-xl">
                  <Mail className="w-4 h-4 text-emerald-600" />
                </div>
                <span className="truncate">elias1722ibrahim@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-50 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} {t('marketTitle')}</p>
          <div className="flex items-center gap-8">
             <span className="hover:text-gray-900 cursor-pointer">Privacy</span>
             <span className="hover:text-gray-900 cursor-pointer">Terms</span>
             <span className="text-emerald-600">Modern Fresh Market Experience</span>
          </div>
        </div>
      </div>
    </footer>
  );
}