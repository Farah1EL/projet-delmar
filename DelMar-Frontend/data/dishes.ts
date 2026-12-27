export type Dish = { id: number; name: string; category: string; description: string; price: number; image: string; tag?: string };
export const dishes: Dish[] = [
 { id:1, name:'Grilled Sea Bass', category:'Fish', description:'Fresh sea bass, herbs, lemon and olive oil.', price:145, image:'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=900', tag:'Chef choice' },
 { id:2, name:'Seafood Pasta', category:'Pasta', description:'Creamy Mediterranean pasta with fresh seafood.', price:120, image:'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=900', tag:'Popular' },
 { id:3, name:'Garlic Shrimp', category:'Seafood', description:'Pan-seared shrimp with garlic and parsley.', price:110, image:'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=900' },
 { id:4, name:'Salmon Bowl', category:'Fish', description:'Salmon, seasonal vegetables and citrus dressing.', price:135, image:'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=900' },
 { id:5, name:'Seafood Paella', category:'Seafood', description:'Spanish rice with mussels, shrimp and saffron.', price:160, image:'https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=900', tag:'Special' },
 { id:6, name:'Fresh Lemonade', category:'Drinks', description:'Freshly squeezed lemon with mint.', price:28, image:'https://images.unsplash.com/photo-1513558161293-cZBzZy0d0f?w=900' }
];
export const categories = ['All','Fish','Seafood','Pasta','Drinks'];
