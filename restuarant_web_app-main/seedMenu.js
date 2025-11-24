const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem');
require('dotenv').config();

const menuItems = [
  // Appetizers
  {
    name: 'Bruschetta',
    description: 'Grilled bread topped with fresh tomatoes, basil, garlic, and olive oil',
    price: 749,
    category: 'appetizer',
    isVegetarian: true,
    isVegan: false,
    isAvailable: true,
    preparationTime: 10,
    image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400'
  },
  {
    name: 'Chicken Wings',
    description: 'Crispy chicken wings tossed in your choice of buffalo, BBQ, or honey garlic sauce',
    price: 1079,
    category: 'appetizer',
    isVegetarian: false,
    isVegan: false,
    isAvailable: true,
    preparationTime: 15,
    image: 'https://images.unsplash.com/photo-1608039755401-742074f0548d?w=400'
  },
  {
    name: 'Spring Rolls',
    description: 'Crispy vegetable spring rolls served with sweet chili sauce',
    price: 663,
    category: 'appetizer',
    isVegetarian: true,
    isVegan: true,
    isAvailable: true,
    preparationTime: 12,
    image: 'https://images.unsplash.com/photo-1619895092538-128341789043?w=400'
  },
  {
    name: 'Mozzarella Sticks',
    description: 'Golden fried mozzarella served with marinara sauce',
    price: 829,
    category: 'appetizer',
    isVegetarian: true,
    isVegan: false,
    isAvailable: true,
    preparationTime: 10,
    image: 'https://images.unsplash.com/photo-1531749668029-2db88e4276c7?w=400'
  },

  // Main Courses
  {
    name: 'Grilled Salmon',
    description: 'Fresh Atlantic salmon grilled to perfection, served with roasted vegetables and lemon butter sauce',
    price: 2074,
    category: 'main-course',
    isVegetarian: false,
    isVegan: false,
    isAvailable: true,
    preparationTime: 25,
    image: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=400'
  },
  {
    name: 'Beef Steak',
    description: '12oz ribeye steak cooked to your preference with garlic mashed potatoes',
    price: 2738,
    category: 'main-course',
    isVegetarian: false,
    isVegan: false,
    isAvailable: true,
    preparationTime: 30,
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400'
  },
  {
    name: 'Margherita Pizza',
    description: 'Classic pizza with fresh mozzarella, tomatoes, and basil on wood-fired crust',
    price: 1410,
    category: 'main-course',
    isVegetarian: true,
    isVegan: false,
    isAvailable: true,
    preparationTime: 20,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400'
  },
  {
    name: 'Chicken Alfredo Pasta',
    description: 'Fettuccine pasta in creamy alfredo sauce with grilled chicken',
    price: 1576,
    category: 'main-course',
    isVegetarian: false,
    isVegan: false,
    isAvailable: true,
    preparationTime: 22,
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400'
  },
  {
    name: 'Veggie Buddha Bowl',
    description: 'Quinoa, roasted vegetables, avocado, and tahini dressing',
    price: 1327,
    category: 'main-course',
    isVegetarian: true,
    isVegan: true,
    isAvailable: true,
    preparationTime: 18,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'
  },
  {
    name: 'Lamb Chops',
    description: 'Grilled lamb chops with rosemary and mint sauce, served with vegetables',
    price: 2406,
    category: 'main-course',
    isVegetarian: false,
    isVegan: false,
    isAvailable: true,
    preparationTime: 28,
    image: 'https://images.unsplash.com/photo-1547637589-f54c34f5d7a4?w=400'
  },

  // Desserts
  {
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with molten center, served with vanilla ice cream',
    price: 829,
    category: 'dessert',
    isVegetarian: true,
    isVegan: false,
    isAvailable: true,
    preparationTime: 15,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400'
  },
  {
    name: 'Tiramisu',
    description: 'Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone',
    price: 746,
    category: 'dessert',
    isVegetarian: true,
    isVegan: false,
    isAvailable: true,
    preparationTime: 10,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400'
  },
  {
    name: 'Cheesecake',
    description: 'New York style cheesecake with fresh berry compote',
    price: 746,
    category: 'dessert',
    isVegetarian: true,
    isVegan: false,
    isAvailable: true,
    preparationTime: 8,
    image: 'https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=400'
  },
  {
    name: 'Ice Cream Sundae',
    description: 'Three scoops of ice cream with your choice of toppings and sauces',
    price: 663,
    category: 'dessert',
    isVegetarian: true,
    isVegan: false,
    isAvailable: true,
    preparationTime: 5,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400'
  },

  // Beverages
  {
    name: 'Fresh Orange Juice',
    description: 'Freshly squeezed orange juice',
    price: 414,
    category: 'beverage',
    isVegetarian: true,
    isVegan: true,
    isAvailable: true,
    preparationTime: 5,
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400'
  },
  {
    name: 'Cappuccino',
    description: 'Rich espresso with steamed milk and foam',
    price: 373,
    category: 'beverage',
    isVegetarian: true,
    isVegan: false,
    isAvailable: true,
    preparationTime: 5,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400'
  },
  {
    name: 'Iced Tea',
    description: 'Refreshing iced tea with lemon',
    price: 331,
    category: 'beverage',
    isVegetarian: true,
    isVegan: true,
    isAvailable: true,
    preparationTime: 3,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400'
  },
  {
    name: 'Smoothie',
    description: 'Mixed berry smoothie with banana and yogurt',
    price: 580,
    category: 'beverage',
    isVegetarian: true,
    isVegan: false,
    isAvailable: true,
    preparationTime: 5,
    image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400'
  },
  {
    name: 'Craft Beer',
    description: 'Selection of local craft beers on tap',
    price: 663,
    category: 'beverage',
    isVegetarian: true,
    isVegan: true,
    isAvailable: true,
    preparationTime: 2,
    image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400'
  },
  {
    name: 'Red Wine',
    description: 'Glass of premium red wine',
    price: 829,
    category: 'beverage',
    isVegetarian: true,
    isVegan: true,
    isAvailable: true,
    preparationTime: 2,
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400'
  }
];

const seedMenu = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected...');

    // Clear existing menu items
    await MenuItem.deleteMany();
    console.log('Existing menu items deleted');

    // Insert new menu items
    await MenuItem.insertMany(menuItems);
    console.log(`${menuItems.length} menu items seeded successfully`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding menu:', error);
    process.exit(1);
  }
};

seedMenu();
