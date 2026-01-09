
import { MenuItem, Testimonial } from './types';

export const MENU_ITEMS: MenuItem[] = [
  { 
    id: 1, 
    name: "आरोग्य अमृततुल्य चहा", 
    price: 10, 
    category: 'Special', 
    image: 'https://images.unsplash.com/photo-1544787210-2211d44b505b?auto=format&fit=crop&q=80&w=600' 
  },
  { 
    id: 2, 
    name: "जयशंकर मका चिवडा (पाव किलो)", 
    price: 80, 
    category: 'Snacks', 
    image: 'https://images.unsplash.com/photo-1605333396915-47ed6b68a00e?auto=format&fit=crop&q=80&w=600' 
  },
  { 
    id: 3, 
    name: "जयशंकर मुद्दा शेंगा चटणी (पाव किलो)", 
    price: 80, 
    category: 'Snacks', 
    image: 'https://images.unsplash.com/photo-1511130544501-831613768393?auto=format&fit=crop&q=80&w=600' 
  },
  { 
    id: 4, 
    name: "बिस्कीट", 
    price: 5, 
    category: 'Snacks', 
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=600' 
  },
];

export const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1544787210-2211d44b505b?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1594631252845-29fc4586c562?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=400",
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "अभिजीत कुलकर्णी", text: "मोहोळमधील सर्वात उत्तम चहा! इथली चव आणि स्वच्छता मनाला भावते.", rating: 5 },
  { id: 2, name: "स्नेहा पाटील", text: "अमृततुल्य चहा आणि जयशंकर स्पेशल चिवडा म्हणजे सुख! संध्याकाळी इथे चहा पिणं म्हणजे एक सोहळाच असतो.", rating: 5 },
  { id: 3, name: "रविंद्र जाधव", text: "अस्सल चव! जयशंकर हॉटेलचा चिवडा आणि मुद्दा शेंगा चटणी इथे मिळते हे खूपच भारी आहे!", rating: 4 },
];
