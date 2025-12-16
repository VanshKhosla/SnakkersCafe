import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES = [
  "All", "Add Ons", "Desserts", "Shakes", "Dips", "A La Carte", "Friends Meal", "Meals & Deals (Veg)", "Meals & Deals (Non-Veg)", "Veg Pizza", "Non-Veg Pizza", "Fried Chicken & Snacks",
  "Veg Burgers", "Non-Veg Burgers", "Veg Wraps", "Non-Veg Wraps", "Salads", "Veg Sandwiches", "Non-Veg Sandwiches", "Veg Pasta", "Non-Veg Pasta",
  "Fries", "Refreshers"
];

const GOLD_GRADIENT = {
  background: "linear-gradient(90deg, #b8860b, #ffd700, #b8860b)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: "bold"
};

const GOLD_SOFT = { color: "#ffd700" };

// ⬇ SAMPLE (EMPTY) menu. You will paste your menu here later.
const menuItems = [
  {
    id: 1,
    name: "5 in 1 Snakker Box",
    category: "Meals & Deals (Veg)",
    type: "veg",
    img: "/Images/5-in-1-Snakker-Box.jpg",
    description: "1 Veg Snakker, 2 Veg Strips, 4 Cheese Balls, 1 Chocolate, 1 Cold Drink (Small).",
    variants: [{ size: "Regular", price: 219 }]
  },
  {
    id: 2,
    name: "Veg Meal-O-Deal",
    category: "Meals & Deals (Veg)",
    type: "veg",
    img: "/Images/Veg-Meal-O-Deal.jpg",
    description: "2 Crispy Paneer Burgers, 5 Cheese Corn Nuggets, 5 Cheese Balls, 2 Cold Drinks (Small).",
    variants: [{ size: "Regular", price: 399 }]
  },
  {
    id: 3,
    name: "Double Deal",
    category: "Meals & Deals (Veg)",
    type: "veg",
    img: "/Images/Double-Deal-Veg.jpg",
    description: "2 Cheese Burgers, 4 Lava Cheese Balls, Lemon/Smoky Fries, 2 Cold Drinks (Small).",
    variants: [{ size: "Regular", price: 419 }]
  },
  {
    id: 4,
    name: "Single Deal",
    category: "Meals & Deals (Non-Veg)",
    type: "nonveg",
    img: "/Images/Single-Deal.jpg",
    description: "1 pc Fried Chicken, 1 Chicken Snakker Burger, 1 Cold Drink (Small).",
    variants: [{ size: "Regular", price: 209 }]
  },
  {
    id: 5,
    name: "5 in 1 Xinger Box",
    category: "Meals & Deals (Non-Veg)",
    type: "nonveg",
    img: "/Images/5-in-1-Xinger.jpg",
    description: "1 Chicken Xinger Burger, 3 Chicken Wings, 1 Chicken Strip, 1 Chocolate, 1 Cold Drink (Small).",
    variants: [{ size: "Regular", price: 219 }]
  },
  {
    id: 6,
    name: "Meal-O-Deal",
    category: "Meals & Deals (Non-Veg)",
    type: "nonveg",
    img: "/Images/Meal-O-Deal.jpg",
    description: "2 Chicken Snakker Burgers, 1 Chicken Pop (Regular), 2 Cold Drinks (Small).",
    variants: [{ size: "Regular", price: 399 }]
  },
  {
    id: 7,
    name: "Margherita",
    category: "Veg Pizza",
    type: "veg",
    img: "/Images/Margherita.jpg",
    description: "Classic single cheese pizza topped with mixed herbs.",
    variants: [
      { size: "Regular", price: 119 },
      { size: "Medium", price: 199 },
      { size: "Large", price: 299 }
    ]
  },
  {
    id: 8,
    name: "Fresh Veggies",
    category: "Veg Pizza",
    type: "veg",
    img: "/Images/Fresh-Veggies.jpg",
    description: "Onion, capsicum and tomato topping.",
    variants: [
      { size: "Regular", price: 149 },
      { size: "Medium", price: 299 },
      { size: "Large", price: 499 }
    ]
  },
  {
    id: 9,
    name: "Farm House",
    category: "Veg Pizza",
    type: "veg",
    img: "/Images/Farm-House.jpg",
    description: "Mushroom, onion, capsicum, tomato and black olives.",
    variants: [
      { size: "Regular", price: 169 },
      { size: "Medium", price: 299 },
      { size: "Large", price: 499 }
    ]
  },
  {
    id: 10,
    name: "Paneer N Corn",
    category: "Veg Pizza",
    type: "veg",
    img: "/Images/Paneer-N-Corn.jpg",
    description: "Paneer cubes with sweet corn and veggies.",
    variants: [
      { size: "Regular", price: 199 },
      { size: "Medium", price: 349 },
      { size: "Large", price: 499 }
    ]
  },
  {
    id: 11,
    name: "Tandoori Paneer",
    category: "Veg Pizza",
    type: "veg",
    img: "/Images/Tandoori-Paneer.jpg",
    description: "Tandoori paneer with onion, capsicum and tomato.",
    variants: [
      { size: "Regular", price: 199 },
      { size: "Medium", price: 349 },
      { size: "Large", price: 499 }
    ]
  },
  {
    id: 12,
    name: "Veg Supreme",
    category: "Veg Pizza",
    type: "veg",
    img: "/Images/Veg-Supreme.jpg",
    description: "Capsicum, onion, mushroom, jalapeno and black olives.",
    variants: [
      { size: "Regular", price: 199 },
      { size: "Medium", price: 349 },
      { size: "Large", price: 499 }
    ]
  },
  {
    id: 13,
    name: "Chicken Pizza",
    category: "Non-Veg Pizza",
    type: "nonveg",
    img: "/Images/Chicken-Pizza.jpg",
    description: "Plain chicken with onion topping.",
    variants: [
      { size: "Regular", price: 159 },
      { size: "Medium", price: 299 },
      { size: "Large", price: 459 }
    ]
  },
  {
    id: 14,
    name: "Seekh Kebab Pizza",
    category: "Non-Veg Pizza",
    type: "nonveg",
    img: "/Images/Seekh-Kebab-Pizza.jpg",
    description: "Spiced seekh kebab with onion and capsicum.",
    variants: [
      { size: "Regular", price: 159 },
      { size: "Medium", price: 299 },
      { size: "Large", price: 459 }
    ]
  },
  {
    id: 15,
    name: "BBQ Chicken Pizza",
    category: "Non-Veg Pizza",
    type: "nonveg",
    img: "/Images/BBQ-Chicken-Pizza.jpg",
    description: "BBQ chicken with capsicum and corn.",
    variants: [
      { size: "Regular", price: 199 },
      { size: "Medium", price: 349 },
      { size: "Large", price: 499 }
    ]
  },
  {
    id: 16,
    name: "Peri Peri Chicken Pizza",
    category: "Non-Veg Pizza",
    type: "nonveg",
    img: "/Images/Peri-Peri-Chicken-Pizza.jpg",
    description: "Peri-peri spiced chicken with onion, capsicum and black olives.",
    variants: [
      { size: "Regular", price: 199 },
      { size: "Medium", price: 349 },
      { size: "Large", price: 499 }
    ]
  },
  {
    id: 17,
    name: "Chicken Tikka Pizza",
    category: "Non-Veg Pizza",
    type: "nonveg",
    img: "/Images/Chicken-Tikka-Pizza.jpg",
    description: "Chicken tikka with onion, tomato and capsicum.",
    variants: [
      { size: "Regular", price: 199 },
      { size: "Medium", price: 349 },
      { size: "Large", price: 499 }
    ]
  },
  {
    id: 18,
    name: "Crispy Chicken Wings",
    category: "Fried Chicken & Snacks",
    type: "nonveg",
    img: "/Images/Crispy-Chicken-Wings.jpg",
    description: "Deep-fried crispy chicken wings.",
    variants: [
      { size: "6 pcs", price: 159 },
      { size: "15 pcs", price: 359 },
      { size: "20 pcs", price: 509 }
    ]
  },
  {
    id: 19,
    name: "Hot & Crispy Chicken",
    category: "Fried Chicken & Snacks",
    type: "nonveg",
    img: "/Images/Hot-and-Crispy-Chicken.jpg",
    description: "Spicy crunchy fried chicken pieces.",
    variants: [
      { size: "4 pcs", price: 279 },
      { size: "6 pcs", price: 409 },
      { size: "8 pcs", price: 549 },
      { size: "12 pcs", price: 749 }
    ]
  },
  {
    id: 20,
    name: "Crispy Chicken Strips",
    category: "Fried Chicken & Snacks",
    type: "nonveg",
    img: "/Images/Crispy-Chicken-Strips.jpg",
    description: "Boneless chicken strips in crispy coating.",
    variants: [
      { size: "3 pcs (Crispy)", price: 149 },
      { size: "6 pcs (Crispy)", price: 279 },
      { size: "12 pcs (Crispy)", price: 509 },
      { size: "15 pcs (Crispy)", price: 599 },
      { size: "3 pcs (Lemony)", price: 159 },
      { size: "6 pcs (Lemony)", price: 289 },
      { size: "12 pcs (Lemony)", price: 519 },
      { size: "15 pcs (Lemony)", price: 609 }
    ]
  },
  {
    id: 21,
    name: "Chicken Nuggets",
    category: "Fried Chicken & Snacks",
    type: "nonveg",
    img: "/Images/Chicken-Nuggets.jpg",
    description: "Crunchy bite-sized chicken nuggets.",
    variants: [
      { size: "7 pcs", price: 139 },
      { size: "15 pcs", price: 279 },
      { size: "32 pcs", price: 519 }
    ]
  },
  {
    id: 22,
    name: "Large Chicken Popcorn",
    category: "Fried Chicken & Snacks",
    type: "nonveg",
    img: "/Images/Large-Chicken-Popcorn.jpg",
    description: "Crispy chicken popcorn.",
    variants: [
      { size: "Large Chicken Popcorn", price: 399 },
    ]
  },
  {
    id: 23,
    name: "Bucket Mania",
    category: "Fried Chicken & Snacks",
    type: "nonveg",
    img: "/Images/Large-Chicken-Popcorn.jpg",
    description: "6Pc Chk Wings,Regular Chk Pop, 4Pc Chk Strips.",
    variants: [
      { size: "Non-Veg", price: 449 },
    ]
  },
  {
    id: 24,
    name: "Friends Meal",
    category: "Friends Meal",
    type: "veg",
    img: "/Images/Friends-Meal-Veg.jpg",
    description: "2 Crispy Paneer Wraps, Cheesy Peri-Peri Fries, 2 Cold Drinks (Small).",
    variants: [{ size: "Veg", price: 459 }]
  },
  {
    id: 25,
    name: "Friends Meal",
    category: "Friends Meal",
    type: "nonveg",
    img: "/Images/Friends-Meal-Nonveg.jpg",
    description: "2 Crispy Chicken Wraps, 1 Chicken Pop (Regular), 2 Cold Drinks (Small).",
    variants: [{ size: "Non-Veg", price: 479 }]
  },
  {
    id: 26,
    name: "Veg Snakker Burger",
    type: "veg",
    category: "Veg Burgers",
    img: "/Images/Veg-Snakker-Burger.jpg",
    description: "Classic veg patty burger with soft bun and signature sauce",
    variants: [{ size: "Regular", price: 79 }],
    meals: [{ name: "Meal", includes: "Burger + Small Coke + Small Fries", price: 139 }]
  },
  {
    id: 27,
    name: "Cheesy Burger",
    type: "veg",
    category: "Veg Burgers",
    img: "/Images/Cheesy-Burger.jpg",
    description: "Veg burger loaded with melted cheese",
    variants: [{ size: "Regular", price: 99 }],
    meals: [{ name: "Meal", includes: "Burger + Small Coke + Small Fries", price: 159 }]
  },
  {
    id: 28,
    name: "Snakkey Burger",
    type: "veg",
    category: "Veg Burgers",
    img: "/Images/Snakkey-Burger.jpg",
    description: "House special veg burger with signature flavour",
    variants: [{ size: "Regular", price: 79 }],
    meals: [{ name: "Meal", includes: "Burger + Small Coke + Small Fries", price: 139 }]
  },
  {
    id: 29,
    name: "Crispy Paneer Burger",
    type: "veg",
    category: "Veg Burgers",
    img: "/Images/Crispy-Paneer-Burger.jpg",
    description: "Crispy fried paneer patty burger",
    variants: [{ size: "Regular", price: 99 }],
    meals: [{ name: "Meal", includes: "Burger + Small Coke + Small Fries", price: 159 }]
  },
  {
    id: 30,
    name: "Tandoori Paneer Burger",
    type: "veg",
    category: "Veg Burgers",
    img: "/Images/Tandoori-Paneer-Burger.jpg",
    description: "Tandoori-spiced paneer patty burger",
    variants: [{ size: "Regular", price: 119 }],
    meals: [{ name: "Meal", includes: "Burger + Small Coke + Small Fries", price: 179 }]
  },
  {
    id: 31,
    name: "Veg Maharaja Burger",
    type: "veg",
    category: "Veg Burgers",
    img: "/Images/Veg-Maharaja-Burger.jpg",
    description: "Large veg burger with heavy filling",
    variants: [{ size: "Regular", price: 149 }],
    meals: [{ name: "Meal", includes: "Burger + Small Coke + Small Fries", price: 209 }]
  },
  {
    id: 32,
    name: "Corn Burger",
    type: "veg",
    category: "Veg Burgers",
    img: "/Images/Corn-Burger.jpg",
    description: "Sweet corn patty burger",
    variants: [{ size: "Regular", price: 69 }],
    meals: [{ name: "Meal", includes: "Burger + Small Coke + Small Fries", price: 129 }]
  },
  {
    id: 33,
    name: "Veg Xinger Burger",
    type: "veg",
    category: "Veg Burgers",
    img: "/Images/Veg-Xinger-Burger.jpg",
    description: "Crispy veg fillet burger",
    variants: [{ size: "Regular", price: 49 }],
    meals: [{ name: "Meal", includes: "Burger + Small Coke + Small Fries", price: 109 }]
  },
  {
    id: 34,
    name: "Chicken Snakker Burger",
    type: "nonveg",
    category: "Non-Veg Burgers",
    img: "/Images/Chicken-Snakker-Burger.jpg",
    description: "Classic chicken patty burger",
    variants: [{ size: "Regular", price: 119 }],
    meals: [{ name: "Meal", includes: "Burger + Small Coke + Small Fries", price: 179 }]
  },
  {
    id: 35,
    name: "Tandoori Chicken Burger",
    type: "nonveg",
    category: "Non-Veg Burgers",
    img: "/Images/Tandoori-Chicken-Burger.jpg",
    description: "Tandoori-spiced chicken burger",
    variants: [{ size: "Regular", price: 129 }],
    meals: [{ name: "Meal", includes: "Burger + Small Coke + Small Fries", price: 189 }]
  },
  {
    id: 36,
    name: "BBQ Chicken Burger",
    type: "nonveg",
    category: "Non-Veg Burgers",
    img: "/Images/BBQ-Chicken-Burger.jpg",
    description: "BBQ flavoured chicken burger",
    variants: [{ size: "Regular", price: 139 }],
    meals: [{ name: "Meal", includes: "Burger + Small Coke + Small Fries", price: 199 }]
  },
  {
    id: 37,
    name: "Egg Snakker Burger",
    type: "nonveg",
    category: "Non-Veg Burgers",
    img: "/Images/Egg-Snakker-Burger.jpg",
    description: "Egg patty burger with soft bun",
    variants: [{ size: "Regular", price: 79 }],
    meals: [{ name: "Meal", includes: "Burger + Small Coke + Small Fries", price: 139 }]
  },
  {
    id: 38,
    name: "Fish Burger",
    type: "nonveg",
    category: "Non-Veg Burgers",
    img: "/Images/Fish-Burger.jpg",
    description: "Crispy fish fillet burger",
    variants: [{ size: "Regular", price: 109 }],
    meals: [{ name: "Meal", includes: "Burger + Small Coke + Small Fries", price: 169 }]
  },
  {
    id: 39,
    name: "Chicken Xinger Burger",
    type: "nonveg",
    category: "Non-Veg Burgers",
    img: "/Images/Chicken-Xinger-Burger.jpg",
    description: "Crispy fried chicken fillet burger",
    variants: [{ size: "Regular", price: 69 }],
    meals: [{ name: "Meal", includes: "Burger + Small Coke + Small Fries", price: 129 }]
  },
  {
    id: 40,
    name: "Veg Wrap",
    type: "veg",
    category: "Veg Wraps",
    img: "/Images/Veg-Wrap.jpg",
    description: "Veg wrap with signature veg filling, lettuce and onion",
    variants: [{ size: "Regular", price: 129 }],
    meals: [{ name: "Meal", includes: "Wrap + Small Coke + Small Fries", price: 189 }]
  },
  {
    id: 41,
    name: "Snakkey Veg Wrap",
    type: "veg",
    category: "Veg Wraps",
    img: "/Images/Snakkey-Veg-Wrap.jpg",
    description: "House special veg wrap with super veg patty and spicy sauce",
    variants: [{ size: "Regular", price: 129 }],
    meals: [{ name: "Meal", includes: "Wrap + Small Coke + Small Fries", price: 189 }]
  },
  {
    id: 42,
    name: "Crispy Paneer Wrap",
    type: "veg",
    category: "Veg Wraps",
    img: "/Images/Crispy-Paneer-Wrap.jpg",
    description: "Crispy paneer patty wrap with lettuce and onion",
    variants: [{ size: "Regular", price: 149 }],
    meals: [{ name: "Meal", includes: "Wrap + Small Coke + Small Fries", price: 209 }]
  },
  {
    id: 43,
    name: "Tandoori Paneer Wrap",
    type: "veg",
    category: "Veg Wraps",
    img: "/Images/Tandoori-Paneer-Wrap.jpg",
    description: "Roasted tandoori paneer wrap with veggies and hot sauce",
    variants: [{ size: "Regular", price: 159 }],
    meals: [{ name: "Meal", includes: "Wrap + Small Coke + Small Fries", price: 219 }]
  },
  {
    id: 44,
    name: "Egg Wrap",
    type: "nonveg",
    category: "Non-Veg Wraps",
    img: "/Images/Egg-Wrap.jpg",
    description: "Egg-based wrap with lettuce and onion",
    variants: [{ size: "Regular", price: 139 }],
    meals: [{ name: "Meal", includes: "Wrap + Small Coke + Small Fries", price: 199 }]
  },
  {
    id: 45,
    name: "Crispy Chicken Wrap",
    type: "nonveg",
    category: "Non-Veg Wraps",
    img: "/Images/Crispy-Chicken-Wrap.jpg",
    description: "Crispy chicken strips wrap with hot sauce and veggies",
    variants: [{ size: "Regular", price: 159 }],
    meals: [{ name: "Meal", includes: "Wrap + Small Coke + Small Fries", price: 219 }]
  },
  {
    id: 46,
    name: "Tandoori Chicken Wrap",
    type: "nonveg",
    category: "Non-Veg Wraps",
    img: "/Images/Tandoori-Chicken-Wrap.jpg",
    description: "Tandoori-marinated chicken wrap with lettuce and onion",
    variants: [{ size: "Regular", price: 169 }],
    meals: [{ name: "Meal", includes: "Wrap + Small Coke + Small Fries", price: 229 }]
  },
  {
    id: 47,
    name: "Fish Wrap",
    type: "nonveg",
    category: "Non-Veg Wraps",
    img: "/Images/Fish-Wrap.jpg",
    description: "Crispy fish strip wrap with onion and lettuce",
    variants: [{ size: "Regular", price: 179 }],
    meals: [{ name: "Meal", includes: "Wrap + Small Coke + Small Fries", price: 239 }]
  },
  {
    id: 48,
    name: "Veg Salad",
    type: "veg",
    category: "Salads",
    img: "/Images/Veg-Salad.jpg",
    description: "Fresh garden vegetables tossed lightly for a healthy bite",
    variants: [{ size: "Regular", price: 159 }]
  },
  {
    id: 49,
    name: "Paneer Tikka Salad",
    type: "veg",
    category: "Salads",
    img: "/Images/Paneer-Tikka-Salad.jpg",
    description: "Grilled paneer tikka served over fresh vegetables",
    variants: [{ size: "Regular", price: 189 }]
  },
  {
    id: 50,
    name: "Chicken Tikka Salad",
    type: "nonveg",
    category: "Salads",
    img: "/Images/Chicken-Tikka-Salad.jpg",
    description: "Tandoori chicken tikka with fresh salad mix",
    variants: [{ size: "Regular", price: 209 }]
  },
  {
    id: 51,
    name: "Chicken BBQ Salad",
    type: "nonveg",
    category: "Salads",
    img: "/Images/Chicken-BBQ-Salad.jpg",
    description: "BBQ flavoured chicken served on a bed of fresh vegetables",
    variants: [{ size: "Regular", price: 239 }]
  },
  {
    id: 52,
    name: "Fish Salad",
    type: "nonveg",
    category: "Salads",
    img: "/Images/Fish-Salad.jpg",
    description: "Crispy fish strips paired with fresh salad vegetables",
    variants: [{ size: "Regular", price: 229 }]
  },
  {
    id: 53,
    name: "Mexican Corn Sandwich",
    type: "veg",
    category: "Veg Sandwiches",
    img: "/Images/Mexican-Corn-Sandwich.jpg",
    description: "Grilled sandwich filled with Mexican spiced corn and vegetables",
    variants: [{ size: "Regular", price: 99 }],
    meals: [{ name: "Meal", includes: "Sandwich + Small Coke + Small Fries", price: 159 }]
  },
  {
    id: 54,
    name: "Hot & Spicy Sandwich",
    type: "veg",
    category: "Veg Sandwiches",
    img: "/Images/Hot-&-Spicy-Sandwich.jpg",
    description: "Spicy grilled veg sandwich with bold seasoning",
    variants: [{ size: "Regular", price: 109 }],
    meals: [{ name: "Meal", includes: "Sandwich + Small Coke + Small Fries", price: 169 }]
  },
  {
    id: 55,
    name: "Paneer Corn Sandwich",
    type: "veg",
    category: "Veg Sandwiches",
    img: "/Images/Paneer-Corn-Sandwich.jpg",
    description: "Grilled sandwich with paneer and sweet corn filling",
    variants: [{ size: "Regular", price: 129 }],
    meals: [{ name: "Meal", includes: "Sandwich + Small Coke + Small Fries", price: 189 }]
  },
  {
    id: 56,
    name: "Makhni Corn Sandwich",
    type: "veg",
    category: "Veg Sandwiches",
    img: "/Images/Makhni-Corn-Sandwich.jpg",
    description: "Creamy makhni-style corn sandwich grilled to perfection",
    variants: [{ size: "Regular", price: 139 }],
    meals: [{ name: "Meal", includes: "Sandwich + Small Coke + Small Fries", price: 199 }]
  },
  {
    id: 57,
    name: "Chicken Mexican Sandwich",
    type: "nonveg",
    category: "Non-Veg Sandwiches",
    img: "/Images/Chicken-Mexican-Sandwich.jpg",
    description: "Grilled chicken sandwich with Mexican spices",
    variants: [{ size: "Regular", price: 149 }],
    meals: [{ name: "Meal", includes: "Sandwich + Small Coke + Small Fries", price: 209 }]
  },
  {
    id: 58,
    name: "Egg Sandwich",
    type: "nonveg",
    category: "Non-Veg Sandwiches",
    img: "/Images/Egg-Sandwich.jpg",
    description: "Classic grilled egg sandwich with light seasoning",
    variants: [{ size: "Regular", price: 129 }],
    meals: [{ name: "Meal", includes: "Sandwich + Small Coke + Small Fries", price: 189 }]
  },
  {
    id: 59,
    name: "Hot & Spicy Chicken Sandwich",
    type: "nonveg",
    category: "Non-Veg Sandwiches",
    img: "/Images/Hot-&-Spicy-Chicken-Sandwich.jpg",
    description: "Spicy grilled chicken sandwich with hot sauce",
    variants: [{ size: "Regular", price: 149 }],
    meals: [{ name: "Meal", includes: "Sandwich + Small Coke + Small Fries", price: 209 }]
  },
  {
    id: 60,
    name: "Makhni Chicken Sandwich",
    type: "nonveg",
    category: "Non-Veg Sandwiches",
    img: "/Images/Makhni-Chicken-Sandwich.jpg",
    description: "Creamy makhni chicken sandwich grilled golden",
    variants: [{ size: "Regular", price: 149 }],
    meals: [{ name: "Meal", includes: "Sandwich + Small Coke + Small Fries", price: 209 }]
  },
  {
    id: 61,
    name: "Veg Pasta (Red Sauce)",
    type: "veg",
    category: "Veg Pasta",
    img: "/Images/Veg-Pasta-Red-Sauce.jpg",
    description: "Veg pasta cooked in tangy red sauce with vegetables",
    variants: [{ size: "Regular", price: 149 }],
    meals: [{ name: "Meal", includes: "Pasta + Small Coke + Small Fries", price: 209 }]
  },
  {
    id: 62,
    name: "Veg Pasta (White Sauce)",
    type: "veg",
    category: "Veg Pasta",
    img: "/Images/Veg-Pasta-White-Sauce.jpg",
    description: "Veg pasta cooked in creamy white sauce with vegetables",
    variants: [{ size: "Regular", price: 149 }],
    meals: [{ name: "Meal", includes: "Pasta + Small Coke + Small Fries", price: 209 }]
  },
  {
    id: 63,
    name: "Makhni Veg Pasta",
    type: "veg",
    category: "Veg Pasta",
    img: "/Images/Makhni-Veg-Pasta.jpg",
    description: "Rich and creamy makhni-style veg pasta",
    variants: [{ size: "Regular", price: 159 }],
    meals: [{ name: "Meal", includes: "Pasta + Small Coke + Small Fries", price: 219 }]
  },
  {
    id: 64,
    name: "Chicken Pasta (Red Sauce)",
    type: "nonveg",
    category: "Non-Veg Pasta",
    img: "/Images/Chicken-Pasta-Red-Sauce.jpg",
    description: "Chicken pasta cooked in spicy red sauce",
    variants: [{ size: "Regular", price: 199 }],
    meals: [{ name: "Meal", includes: "Pasta + Small Coke + Small Fries", price: 259 }]
  },
  {
    id: 65,
    name: "Chicken Pasta (White Sauce)",
    type: "nonveg",
    category: "Non-Veg Pasta",
    img: "/Images/Chicken-Pasta-White-Sauce.jpg",
    description: "Chicken pasta cooked in creamy white sauce",
    variants: [{ size: "Regular", price: 199 }],
    meals: [{ name: "Meal", includes: "Pasta + Small Coke + Small Fries", price: 259 }]
  },
  {
    id: 66,
    name: "Makhni Chicken Pasta",
    type: "nonveg",
    category: "Non-Veg Pasta",
    img: "/Images/Makhni-Chicken-Pasta.jpg",
    description: "Creamy makhni-style chicken pasta with buttery flavour",
    variants: [{ size: "Regular", price: 199 }],
    meals: [{ name: "Meal", includes: "Pasta + Small Coke + Small Fries", price: 259 }]
  },
  {
    id: 67,
    name: "French Fries",
    type: "veg",
    category: "Fries",
    img: "/Images/French-Fries.jpg",
    description: "Classic golden fried potato sticks, lightly salted and crispy",
    variants: [{ size: "Regular", price: 79 }]
  },
  {
    id: 68,
    name: "Masala Fries",
    type: "veg",
    category: "Fries",
    img: "/Images/Masala-Fries.jpg",
    description: "Crispy fries tossed in spicy Indian masala seasoning",
    variants: [{ size: "Regular", price: 109 }]
  },
  {
    id: 69,
    name: "Lemony Fries",
    type: "veg",
    category: "Fried",
    img: "/Images/Lemony-Fries.jpg",
    description: "Fried potato sticks flavoured with tangy lemon seasoning",
    variants: [{ size: "Regular", price: 109 }]
  },
  {
    id: 70,
    name: "Smoky Fries",
    type: "veg",
    category: "Fries",
    img: "/Images/Smoky-Fries.jpg",
    description: "Crispy fries seasoned with a smoky barbecue-style flavour",
    variants: [{ size: "Regular", price: 109 }]
  },
  {
    id: 71,
    name: "Cheesy Fries",
    type: "veg",
    category: "Fries",
    img: "/Images/Cheesy-Fries.jpg",
    description: "Hot crispy fries topped with melted cheese",
    variants: [{ size: "Regular", price: 119 }]
  },
  {
    id: 72,
    name: "Cheesy Peri-Peri Fries",
    type: "veg",
    category: "Fries",
    img: "/Images/Cheesy-Peri-Peri-Fries.jpg",
    description: "Cheesy fries loaded with spicy peri-peri seasoning",
    variants: [{ size: "Regular", price: 129 }]
  },
  {
    id: 73,
    name: "Breakfast Sandwich",
    type: "veg",
    category: "A La Carte",
    img: "/Images/Breakfast-Sandwich.jpg",
    description: "Simple grilled sandwich for a quick light bite",
    variants: [{ size: "Regular", price: 49 }]
  },
  {
    id: 74,
    name: "Veg Pop",
    type: "veg",
    category: "A La Carte",
    img: "/Images/Veg-Pop.jpg",
    description: "Crunchy bite-sized veg snacks, deep fried",
    variants: [{ size: "18 Pc", price: 99 }]
  },
  {
    id: 75,
    name: "Veg Strips",
    type: "veg",
    category: "A La Carte",
    img: "/Images/Veg-Strips.jpg",
    description: "Crispy fried vegetable strips with crunchy coating",
    variants: [{ size: "6 Pc", price: 99 }]
  },
  {
    id: 76,
    name: "Cheese Balls",
    type: "veg",
    category: "A La Carte",
    img: "/Images/Cheese-Balls.jpg",
    description: "Golden fried cheese balls with soft cheesy centre",
    variants: [{ size: "10 Pc", price: 199 }]
  },
  {
    id: 77,
    name: "Cheese Corn Nuggets",
    type: "veg",
    category: "A La Carte",
    img: "/Images/Cheese-Corn-Nuggets.jpg",
    description: "Crispy nuggets filled with sweet corn and cheese",
    variants: [{ size: "10 Pc", price: 139 }]
  },
  {
    id: 78,
    name: "Pizza Pocket",
    type: "veg",
    category: "A La Carte",
    img: "/Images/Pizza-Pocket.jpg",
    description: "Fried pizza pockets stuffed with cheesy filling",
    variants: [{ size: "4 Pc", price: 119 }]
  },
  {
    id: 79,
    name: "Hot Coffee",
    type: "veg",
    category: "A La Carte",
    img: "/Images/Hot-Coffee.jpg",
    description: "Freshly brewed hot coffee",
    variants: [{ size: "Regular", price: 59 }]
  },
  {
    id: 80,
    name: "Lava Cheese Balls",
    type: "veg",
    category: "A La Carte",
    img: "/Images/Lava-Cheese-Balls.jpg",
    description: "Crispy cheese balls with molten cheese inside",
    variants: [{ size: "8 Pc", price: 179 }]
  },
  {
    id: 81,
    name: "Veg Momos",
    type: "veg",
    category: "A La Carte",
    img: "/Images/Veg-Momos.jpg",
    description: "Steamed veg momos with soft wrapper and seasoned filling",
    variants: [{ size: "10 Pc", price: 139 }]
  },
  {
    id: 82,
    name: "Spring Roll",
    type: "veg",
    category: "A La Carte",
    img: "/Images/Veg-Spring-Roll.jpg",
    description: "Crispy fried spring rolls with veg stuffing",
    variants: [{ size: "2 Pc", price: 129 }]
  },
  {
    id: 83,
    name: "Veg Crispers",
    type: "veg",
    category: "A La Carte",
    img: "/Images/Veg-Crispers.jpg",
    description: "Crunchy veg snacks with crispy outer layer",
    variants: [{ size: "Regular", price: 169 }]
  },
  {
    id: 84,
    name: "Chicken Pop",
    type: "nonveg",
    category: "A La Carte",
    img: "/Images/Chicken-Pop.jpg",
    description: "Small crispy chicken bites, deep fried",
    variants: [{ size: "Regular", price: 139 }]
  },
  {
    id: 85,
    name: "Chicken Nuggets",
    type: "nonveg",
    category: "A La Carte",
    img: "/Images/Chicken-Nuggets-1.jpg",
    description: "Crunchy chicken nuggets with tender inside",
    variants: [{ size: "7 Pc", price: 139 }]
  },
  {
    id: 86,
    name: "Chicken Balls",
    type: "nonveg",
    category: "A La Carte",
    img: "/Images/Chicken-Balls.jpg",
    description: "Fried chicken balls with crispy coating",
    variants: [{ size: "9 Pc", price: 149 }]
  },
  {
    id: 87,
    name: "Seekh Kabab",
    type: "nonveg",
    category: "A La Carte",
    img: "/Images/Seekh-Kabab.jpg",
    description: "Juicy grilled seekh kababs with spices",
    variants: [{ size: "2 Pc", price: 149 }]
  },
  {
    id: 88,
    name: "Hot & Crispy Chicken",
    type: "nonveg",
    category: "A La Carte",
    img: "/Images/Hot-&-Crispy-Chicken.jpg",
    description: "Classic fried chicken with crunchy coating",
    variants: [{ size: "2 Pc", price: 149 }]
  },
  {
    id: 89,
    name: "Chicken Momos",
    type: "nonveg",
    category: "A La Carte",
    img: "/Images/Chicken-Momos.jpg",
    description: "Steamed chicken momos with juicy filling",
    variants: [{ size: "6 Pc", price: 149 }]
  },
  {
    id: 90,
    name: "Chicken Lollypop",
    type: "nonveg",
    category: "A La Carte",
    img: "/Images/Chicken-Lollypop.jpg",
    description: "Fried chicken lollypops coated in spicy masala",
    variants: [{ size: "6 Pc", price: 149 }]
  },
  {
    id: 91,
    name: "Chicken Tikka",
    type: "nonveg",
    category: "A La Carte",
    img: "/Images/Chicken-Tikka.jpg",
    description: "Tandoori-style chicken tikka with spices",
    variants: [{ size: "with Onion", price: 199 }]
  },
  {
    id: 92,
    name: "BBQ Pepper Chicken",
    type: "nonveg",
    category: "A La Carte",
    img: "/Images/BBQ-Pepper-Chicken.jpg",
    description: "Chicken cooked in smoky BBQ pepper sauce",
    variants: [{ size: "Regular", price: 249 }]
  },
  {
    id: 93,
    name: "Chicken Spring Roll",
    type: "nonveg",
    category: "A La Carte",
    img: "/Images/Chicken-Spring-Roll.jpg",
    description: "Crispy spring rolls stuffed with chicken filling",
    variants: [{ size: "2 Pc", price: 199 }]
  },
  {
    id: 94,
    name: "Ice Cream Cup",
    type: "veg",
    category: "Desserts",
    img: "/Images/Ice-Cream-Cup.jpg",
    description: "Chilled scoop of classic ice cream served in a cup",
    variants: [{ size: "Regular", price: 79 }]
  },
  {
    id: 95,
    name: "Brownie with Chocolate",
    type: "veg",
    category: "Desserts",
    img: "/Images/Brownie-with-Chocolate.jpg",
    description: "Warm chocolate brownie topped with rich chocolate sauce",
    variants: [{ size: "Regular", price: 119 }]
  },
  {
    id: 96,
    name: "Brownie with Ice Cream",
    type: "veg",
    category: "Desserts",
    img: "/Images/Brownie-with-Ice-Cream.jpg",
    description: "Hot chocolate brownie served with a scoop of vanilla ice cream",
    variants: [{ size: "Regular", price: 159 }]
  },
  {
    id: 97,
    name: "Blueberry Shake",
    type: "veg",
    category: "Shakes",
    img: "/Images/Blueberry-Shake.jpg",
    description: "Creamy milkshake blended with sweet and tangy blueberry flavour",
    variants: [{ size: "Regular", price: 119 }]
  },
  {
    id: 98,
    name: "Black Currant Shake",
    type: "veg",
    category: "Shakes",
    img: "/Images/Black-Currant-Shake.jpg",
    description: "Rich milkshake made with bold black currant flavour",
    variants: [{ size: "Regular", price: 119 }]
  },
  {
    id: 99,
    name: "Mango Shake",
    type: "veg",
    category: "Shakes",
    img: "/Images/Mango-Shake.jpg",
    description: "Thick and refreshing mango milkshake",
    variants: [{ size: "Regular", price: 119 }]
  },
  {
    id: 100,
    name: "Strawberry Shake",
    type: "veg",
    category: "Shakes",
    img: "/Images/Strawberry-Shake.jpg",
    description: "Classic strawberry flavoured milkshake",
    variants: [{ size: "Regular", price: 119 }]
  },
  {
    id: 101,
    name: "Butterscotch Shake",
    type: "veg",
    category: "Shakes",
    img: "/Images/Butterscotch-Shake.jpg",
    description: "Creamy shake with rich butterscotch flavour",
    variants: [{ size: "Regular", price: 119 }]
  },
  {
    id: 102,
    name: "Chocolate Shake",
    type: "veg",
    category: "Shakes",
    img: "/Images/Chocolate-Shake.jpg",
    description: "Smooth milkshake blended with rich chocolate syrup",
    variants: [{ size: "Regular", price: 119 }]
  },
  {
    id: 103,
    name: "Oreo Shake",
    type: "veg",
    category: "Shakes",
    img: "/Images/Oreo-Shake.jpg",
    description: "Creamy shake blended with crushed Oreo biscuits",
    variants: [{ size: "Regular", price: 119 }]
  },
  {
    id: 104,
    name: "Cold Coffee",
    type: "veg",
    category: "Shakes",
    img: "/Images/Cold-Coffee.jpg",
    description: "Chilled coffee shake blended with milk and ice",
    variants: [{ size: "Regular", price: 119 }]
  },
  {
    id: 105,
    name: "Vanilla Shake",
    type: "veg",
    category: "Shakes",
    img: "/Images/Vanilla-Shake.jpg",
    description: "Classic vanilla flavoured milkshake",
    variants: [{ size: "Regular", price: 99 }]
  },
  {
    id: 106,
    name: "Tangy Orange",
    type: "veg",
    category: "Refreshers",
    img: "/Images/Tangy-Orange.jpg",
    description: "Refreshing orange-flavoured drink with a tangy citrus punch",
    variants: [{ size: "Regular", price: 99 }]
  },
  {
    id: 107,
    name: "Virgin Mojito",
    type: "veg",
    category: "Refreshers",
    img: "/Images/Virgin-Mojito.jpg",
    description: "Classic mint and lime based cooler served chilled",
    variants: [{ size: "Regular", price: 99 }]
  },
  {
    id: 108,
    name: "Watermelon",
    type: "veg",
    category: "Refreshers",
    img: "/Images/Watermelon.jpg",
    description: "Cooling watermelon-flavoured refresher drink",
    variants: [{ size: "Regular", price: 99 }]
  },
  {
    id: 109,
    name: "Green Apple",
    type: "veg",
    category: "Refreshers",
    img: "/Images/Green-Apple.jpg",
    description: "Sweet and tangy green apple flavoured chilled drink",
    variants: [{ size: "Regular", price: 99 }]
  },
  {
    id: 110,
    name: "Blue",
    type: "veg",
    category: "Refreshers",
    img: "/Images/Blue.jpg",
    description: "Chilled blue-coloured mocktail with a sweet refreshing taste",
    variants: [{ size: "Regular", price: 99 }]
  },
  {
    id: 111,
    name: "Cheesy Dip",
    type: "veg",
    category: "Dips",
    img: "/Images/Cheesy-Dip.jpg",
    description: "Smooth and creamy cheese dip, perfect with fries and snacks",
    variants: [{ size: "Regular", price: 20 }]
  },
  {
    id: 112,
    name: "Honey Mustard Dip",
    type: "veg",
    category: "Dips",
    img: "/Images/Honey-Mustard-Dip.jpg",
    description: "Sweet and tangy honey mustard flavoured dip",
    variants: [{ size: "Regular", price: 20 }]
  },
  {
    id: 113,
    name: "Peri-Peri Mint Dip",
    type: "veg",
    category: "Dips",
    img: "/Images/Peri-Peri-Mint-Dip.jpg",
    description: "Spicy peri-peri blended with refreshing mint flavour",
    variants: [{ size: "Regular", price: 20 }]
  },
  {
    id: 114,
    name: "Hot Dip",
    type: "veg",
    category: "Dips",
    img: "/Images/Hot-Dip.jpg",
    description: "Fiery hot dip for those who like extra spice",
    variants: [{ size: "Regular", price: 20 }]
  },
  {
    id: 115,
    name: "Burger Add-Ons",
    category: "Add Ons",
    type: "veg",
    img: "/Images/Burger-Add-Ons.jpg",
    description: "Customize your burger with extra toppings, sauces and patties.",
    variants: [
      { size: "Extra Cheese Slice", price: 20 },
      { size: "Extra Veg Patty", price: 30 },
      { size: "Extra Chicken Patty", price: 40 },
      { size: "Lettuce", price: 10 },
      { size: "Onion", price: 10 },
      { size: "Cucumber", price: 10 },
      { size: "Tomato", price: 10 },
      { size: "Jalapeno", price: 15 },
      { size: "Black Olive", price: 15 },
      { size: "White Sauce", price: 10 },
      { size: "Hot Sauce", price: 10 },
      { size: "Sweet Sauce", price: 10 },
      { size: "Chipotle Sauce", price: 15 },
      { size: "Honey Mustard Sauce", price: 15 }
    ]
  },
  {
    id: 116,
    name: "Wrap Add-Ons",
    category: "Add Ons",
    type: "veg",
    img: "/Images/Wrap-Add-Ons.jpg",
    description: "Add extra fillings and sauces to your wraps.",
    variants: [
      { size: "Extra Paneer", price: 30 },
      { size: "Extra Chicken", price: 30 },
      { size: "Lettuce", price: 10 },
      { size: "Onion", price: 10 },
      { size: "Cucumber", price: 10 },
      { size: "Tomato", price: 10 },
      { size: "White Sauce", price: 10 },
      { size: "Hot Sauce", price: 10 },
      { size: "Chipotle Sauce", price: 15 },
      { size: "Honey Mustard Sauce", price: 15 }
    ]
  },
  {
    id: 117,
    name: "Sandwich Add-Ons",
    category: "Add Ons",
    type: "veg",
    img: "/Images/Sandwich-Add-Ons.jpg",
    description: "Upgrade your sandwich with extra fillings and sauces.",
    variants: [
      { size: "Extra Cheese Slice", price: 20 },
      { size: "Extra Veg Filling", price: 20 },
      { size: "Extra Chicken Filling", price: 30 },
      { size: "Lettuce", price: 10 },
      { size: "Onion", price: 10 },
      { size: "Cucumber", price: 10 },
      { size: "Tomato", price: 10 },
      { size: "White Sauce", price: 10 },
      { size: "Hot Sauce", price: 10 }
    ]
  },
  {
    id: 118,
    name: "Salad Add-Ons",
    category: "Add Ons",
    type: "veg",
    img: "/Images/Salad-Add-Ons.jpg",
    description: "Enhance your salad with extra toppings and dressings.",
    variants: [
      { size: "Extra Veggies", price: 20 },
      { size: "Extra Paneer", price: 30 },
      { size: "Extra Chicken", price: 49 },
      { size: "Extra Corn", price: 15 },
      { size: "Extra Dressing", price: 15 },
      { size: "Olive Oil Dressing", price: 15 }
    ]
  },
  {
    id: 119,
    name: "Pasta Add-Ons",
    category: "Add Ons",
    type: "veg",
    img: "/Images/Pasta-Add-Ons.jpg",
    description: "Customize your pasta with extra sauces, cheese and toppings.",
    variants: [
      { size: "Extra Cheese", price: 30 },
      { size: "Extra Veggies", price: 20 },
      { size: "Extra Chicken", price: 49 },
      { size: "White Sauce", price: 20 },
      { size: "Red Sauce", price: 20 },
      { size: "Mixed Sauce", price: 25 }
    ]
  },
  {
    id: 120,
    name: "Pizza Add-Ons",
    category: "Add Ons",
    type: "veg",
    img: "/Images/Pizza-Add-Ons.jpg",
    description: "Make your pizza more indulgent with extra toppings and bases.",
    variants: [
      { size: "Extra Cheese", price: 59 },
      { size: "Veg Toppings", price: 60 },
      { size: "Non-Veg Toppings", price: 70 },
      { size: "Cheese Burst Base (Medium)", price: 60 },
      { size: "Cheese Burst Base (Large)", price: 90 }
    ]
  },
  {
    id: 121,
    name: "Fries Add-Ons",
    category: "Add Ons",
    type: "veg",
    img: "/Images/Fries-Add-Ons.jpg",
    description: "Boost your fries with extra seasoning and cheese.",
    variants: [
      { size: "Extra Cheese", price: 20 },
      { size: "Peri Peri Seasoning", price: 10 }
    ]
  },
  {
    id: 122,
    name: "Drink Add-Ons",
    category: "Add Ons",
    type: "veg",
    img: "/Images/Drink-Add-Ons.jpg",
    description: "Add extra toppings to your beverages.",
    variants: [
      { size: "Whipped Cream", price: 60 }
    ]
  },
  {
    id: 123,
    name: "Dips",
    category: "Add Ons",
    type: "veg",
    img: "/Images/Dips.jpg",
    description: "Perfect dipping sauces to pair with snacks and fries.",
    variants: [
      { size: "Cheesy Dip", price: 20 },
      { size: "Honey Mustard Dip", price: 20 },
      { size: "Peri-Peri Mint Dip", price: 20 },
      { size: "Hot Dip", price: 20 }
    ]
  },
  {
    id: 124,
    name: "Crispy Fish Strips",
    category: "A La Carte",
    type: "nonveg",
    img: "/Images/Crispy-Fish-Strips.jpg",
    description: "Crispy fried fish strips available in tandoori and lemony flavours.",
    variants: [
      { size: "Tandoori Crispy (6 Pc)", price: 249 },
      { size: "Tandoori Crispy (12 Pc)", price: 479 },
      { size: "Tandoori Crispy (18 Pc)", price: 709 },
      { size: "Lemony Crispy (6 Pc)", price: 259 },
      { size: "Lemony Crispy (12 Pc)", price: 489 },
      { size: "Lemony Crispy (18 Pc)", price: 719 }
    ]
  }


];

