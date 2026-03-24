import { MessageCircle, ShoppingBag, CreditCard, Smartphone, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { PaymentMethod } from '../types';

const PAYMENT_METHODS: { id: PaymentMethod; icon: any; color: string; label: string }[] = [
  { id: 'TELEBIRR', icon: Smartphone, color: 'text-blue-500', label: 'Telebirr' },
  { id: 'EBIRR', icon: CreditCard, color: 'text-purple-500', label: 'E-Birr' },
];

export function CheckoutBar() {
  const { total, count, items, paymentMethod, setPaymentMethod, deliveryFee } = useCart();
  const { t, language } = useLanguage();
  const phone = "251915151722";

  const handleWhatsApp = () => {
    if (count === 0) {
      toast.error(t('emptyCart'));
      return;
    }

    const greeting = t('orderGreeting');
    const itemsLabel = t('itemCountLabel');
    const totalLabel = t('totalPriceLabel');
    const deliveryLabel = t('deliveryLabel');
    const paymentLabel = t('paymentLabel');
    const nl = String.fromCharCode(10);
    
    const itemsList = items.map(item => {
      const name = language === 'en' ? item.product.name.en : item.product.name.am;
      const unit = language === 'en' ? item.product.unit.en : item.product.unit.am;
      return `- ${name}: ${item.quantity} ${unit}`;
    }).join(nl);

    const paymentMethodText = t(paymentMethod);
    
    const message = `${greeting}${nl}${nl}*${itemsLabel}*${nl}${itemsList}${nl}${nl}*${totalLabel}* ${total} ETB${nl}*${deliveryLabel}* ${deliveryFee} ETB${nl}*Final Total:* ${total + deliveryFee} ETB${nl}${nl}*${paymentLabel}* ${paymentMethodText} (0915151722)`;

    const encoded = encodeURIComponent(message);
    window.open("https://wa.me/" + phone + "?text=" + encoded, '_blank');
  };

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          className="fixed bottom-0 inset-x-0 z-40 p-4 pb-10 md:p-8"
        >
          <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-3xl text-gray-900 rounded-[3.5rem] shadow-[0_40px_100px_rgba(0,0,0,0.25)] p-6 md:p-8 border border-white/80 ring-1 ring-black/5">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span className="text-[11px] uppercase tracking-[0.2em] font-black text-gray-500">
                      {t('selectPayment')}
                    </span>
                  </div>
                  <span className="text-[11px] font-black text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-2xl border border-emerald-100/50">
                    Send to: 0915151722
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {PAYMENT_METHODS.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={`flex items-center justify-center gap-4 p-4 rounded-[1.75rem] transition-all border-2 ${
                        paymentMethod === method.id
                          ? 'bg-emerald-600 border-emerald-600 text-white shadow-xl shadow-emerald-500/20'
                          : 'bg-gray-50 border-transparent text-gray-500 hover:bg-gray-100'
                      }`}
                    >
                      <method.icon className={`w-6 h-6 ${paymentMethod === method.id ? 'text-white' : method.color}`} />
                      <span className="text-[13px] font-black uppercase tracking-widest">
                        {method.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-2">
                <div className="flex items-center gap-6 w-full md:w-auto">
                  <div className="bg-emerald-600 p-5 rounded-[2rem] text-white shadow-xl shadow-emerald-200 hidden sm:block">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div className="flex flex-col w-full">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-[900] text-gray-900 tracking-tighter">{total + deliveryFee}</span>
                      <span className="text-sm font-black text-emerald-600 uppercase tracking-widest">ETB</span>
                    </div>
                    <div className="flex items-center gap-3 text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mt-1">
                      <span className="bg-gray-100 px-2 py-0.5 rounded-lg">{count} {t('items')}</span>
                      {deliveryFee > 0 && (
                        <>
                          <span className="text-gray-200 font-normal">|</span>
                          <span className="text-emerald-500">Delivery: {deliveryFee} ETB</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleWhatsApp}
                  className="w-full md:w-auto bg-gray-950 hover:bg-emerald-600 text-white font-black py-5 px-12 rounded-[2.5rem] flex items-center justify-center gap-4 transition-all duration-300 active:scale-95 shadow-2xl shadow-gray-200 group"
                >
                  <MessageCircle className="w-6 h-6 fill-white group-hover:scale-110 transition-transform" />
                  <span className="uppercase tracking-[0.2em] text-sm font-black">{t('orderViaWhatsApp')}</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}