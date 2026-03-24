import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    marketTitle: 'Dire Dawa Fresh Market',
    contactEmail: 'elias1722ibrahim@gmail.com',
    toggleLang: 'Amharic',
    total: 'Total:',
    items: 'items',
    orderViaWhatsApp: 'Order via WhatsApp',
    emptyCart: 'Your cart is empty!',
    addedToCart: 'Added to cart',
    removedFromCart: 'Removed from cart',
    orderGreeting: 'Hello! I want to order from Dire Dawa Fresh Market.',
    itemCountLabel: 'Items:',
    totalPriceLabel: 'Subtotal:',
    deliveryLabel: 'Delivery Fee:',
    paymentMethod: 'Payment Method',
    selectPayment: 'Pay with 0915151722',
    EBIRR: 'E-Birr',
    TELEBIRR: 'Telebirr',
    paymentLabel: 'Payment Method:',
    distance: 'Distance (km)',
    calculateFee: 'Calculate Delivery Fee',
    scheduleBtn: 'Delivery Options',
    locationHint: 'Select distance from our market'
  },
  am: {
    marketTitle: 'ድሬደዋ ፍሬሽ ማርኬት',
    contactEmail: 'elias1722ibrahim@gmail.com',
    toggleLang: 'English',
    total: 'ጠቅላላ ዋጋ:',
    items: 'ዕቃዎች',
    orderViaWhatsApp: 'በዋትስአፕ እዘዝ',
    emptyCart: 'ቅርጫትዎ ባዶ ነው!',
    addedToCart: 'ወደ ቅርጫት ተጨምሯል',
    removedFromCart: 'ከቅርጫት ተቀንሷል',
    orderGreeting: 'ሰላም! ከድሬደዋ ፍሬሽ ማርኬት ማዘዝ እፈልጋለሁ።',
    itemCountLabel: 'የዕቃዎች ብዛት:',
    totalPriceLabel: 'ጠቅላላ ዋጋ:',
    deliveryLabel: 'የማድረሻ ክፍያ:',
    paymentMethod: 'የክፍያ ዘዴ',
    selectPayment: 'በ 0915151722 ይክፈሉ',
    EBIRR: 'ኢ-ብር',
    TELEBIRR: 'ቴሌ-ብር',
    paymentLabel: 'የክፍያ ዘዴ:',
    distance: 'ርቀት (ኪ.ሜ)',
    calculateFee: 'የማድረሻ ክፍያ አስላ',
    scheduleBtn: 'የማድረሻ አማራጮች',
    locationHint: 'ከርቀታችን ርቀት ይምረጡ'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'am' : 'en'));
  };

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
}