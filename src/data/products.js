import laptop from "../assets/laptop.jpg";
import iphone from "../assets/iphone.jpg";
import runningshoes from "../assets/runningshoes.jpg";
import headphones from "../assets/headphones.jpg";
import winterjacket from "../assets/winterjacket.jpg";
import formalshoes from "../assets/formalshoes.jpg";
import smarwatch from "../assets/smartwatch.jpg";
import tablet from "../assets/tablet.jpg";
import powerbank from "../assets/powerbank.jpg";
import bluetoothspeaker from "../assets/bluetoothspeaker.jpg";
 import sunglasses from "../assets/sunglasses.jpg";
 import backpack from "../assets/backpack.jpg";
 import Lipstick from "../assets/Lipstick.jpg";

 
 import Football from "../assets/Football.jpg";

// ⚠ You DO NOT have wirelessmouse.jpg in assets
// So either add it OR remove that product
// I am removing it below to prevent error

export const products = [
  {
    id: 1,
    name: "Gaming Laptop",
    category: "Electronics",
    price: 75000,
    rating: 4.5,
    image: laptop,
  },
  {
    id: 2,
    name: "Smartphone",
    category: "Electronics",
    price: 35000,
    rating: 4.2,
    image: iphone,
  },
  {
    id: 3,
    name: "Running Shoes",
    category: "Fashion",
    price: 5000,
    rating: 4.0,
    image: runningshoes,
  },
  {
    id: 4,
    name: "Headphones",
    category: "Electronics",
    price: 5000,
    rating: 4.3,
    image: headphones,
  },
  {
    id: 5,
    name: "Winter Jacket",
    category: "Fashion",
    price: 3000,
    rating: 3.8,
    image: winterjacket,
  },
  {
    id: 6,
    name: "Formal Shoes",
    category: "Fashion",
    price: 4500,
    rating: 4.0,
    image: formalshoes,
  },
  {
    id: 7,
    name: "Smart Watch",
    category: "Electronics",
    price: 8000,
    rating: 4.4,
    image: smarwatch,
  },
   {
    id: 8,
    name: "Power Bank",
    category: "Electronics",
    price: 1500,
    originalPrice: 2000,
    discount: 25,
    rating: 4.1,
    stock: 22,
    image: powerbank,
  },
   {
    id: 9,
    name: "Tablet",
    category: "Electronics",
    price: 20000,
    originalPrice: 23000,
    discount: 13,
    rating: 4.1,
    stock: 7,
    image: tablet,
  },
   {
    id: 9,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 3500,
    originalPrice: 4200,
    discount: 17,
    rating: 4.3,
    stock: 18,
    image: bluetoothspeaker,
  },
  {
    id: 10,
    name: "Backpack",
    category: "Fashion",
    price: 1800,
    originalPrice: 2500,
    discount: 28,
    rating: 4.0,
    stock: 25,
    image: backpack,
  },
   {
    id: 11,
    name: "Sunglasses",
    category: "Fashion",
    price: 1200,
    originalPrice: 1800,
    discount: 33,
    rating: 3.9,
    stock: 30,
    image: sunglasses,
  },
  {
  id: 8,
  name: "Lipstick",
  category: "Beauty",
  price: 799,
  rating: 4.3,
  image: Lipstick, // temporary image
},

{
  id: 14,
  name: "Football",
  category: "Sports",
  price: 999,
  rating: 4.2,
  image: Football,
},


  
];