function getItemType(category) {
  if (category.toLowerCase().includes("non")) return "nonveg";
  return "veg";
}

export default function RestaurantMenu() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return menuItems.filter((it) => {
      if (category !== "All" && it.category !== category) return false;

      if (
        q &&
        !(it.name.toLowerCase().includes(q) ||
          it.description?.toLowerCase().includes(q))
      )
        return false;

      // 🔥 PRICE RANGE (variants + meals)
      const prices = [];

      if (it.variants) it.variants.forEach(v => prices.push(v.price));
      if (it.meals) it.meals.forEach(m => prices.push(m.price));

      if (prices.length) {
        const lowest = Math.min(...prices);
        if (minPrice && lowest < Number(minPrice)) return false;
        if (maxPrice && lowest > Number(maxPrice)) return false;
      }

      return true;
    });
  }, [query, category, minPrice, maxPrice]);

  return (
    <div className="min-h-screen p-6 sm:p-12" style={{ backgroundColor: "#4e513c" }}>

      {/* HEADER */}
      <header className="max-w-6xl mx-auto mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-center sm:text-left">

          {/* LEFT: LOGO + TITLE */}
          <div className="flex flex-col items-center sm:flex-row sm:items-center sm:gap-3">
            {/* LOGO */}
            <img
              src="/Images/logo.png"
              alt="Cafe Logo"
              className="h-10 sm:h-12 object-contain mb-2 sm:mb-0"
            />

            {/* TEXT */}
            <div>
              <h1
                className="text-2xl sm:text-4xl font-extrabold tracking-tight"
                style={GOLD_GRADIENT}
              >
                SNAKKERS-WE ARE TASTIER
              </h1>

              <p
                className="text-sm sm:text-base"
                style={{ ...GOLD_SOFT, opacity: 0.75 }}
              >
                Modern restaurant menu — filter & search
              </p>
            </div>
          </div>

          {/* RIGHT: CONTACT INFO */}
          <div className="flex flex-col items-center sm:items-end text-sm sm:text-base" style={GOLD_SOFT}>
            <p className="font-semibold">Snakkers Patti Branch</p>
            <p className="text-xs opacity-90">Opposite Catholic Church, Khemkarn Road, Thakarpura, Patti</p>
            <p className="font-bold mt-1 text-lg">Free Home Delivery</p>
            <p className="font-mono text-lg">No: 8150801313</p>
          </div>

        </div>
      </header>


      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* SIDEBAR */}
        <aside className="lg:col-span-1 p-5 rounded-2xl shadow-xl"
          style={{ backgroundColor: "#4e513c", color: "#ffd700" }}>

          {/* SEARCH */}
          <div className="mb-4">
            <label className="block text-sm mb-2" style={GOLD_SOFT}>Search</label>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes..."
              className="w-full px-3 py-2 rounded-lg border"
              style={{
                backgroundColor: "#3f4230",
                color: "#ffd700",
                borderColor: "#b89f40",
              }}
            />
          </div>

          {/* CATEGORY (ONLY ONE – FIXED) */}
          <div className="mb-4">
            <label className="block text-sm mb-2" style={GOLD_SOFT}>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border"
              style={{
                backgroundColor: "#3f4230",
                color: "#ffd700",
                borderColor: "#b89f40",
              }}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat} style={{ color: "#ffffff" }}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* PRICE RANGE */}
          <div className="mb-4">
            <label className="block text-sm mb-2" style={GOLD_SOFT}>Price Range</label>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-1/2 px-3 py-2 rounded-lg border"
                style={{
                  backgroundColor: "#3f4230",
                  color: "#ffd700",
                  borderColor: "#b89f40",
                }}
              />
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-1/2 px-3 py-2 rounded-lg border"
                style={{
                  backgroundColor: "#3f4230",
                  color: "#ffd700",
                  borderColor: "#b89f40",
                }}
              />
            </div>
          </div>
        </aside>

        {/* MENU LIST */}
        <section className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

            {filtered.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl shadow-xl overflow-hidden"
                style={{ backgroundColor: "#4e513c" }}
              >
                {/* IMAGE */}
                <div className="relative h-44 sm:h-56">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 text-xs px-3 py-1 rounded-full"
                    style={{ backgroundColor: "rgba(0,0,0,0.4)", ...GOLD_SOFT }}>
                    {item.category}
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-4">

                  {/* NAME + DOT */}
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg" style={GOLD_GRADIENT}>
                      {item.name}
                    </h3>
                    {item.type && (
                      <span
                        style={{
                          width: 12,
                          height: 12,
                          borderRadius: "50%",
                          backgroundColor: item.type === "veg" ? "#0f8a0f" : "#c40000",
                          border: "2px solid #ffd700",
                          boxShadow: "0 0 6px rgba(255,215,0,0.4)"
                        }}
                      />
                    )}
                  </div>

                  {item.description && (
                    <p className="text-sm mt-1" style={{ ...GOLD_SOFT, opacity: 0.8 }}>
                      {item.description}
                    </p>
                  )}

                  {/* VARIANTS */}
                  {item.variants && (
                    <div className="mt-3 p-3 rounded-lg text-sm"
                      style={{
                        backgroundColor: "rgba(255,215,0,0.08)",
                        border: "1px solid rgba(255,215,0,0.3)"
                      }}>
                      {item.variants.map((v, i) => (
                        <div key={i} className="flex justify-between py-1">
                          <span>{v.size}</span>
                          <span>₹{v.price}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* MEALS */}
                  {item.meals && (
                    <div className="mt-4 p-3 rounded-lg text-sm"
                      style={{
                        backgroundColor: "rgba(0,128,0,0.12)",
                        border: "1px solid rgba(0,255,0,0.35)"
                      }}>
                      <p className="mb-2 font-semibold" style={GOLD_GRADIENT}>
                        Make it a Meal
                      </p>
                      {item.meals.map((meal, i) => (
                        <div key={i} className="flex justify-between">
                          <div>
                            <p>{meal.name}</p>
                            <p className="text-xs opacity-80">{meal.includes}</p>
                          </div>
                          <span>₹{meal.price}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}

          </div>
        </section>
      </main>

      <footer className="max-w-6xl mx-auto mt-12 text-center text-sm"
        style={{ color: "#ffd700" }}>
        © SNAKKERS — Built with ❤️
      </footer>
    </div>
  );
}

