
export interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: 'Tea' | 'Snacks' | 'Special';
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  text: string;
  rating: number;
}
