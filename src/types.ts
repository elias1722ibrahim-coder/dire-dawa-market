export interface Product {
  id: string;
  name: {
    en: string;
    am: string;
  };
  price: number;
  image: string;
  unit: {
    en: string;
    am: string;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type Language = 'en' | 'am';

export type PaymentMethod = 'TELEBIRR' | 'EBIRR';