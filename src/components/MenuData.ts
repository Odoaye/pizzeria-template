export const menuItems = [
  {
    id: '1',
    name: 'Pepperoni',
    description: 'Classic Italian pepperoni with mozzarella on a rich tomato base.',
    price: 4500,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop&q=80',
  },
  {
    id: '2',
    name: 'Royal',
    description: 'A regal blend of premium meats, olives, and double cheese.',
    price: 5500,
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop&q=80',
  },
  {
    id: '3',
    name: 'Di Margherita',
    description: 'Fresh basil, mozzarella, and our signature tomato sauce.',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop&q=80',
  },
  {
    id: '4',
    name: 'Cocktail Menu',
    description: 'A party favorite with sausage, sweet corn, and a hint of spice.',
    price: 4800,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop&q=80',
  },
  {
    id: '5',
    name: 'Additional Menu',
    description: "Our chef's special rotating slice. Ask for today's pick.",
    price: 4000,
    image: 'https://images.unsplash.com/photo-1593504049359-74330189a345?w=400&h=300&fit=crop&q=80',
  },
  {
    id: '6',
    name: 'Fruits Di Maria Bianca',
    description: 'White base with garlic, ricotta, and roasted Mediterranean vegetables.',
    price: 4200,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&q=80',
  },
  {
    id: '7',
    name: 'Calamari Crunch',
    description: 'Crispy calamari rings over a spicy arrabbiata sauce base.',
    price: 6000,
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983832?w=400&h=300&fit=crop&q=80',
  },
  {
    id: '8',
    name: 'Tropical Heat',
    description: 'Sweet pineapple chunks with fiery jalapeños and spicy chicken.',
    price: 5000,
    image: 'https://images.unsplash.com/photo-1565710835134-1697acc18869?w=400&h=300&fit=crop&q=80',
  },
  {
    id: '9',
    name: 'Bangkok Tuna',
    description: 'Spicy tuna, red onions, and fresh cilantro with an Asian twist.',
    price: 5500,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop&q=80',
  },
  {
    id: '10',
    name: 'Smoky BBQ Chicken',
    description: 'Grilled chicken, red onions, and our house-made smoky BBQ sauce.',
    price: 4800,
    image: 'https://images.unsplash.com/photo-1594007654729-cd4c4af579c0?w=400&h=300&fit=crop&q=80',
  },
  {
    id: '11',
    name: 'Grand Four',
    description: 'Four distinct quarters: meat, veggie, cheese, and spicy supreme.',
    price: 6500,
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=400&h=300&fit=crop&q=80',
  },
  {
    id: '12',
    name: 'Chicken Supreme',
    description: 'Loaded with tender chicken breast, bell peppers, and mushrooms.',
    price: 5200,
    image: 'https://images.unsplash.com/photo-1571066811602-716837d681de?w=400&h=300&fit=crop&q=80',
  },
  {
    id: '13',
    name: 'Meat Feast',
    description: 'The ultimate carnivore delight: beef, sausage, pepperoni, and bacon.',
    price: 6500,
    image: 'https://images.unsplash.com/photo-1548869206-a936523d9b41?w=400&h=300&fit=crop&q=80',
  },
];

export interface Pizza {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}
