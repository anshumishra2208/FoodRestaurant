
const restaurants = [
  { id: 1, name: 'Spice Route', cuisine: 'Indian', city: 'Delhi', format: 'dine-in', rating: 4.7, price: 2, deliveryFee: 0, description: 'North Indian favourites and thalis.' },
  { id: 2, name: 'Pasta Corner', cuisine: 'Italian', city: 'Mumbai', format: 'delivery', rating: 4.4, price: 2, deliveryFee: 35, description: 'Fresh pasta, pizza and more.' },
  { id: 3, name: 'Sushi House', cuisine: 'Japanese', city: 'Bengaluru', format: 'dine-in', rating: 4.8, price: 3, deliveryFee: 50, description: 'Sushi rolls and Japanese bowls.' },
  { id: 4, name: 'Taco Town', cuisine: 'Mexican', city: 'Delhi', format: 'takeaway', rating: 4.2, price: 1, deliveryFee: 0, description: 'Tacos, burritos and quick bites.' },
  { id: 5, name: 'Chai & Chat', cuisine: 'Indian', city: 'Pune', format: 'delivery', rating: 4.5, price: 1, deliveryFee: 20, description: 'Street-food snacks, chai and sweets.' },
  { id: 6, name: 'Green Bowl', cuisine: 'Healthy', city: 'Mumbai', format: 'delivery', rating: 4.6, price: 2, deliveryFee: 0, description: 'Fresh salads and wholesome bowls.' }
];

export async function getRestaurants() {
  return restaurants;
}
