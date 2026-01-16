import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // --- LANCHES ---
  {
    id: '1',
    name: 'X Tudo',
    description: 'O clássico completo: hambúrguer artesanal, bacon crocante, ovo, presunto, queijo, alface, tomate, milho e batata palha.',
    price: 32.90,
    category: 'lanches',
    image: 'https://images.unsplash.com/photo-1568901349-1523643600974?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '2',
    name: 'X Tudo Duplo',
    description: 'Para quem tem fome de leão: dois hambúrgueres, dobro de queijo, bacon, ovo, presunto, salada completa e molho especial.',
    price: 42.90,
    category: 'lanches',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '3',
    name: 'X Bacon',
    description: 'Hambúrguer suculento coberto com generosas fatias de bacon crocante e queijo derretido.',
    price: 28.00,
    category: 'lanches',
    image: 'https://images.unsplash.com/photo-1615297348958-842831518f92?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '4',
    name: 'X Ovo',
    description: 'Hambúrguer, queijo prato derretido, ovo frito no ponto perfeito e maionese da casa.',
    price: 24.00,
    category: 'lanches',
    image: 'https://images.unsplash.com/photo-1550547660-d94952566c0b?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '5',
    name: 'X Bacon Ovo',
    description: 'A combinação perfeita: hambúrguer, bacon crocante, ovo, queijo e salada.',
    price: 30.00,
    category: 'lanches',
    image: 'https://images.unsplash.com/photo-1607013251379-e6eecfffe234?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '6',
    name: 'Dog Especial',
    description: 'Pão macio, duas salsichas, molho especial, purê de batata, milho, vinagrete e batata palha.',
    price: 22.00,
    category: 'lanches',
    image: 'https://images.unsplash.com/photo-1612392062631-94dd858cba88?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '7',
    name: 'Churrasco Tudo',
    description: 'Filé de carne macia acebolada, queijo, bacon, ovo, presunto e salada no pão de hambúrguer.',
    price: 35.00,
    category: 'lanches',
    image: 'https://images.unsplash.com/photo-1603064752734-4c48eff53d05?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '8',
    name: 'Frango Tudo',
    description: 'Filé de frango grelhado, bacon, ovo, queijo, presunto, milho e salada fresca.',
    price: 31.00,
    category: 'lanches',
    image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '9',
    name: 'Triplo Bacon Cheddar',
    description: 'Três carnes smash, montanha de bacon e muito creme de cheddar.',
    price: 45.00,
    category: 'lanches',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '10',
    name: 'X Salada Ovo',
    description: 'Hambúrguer, ovo, queijo, presunto, alface, tomate e maionese verde.',
    price: 26.00,
    category: 'lanches',
    image: 'https://images.unsplash.com/photo-1568901349-1523643600974?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '11',
    name: 'X Zero Salada',
    description: 'Pão, carne e muito queijo. Simples e delicioso para quem não gosta de verde.',
    price: 20.00,
    category: 'lanches',
    image: 'https://images.unsplash.com/photo-1550547660-d94952566c0b?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '12',
    name: 'Triplo Bacon Catupiry',
    description: 'Três hambúrgueres, tiras de bacon e o legítimo Catupiry cremoso.',
    price: 46.00,
    category: 'lanches',
    image: 'https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '13',
    name: 'X Salada Bacon Ovo',
    description: 'O equilibrio perfeito: salada fresca, bacon crocante, ovo e hambúrguer.',
    price: 32.00,
    category: 'lanches',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '14',
    name: 'X Burguer',
    description: 'O tradicional pão, carne e queijo.',
    price: 18.00,
    category: 'lanches',
    image: 'https://images.unsplash.com/photo-1568901349-1523643600974?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '15',
    name: 'X Salada Bacon',
    description: 'Hambúrguer, queijo, presunto, bacon crocante, alface e tomate.',
    price: 29.00,
    category: 'lanches',
    image: 'https://images.unsplash.com/photo-1615297348958-842831518f92?auto=format&fit=crop&w=400&q=80'
  },

  // --- BEBIDAS ---
  {
    id: '16',
    name: 'Guaraná Antarctica 1L',
    description: 'Garrafa de 1 litro, gelada.',
    price: 12.00,
    category: 'refrigerantes',
    image: 'https://images.unsplash.com/photo-1596706060370-d996901846c8?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '17',
    name: 'Guaraná Antarctica Lata',
    description: 'Lata 350ml.',
    price: 6.00,
    category: 'refrigerantes',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '18',
    name: 'Coca Lata',
    description: 'Lata 350ml.',
    price: 6.00,
    category: 'refrigerantes',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '19',
    name: 'Coca Cola 2L',
    description: 'Garrafa 2 litros para compartilhar.',
    price: 18.00,
    category: 'refrigerantes',
    image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '20',
    name: 'Jaboti Guaraná 2L',
    description: 'O sabor da tradição em tamanho família.',
    price: 14.00,
    category: 'refrigerantes',
    image: 'https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&w=400&q=80'
  },

  // --- BATATA RECHEADA ---
  {
    id: '21',
    name: 'Batata Recheada de Frango',
    description: 'Batata assada gigante recheada com estrogonofe de frango cremoso e batata palha.',
    price: 26.00,
    category: 'batatas',
    image: 'https://images.unsplash.com/photo-1630384060421-a4323ce66b01?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '22',
    name: 'Batata Recheada Bovina',
    description: 'Batata assada recheada com carne moída especial, molho vermelho e queijo gratinado.',
    price: 28.00,
    category: 'batatas',
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '23',
    name: 'Batata Recheada Bacon e Queijo',
    description: 'A favorita! Muita mussarela, cheddar e cubos de bacon crocantes.',
    price: 29.00,
    category: 'batatas',
    image: 'https://images.unsplash.com/photo-1541592106-36f520522746?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '24',
    name: 'Batata Recheada Presunto e Queijo',
    description: 'Clássico recheio de presunto e mussarela com toque de orégano.',
    price: 25.00,
    category: 'batatas',
    image: 'https://images.unsplash.com/photo-1630384060421-a4323ce66b01?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '25',
    name: 'Batata Recheada Calabresa',
    description: 'Recheio generoso de calabresa acebolada e catupiry.',
    price: 26.00,
    category: 'batatas',
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=400&q=80'
  }
];

export const DELIVERY_FEE = 8.00;
export const RESTAURANT_ADDRESS = "Av. das Chamas, 1234 - Centro, Saboroso City - SC";
export const RESTAURANT_COORDS = "https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&w=800&q=80"; // Map-like image