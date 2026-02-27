export interface Product {
  id: string;
  name: string;
  price: string;
  categoryId: string;
}

export interface Category {
  id: string;
  name: string;
  title: string;
  description: string;
  heroImage: string;
  products: Product[];
}

export const PRODUCTS_DATA: Record<string, Category> = {
  immunity: {
    id: 'immunity',
    name: 'Immunity (Supportive Supplements)',
    title: 'Immune System Support',
    description: 'Boost your immune system with our premium supportive supplements',
    heroImage:
      'https://images.unsplash.com/photo-1638271522560-a247d127deb8?q=80&w=1015&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    products: [
      {
        id: 'emergen-c',
        name: 'Emergen-C (Vitamin C & Electrolytes)',
        price: '$15.99',
        categoryId: 'immunity',
      },
      {
        id: 'airborne',
        name: 'Airborne (Herbal Immune Support)',
        price: '$18.50',
        categoryId: 'immunity',
      },
      {
        id: 'sambucol',
        name: 'Sambucol (Black Elderberry Syrup)',
        price: '$19.95',
        categoryId: 'immunity',
      },
      {
        id: 'zicam',
        name: 'Zicam (Zinc RapidMelts)',
        price: '$12.49',
        categoryId: 'immunity',
      },
      {
        id: 'nature-made-vit-d',
        name: 'Nature Made (Potency Vit D & Zinc)',
        price: '$11.99',
        categoryId: 'immunity',
      },
    ],
  },
  metabolism: {
    id: 'metabolism',
    name: 'Metabolism (Weight Loss & Diabetes)',
    title: 'Metabolic Health',
    description: 'Advanced solutions for weight management and metabolic control',
    heroImage:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    products: [
      {
        id: 'wegovy',
        name: 'Wegovy (Semaglutide Injection)',
        price: '$1,349.00',
        categoryId: 'metabolism',
      },
      {
        id: 'ozempic',
        name: 'Ozempic (Semaglutide Injection)',
        price: '$935.00',
        categoryId: 'metabolism',
      },
      {
        id: 'mounjaro',
        name: 'Mounjaro (Tirzepatide)',
        price: '$1,112.00',
        categoryId: 'metabolism',
      },
      {
        id: 'zepbound',
        name: 'Zepbound (Tirzepatide)',
        price: '$1,059.00',
        categoryId: 'metabolism',
      },
      {
        id: 'jardiance',
        name: 'Jardiance (Empagliflozin)',
        price: '$630.00',
        categoryId: 'metabolism',
      },
    ],
  },
  respiratory: {
    id: 'respiratory',
    name: 'Respiratory (Asthma & COPD)',
    title: 'Respiratory Health',
    description: 'Premium medications for asthma and respiratory conditions',
    heroImage:
      'https://images.unsplash.com/photo-1743767587847-08c42b31cdec?q=80&w=1655&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    products: [
      {
        id: 'ventolin-hfa',
        name: 'Ventolin HFA (Albuterol)',
        price: '$58.00',
        categoryId: 'respiratory',
      },
      {
        id: 'symbicort',
        name: 'Symbicort (Budesonide/Formoterol)',
        price: '$320.00',
        categoryId: 'respiratory',
      },
      {
        id: 'trelegy',
        name: 'Trelegy Ellipta (Triple Therapy)',
        price: '$918.00',
        categoryId: 'respiratory',
      },
      {
        id: 'spiriva',
        name: 'Spiriva Respimat (Tiotropium)',
        price: '$625.00',
        categoryId: 'respiratory',
      },
      {
        id: 'advair',
        name: 'Advair Diskus (Fluticasone/Salmeterol)',
        price: '$185.00',
        categoryId: 'respiratory',
      },
    ],
  },
  skin: {
    id: 'skin',
    name: 'Skin (Dermatological)',
    title: 'Dermatological Care',
    description: 'Professional-grade skincare and dermatological treatments',
    heroImage:
      'https://images.unsplash.com/photo-1713085085470-fba013d67e65?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    products: [
      {
        id: 'retin-a',
        name: 'Retin-A (Tretinoin Cream)',
        price: '$128.00',
        categoryId: 'skin',
      },
      {
        id: 'differin',
        name: 'Differin (Adapalene Gel)',
        price: '$15.49',
        categoryId: 'skin',
      },
      {
        id: 'winlevi',
        name: 'Winlevi (Clascoterone)',
        price: '$740.00',
        categoryId: 'skin',
      },
      {
        id: 'finacea',
        name: 'Finacea (Azelaic Acid Foam)',
        price: '$315.00',
        categoryId: 'skin',
      },
      {
        id: 'eucerin',
        name: 'Eucerin (Advanced Repair Cream)',
        price: '$14.99',
        categoryId: 'skin',
      },
    ],
  },
  cardiovascular: {
    id: 'cardiovascular',
    name: 'Cardiovascular (Heart Health)',
    title: 'Cardiovascular Support',
    description: 'Heart health medications and cardiovascular treatments',
    heroImage:
      'https://images.unsplash.com/photo-1623134915837-d2fdb4f59035?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    products: [
      {
        id: 'lipitor',
        name: 'Lipitor (Atorvastatin)',
        price: '$127.00',
        categoryId: 'cardiovascular',
      },
      {
        id: 'eliquis',
        name: 'Eliquis (Apixaban)',
        price: '$595.00',
        categoryId: 'cardiovascular',
      },
      {
        id: 'entresto',
        name: 'Entresto (Sacubitril/Valsartan)',
        price: '$865.00',
        categoryId: 'cardiovascular',
      },
      {
        id: 'crestor',
        name: 'Crestor (Rosuvastatin)',
        price: '$210.00',
        categoryId: 'cardiovascular',
      },
      {
        id: 'plavix',
        name: 'Plavix (Clopidogrel)',
        price: '$760.00',
        categoryId: 'cardiovascular',
      },
    ],
  },
  pain: {
    id: 'pain',
    name: 'Pain Management',
    title: 'Pain Relief Solutions',
    description: 'Comprehensive pain management products for relief',
    heroImage:
      'https://images.unsplash.com/photo-1602932213623-cc17e9541bb4?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    products: [
      {
        id: 'tylenol',
        name: 'Tylenol (Acetaminophen Extra Strength)',
        price: '$12.99',
        categoryId: 'pain',
      },
      {
        id: 'advil',
        name: 'Advil (Ibuprofen Liqui-Gels)',
        price: '$15.50',
        categoryId: 'pain',
      },
      {
        id: 'aleve',
        name: 'Aleve (Naproxen Sodium)',
        price: '$10.99',
        categoryId: 'pain',
      },
      {
        id: 'voltaren',
        name: 'Voltaren Gel (Diclofenac Sodium)',
        price: '$17.75',
        categoryId: 'pain',
      },
      {
        id: 'percocet',
        name: 'Percocet (Oxycodone/Acetaminophen) - Prescription Required',
        price: '$85.00',
        categoryId: 'pain',
      },
    ],
  },
};
