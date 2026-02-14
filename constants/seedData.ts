import { Dish } from "@/types";

export const SEED_DISHES: Omit<Dish, "id">[] = [
  {
    name: "Truffle Mushroom Risotto",
    restaurant: "Casa Bella",
    cuisineTags: ["Italian", "Risotto"],
    description:
      "Creamy arborio rice with wild mushrooms, finished with truffle oil and aged parmesan.",
    imageUrl:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600",
    price: "$18.99",
    rating: 4.7,
    calories: 520,
    isVegetarian: true,
    isVegan: false,
    isGlutenFree: true,
  },
  {
    name: "Spicy Tuna Poke Bowl",
    restaurant: "Wave Kitchen",
    cuisineTags: ["Hawaiian", "Japanese"],
    description:
      "Fresh ahi tuna with avocado, edamame, and spicy sriracha mayo over sushi rice.",
    imageUrl:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600",
    price: "$16.50",
    rating: 4.5,
    calories: 450,
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: true,
  },
  {
    name: "Wood-Fired Margherita",
    restaurant: "Brick & Flame",
    cuisineTags: ["Italian", "Pizza"],
    description:
      "San Marzano tomatoes, fresh mozzarella, basil, and olive oil on a blistered crust.",
    imageUrl:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600",
    price: "$14.99",
    rating: 4.8,
    calories: 680,
    isVegetarian: true,
    isVegan: false,
    isGlutenFree: false,
  },
  {
    name: "Korean Fried Chicken Tacos",
    restaurant: "Seoul Street",
    cuisineTags: ["Korean", "Fusion"],
    description:
      "Crispy gochujang-glazed chicken in soft corn tortillas with kimchi slaw.",
    imageUrl:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600",
    price: "$13.99",
    rating: 4.6,
    calories: 580,
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
  },
  {
    name: "Avocado Toast Deluxe",
    restaurant: "Morning Light Cafe",
    cuisineTags: ["Brunch", "Healthy"],
    description:
      "Sourdough topped with smashed avocado, poached eggs, chili flakes, and microgreens.",
    imageUrl:
      "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=600",
    price: "$12.99",
    rating: 4.3,
    calories: 380,
    isVegetarian: true,
    isVegan: false,
    isGlutenFree: false,
  },
  {
    name: "Tonkotsu Ramen",
    restaurant: "Noodle House",
    cuisineTags: ["Japanese", "Ramen"],
    description:
      "Rich pork bone broth with chashu, soft-boiled egg, nori, and thin noodles.",
    imageUrl:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600",
    price: "$15.99",
    rating: 4.7,
    calories: 720,
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
  },
  {
    name: "Butter Chicken",
    restaurant: "Spice Garden",
    cuisineTags: ["Indian", "Curry"],
    description:
      "Tender chicken in a rich tomato and butter sauce, served with garlic naan.",
    imageUrl:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",
    price: "$16.99",
    rating: 4.6,
    calories: 650,
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
  },
  {
    name: "Acai Bowl",
    restaurant: "Sunrise Juicery",
    cuisineTags: ["Brazilian", "Healthy"],
    description:
      "Blended acai with granola, fresh berries, banana, coconut flakes, and honey drizzle.",
    imageUrl:
      "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600",
    price: "$11.99",
    rating: 4.4,
    calories: 340,
    isVegetarian: true,
    isVegan: true,
    isGlutenFree: true,
  },
  {
    name: "Classic Smash Burger",
    restaurant: "Patty Shack",
    cuisineTags: ["American", "Burger"],
    description:
      "Double smashed patties with American cheese, pickles, onions, and special sauce.",
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    price: "$13.49",
    rating: 4.5,
    calories: 780,
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
  },
  {
    name: "Pad Thai",
    restaurant: "Bangkok Bistro",
    cuisineTags: ["Thai", "Noodles"],
    description:
      "Stir-fried rice noodles with shrimp, peanuts, bean sprouts, and tamarind sauce.",
    imageUrl:
      "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600",
    price: "$14.50",
    rating: 4.4,
    calories: 550,
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: true,
  },
  {
    name: "Mediterranean Falafel Wrap",
    restaurant: "Olive Branch",
    cuisineTags: ["Mediterranean", "Wrap"],
    description:
      "Crispy falafel with hummus, tahini, pickled turnips, and fresh veggies in warm pita.",
    imageUrl:
      "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600",
    price: "$11.99",
    rating: 4.3,
    calories: 480,
    isVegetarian: true,
    isVegan: true,
    isGlutenFree: false,
  },
  {
    name: "Lobster Roll",
    restaurant: "Coastal Catch",
    cuisineTags: ["Seafood", "American"],
    description:
      "Fresh Maine lobster tossed in lemon butter on a toasted split-top bun.",
    imageUrl:
      "https://images.unsplash.com/photo-1559742811-822aa886c9bf?w=600",
    price: "$24.99",
    rating: 4.8,
    calories: 420,
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
  },
  {
    name: "Green Curry",
    restaurant: "Thai Orchid",
    cuisineTags: ["Thai", "Curry"],
    description:
      "Fragrant green curry with bamboo shoots, Thai basil, and coconut milk over jasmine rice.",
    imageUrl:
      "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600",
    price: "$15.50",
    rating: 4.5,
    calories: 590,
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: true,
  },
  {
    name: "Sushi Platter Deluxe",
    restaurant: "Zen Roll",
    cuisineTags: ["Japanese", "Sushi"],
    description:
      "Chef's selection of 12 pieces including salmon, tuna, yellowtail, and uni nigiri.",
    imageUrl:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600",
    price: "$28.99",
    rating: 4.9,
    calories: 480,
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: true,
  },
  {
    name: "Churros con Chocolate",
    restaurant: "Dulce Vida",
    cuisineTags: ["Spanish", "Dessert"],
    description:
      "Crispy cinnamon-sugar churros served with rich dark chocolate dipping sauce.",
    imageUrl:
      "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600",
    price: "$8.99",
    rating: 4.6,
    calories: 420,
    isVegetarian: true,
    isVegan: false,
    isGlutenFree: false,
  },
  {
    name: "Lamb Shawarma Plate",
    restaurant: "The Pita House",
    cuisineTags: ["Middle Eastern", "Grill"],
    description:
      "Slow-roasted spiced lamb with garlic sauce, pickles, and fluffy rice pilaf.",
    imageUrl:
      "https://images.unsplash.com/photo-1561651188-d207bbec4ec3?w=600",
    price: "$17.99",
    rating: 4.5,
    calories: 680,
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: true,
  },
  {
    name: "Tiramisu",
    restaurant: "Dolce Momento",
    cuisineTags: ["Italian", "Dessert"],
    description:
      "Layers of espresso-soaked ladyfingers with mascarpone cream and cocoa dust.",
    imageUrl:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600",
    price: "$9.99",
    rating: 4.7,
    calories: 380,
    isVegetarian: true,
    isVegan: false,
    isGlutenFree: false,
  },
  {
    name: "BBQ Pulled Pork Sandwich",
    restaurant: "Smokehouse 44",
    cuisineTags: ["American", "BBQ"],
    description:
      "Slow-smoked pulled pork with tangy BBQ sauce, coleslaw on a brioche bun.",
    imageUrl:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600",
    price: "$14.99",
    rating: 4.4,
    calories: 720,
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
  },
  {
    name: "Veggie Buddha Bowl",
    restaurant: "Green Table",
    cuisineTags: ["Healthy", "Bowl"],
    description:
      "Quinoa, roasted sweet potato, chickpeas, avocado, kale, and tahini dressing.",
    imageUrl:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
    price: "$13.99",
    rating: 4.5,
    calories: 420,
    isVegetarian: true,
    isVegan: true,
    isGlutenFree: true,
  },
  {
    name: "Dim Sum Basket",
    restaurant: "Golden Dragon",
    cuisineTags: ["Chinese", "Dim Sum"],
    description:
      "Assorted steamed dumplings: har gow, siu mai, and BBQ pork buns with dipping sauce.",
    imageUrl:
      "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600",
    price: "$16.99",
    rating: 4.6,
    calories: 540,
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
  },
];
