import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Phone, CheckCircle2, X, Truck, Ruler } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';

export function Booking() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const { language, t: translate } = useLanguage();
  const { setDeliveryFee, deliveryFee } = useCart();
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    phone: '',
    distance: '0'
  });

  const calculateFee = (km: string) => {
    const d = parseFloat(km);
    if (d <= 3) return 30;
    if (d <= 7) return 50;
    if (d <= 12) return 80;
    return 120;
  };

  useEffect(() => {
    const fee = calculateFee(formData.distance);
    setDeliveryFee(fee);
  }, [formData.distance, setDeliveryFee]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
    toast.success(language === 'en' ? 'Delivery scheduled!' : 'የማድረሻ ጊዜ ተይዟል!');
    
    setTimeout(() => {
      setIsOpen(false);
      setStep(1);
    }, 3000);
  };

  const texts = {
    en: {
      title: 'Delivery Scheduling',
      subtitle: 'Modern delivery across Dire Dawa',
      date: 'Select Date',
      time: 'Select Time',
      address: 'Delivery Address',
      phone: 'Phone Number',
      distance: 'Distance (km)',
      fee: 'Delivery Fee',
      next: 'Next Step',
      back: 'Back',
      confirm: 'Confirm Schedule',
      success: 'Scheduled!',
      successMsg: 'We will bring your fresh items on time.',
      btn: 'Delivery'
    },
    am: {
      title: 'የማድረሻ ጊዜ',
      subtitle: 'በድሬደዋ አስተማማኝ ማድረሻ',
      date: 'ቀን ይምረጡ',
      time: 'ሰዓት ይምረጡ',
      address: 'የማድረሻ አድራሻ',
      phone: 'ስልክ ቁጥር',
      distance: 'ርቀት (ኪ.ሜ)',
      fee: 'የማድረሻ ክፍያ',
      next: 'ቀጣይ',
      back: 'ተመለስ',
      confirm: 'አረጋግጥ',
      success: 'ተይዟል!',
      successMsg: 'ትኩስ ምርቶችን በሰዓቱ እናደርሳለን።',
      btn: 'ማድረሻ'
    }
  };

  const t = texts[language];

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-24 right-4 bg-white/90 backdrop-blur-md text-gray-900 px-4 py-3 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] font-bold flex items-center gap-3 hover:bg-emerald-600 hover:text-white transition-all z-40 border border-gray-100 group"
      >
        <Truck size={18} className="text-emerald-600 group-hover:text-white" />
        <span className="text-xs md:text-sm uppercase tracking-wider">{t.btn}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              className="relative w-full max-w-lg bg-white rounded-t-[3rem] sm:rounded-[2.5rem] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-8 p-3 hover:bg-gray-100 rounded-full transition-colors z-10 text-gray-400"
              >
                <X size={24} />
              </button>

              <div className="p-8 sm:p-10 pt-12 sm:pt-10">
                {step < 3 && (
                  <div className="mb-8">
                    <div className="flex gap-2 mb-6">
                      {[1, 2].map((i) => (
                        <div 
                          key={i} 
                          className={`h-1 flex-1 rounded-full transition-colors ${step >= i ? 'bg-emerald-600' : 'bg-gray-100'}`} 
                        />
                      ))}
                    </div>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight">{t.title}</h2>
                    <p className="text-gray-500 text-sm mt-2 font-medium">{t.subtitle}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  {step === 1 && (
                    <motion.div 
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      className="space-y-6"
                    >
                      <div className="space-y-4">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                          <Ruler size={14} className="text-emerald-500" /> {t.distance}
                        </label>
                        <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                           <input 
                            type="range" 
                            min="1" 
                            max="20" 
                            step="0.5"
                            value={formData.distance}
                            onChange={e => setFormData({...formData, distance: e.target.value})}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                          />
                          <div className="flex justify-between mt-4 text-sm font-black text-gray-900">
                            <span>{formData.distance} KM</span>
                            <span className="text-emerald-600">{deliveryFee} ETB Fee</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{t.date}</label>
                          <input 
                            required
                            type="date" 
                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-bold"
                            value={formData.date}
                            onChange={e => setFormData({...formData, date: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{t.time}</label>
                          <select 
                            required
                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-bold appearance-none"
                            value={formData.time}
                            onChange={e => setFormData({...formData, time: e.target.value})}
                          >
                            <option value="">Time</option>
                            <option value="morning">Morning</option>
                            <option value="afternoon">Afternoon</option>
                            <option value="evening">Evening</option>
                          </select>
                        </div>
                      </div>

                      <button 
                        type="button"
                        onClick={() => setStep(2)}
                        disabled={!formData.date || !formData.time}
                        className="w-full bg-gray-900 text-white font-black py-5 rounded-3xl hover:bg-black transition-all mt-6 disabled:opacity-50 text-sm uppercase tracking-widest shadow-xl shadow-gray-100"
                      >
                        {t.next}
                      </button>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div 
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      className="space-y-6"
                    >
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                          <MapPin size={14} className="text-emerald-500" /> {t.address}
                        </label>
                        <textarea 
                          required
                          rows={3}
                          className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-5 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-medium"
                          value={formData.address}
                          onChange={e => setFormData({...formData, address: e.target.value})}
                          placeholder="Your specific location in Dire Dawa..."
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                          <Phone size={14} className="text-emerald-500" /> {t.phone}
                        </label>
                        <input 
                          required
                          type="tel"
                          placeholder="+251 ..."
                          className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-5 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-medium"
                          value={formData.phone}
                          onChange={e => setFormData({...formData, phone: e.target.value})}
                        />
                      </div>

                      <div className="flex gap-4 mt-8">
                        <button 
                          type="button"
                          onClick={() => setStep(1)}
                          className="flex-1 bg-gray-100 text-gray-500 font-bold py-5 rounded-3xl hover:bg-gray-200 transition-all text-xs uppercase tracking-widest"
                        >
                          {t.back}
                        </button>
                        <button 
                          type="submit"
                          className="flex-[2] bg-emerald-600 text-white font-black py-5 rounded-3xl hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100 text-xs uppercase tracking-widest"
                        >
                          {t.confirm}
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div 
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-center py-16"
                    >
                      <div className="w-24 h-24 bg-emerald-50 text-emerald-600 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-inner">
                        <CheckCircle2 size={48} />
                      </div>
                      <h2 className="text-3xl font-black text-gray-900 mb-4">{t.success}</h2>
                      <p className="text-gray-500 max-w-xs mx-auto text-sm font-medium leading-relaxed">{t.successMsg}</p>
                    </motion.div>
                  )}
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}