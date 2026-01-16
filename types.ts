export type Category = 'lanches' | 'refrigerantes' | 'batatas';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
}

export interface CartItem extends MenuItem {
  cartId: string;
  quantity: number;
  observation: string;
}

export interface Address {
  id: string;
  label: string; // Ex: Casa, Trabalho
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  date: string;
  status: 'delivered' | 'preparing' | 'cancelled';
  total: number;
  items: string[]; // Resumo dos itens
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  points: number; // Sistema de fidelidade
  addresses: Address[];
  orders: Order[];
}

export type ViewState = 'auth' | 'menu' | 'about' | 'profile';