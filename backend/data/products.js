const products = [
  {
    id: 1,
    name: 'Wireless Earbuds',
    category: 'Electronics',
    price: 79.99,
    rating: 4.5,
    image: 'https://picsum.photos/seed/1/300/200'
  },
  {
    id: 2,
    name: 'Smartwatch Ultra',
    category: 'Electronics',
    price: 199.99,
    rating: 4.8,
    image: 'https://picsum.photos/seed/2/300/200'
  },
  {
    id: 3,
    name: 'Graphic Tee Pack',
    category: 'Apparel',
    price: 29.99,
    rating: 4.1,
    image: 'https://picsum.photos/seed/3/300/200'
  },
  {
    id: 4,
    name: 'Classic Denim Jacket',
    category: 'Apparel',
    price: 89.95,
    rating: 4.4,
    image: 'https://picsum.photos/seed/4/300/200'
  },
  {
    id: 5,
    name: 'Running Sneakers',
    category: 'Footwear',
    price: 109.99,
    rating: 4.7,
    image: 'https://picsum.photos/seed/5/300/200'
  },
  {
    id: 6,
    name: 'Leather Loafers',
    category: 'Footwear',
    price: 129.0,
    rating: 4.2,
    image: 'https://picsum.photos/seed/6/300/200'
  },
  {
    id: 7,
    name: 'Noise Cancelling Headphones',
    category: 'Electronics',
    price: 149.99,
    rating: 4.6,
    image: 'https://picsum.photos/seed/7/300/200'
  },
  {
    id: 8,
    name: 'Yoga Leggings',
    category: 'Apparel',
    price: 45.0,
    rating: 4.3,
    image: 'https://picsum.photos/seed/8/300/200'
  },
  {
    id: 9,
    name: 'Classic White Sneakers',
    category: 'Footwear',
    price: 69.99,
    rating: 4.0,
    image: 'https://picsum.photos/seed/9/300/200'
  },
  {
    id: 10,
    name: 'Bluetooth Speaker',
    category: 'Electronics',
    price: 59.5,
    rating: 4.2,
    image: 'https://picsum.photos/seed/10/300/200'
  },
  {
    id: 11,
    name: 'Plush Hoodie',
    category: 'Apparel',
    price: 59.99,
    rating: 4.4,
    image: 'https://picsum.photos/seed/11/300/200'
  },
  {
    id: 12,
    name: 'Trail Running Shoes',
    category: 'Footwear',
    price: 119.99,
    rating: 4.6,
    image: 'https://picsum.photos/seed/12/300/200'
  },
  {
    id: 13,
    name: 'Sunglasses',
    category: 'Accessories',
    price: 39.99,
    rating: 4.3,
    image: 'https://picsum.photos/seed/13/300/200'
  },
  {
    id: 14,
    name: 'Leather Belt',
    category: 'Accessories',
    price: 24.99,
    rating: 4.0,
    image: 'https://picsum.photos/seed/14/300/200'
  },
  {
    id: 15,
    name: 'Portable Charger',
    category: 'Electronics',
    price: 49.95,
    rating: 4.1,
    image: 'https://picsum.photos/seed/15/300/200'
  },
  {
    id: 16,
    name: 'Denim Shorts',
    category: 'Apparel',
    price: 35.0,
    rating: 4.2,
    image: 'https://picsum.photos/seed/16/300/200'
  },
  {
    id: 17,
    name: 'Ankle Boots',
    category: 'Footwear',
    price: 139.99,
    rating: 4.5,
    image: 'https://picsum.photos/seed/17/300/200'
  },
  {
    id: 18,
    name: 'Weekend Backpack',
    category: 'Accessories',
    price: 74.99,
    rating: 4.7,
    image: 'https://picsum.photos/seed/18/300/200'
  },
  {
    id: 19,
    name: 'Fitness Tracker',
    category: 'Electronics',
    price: 99.99,
    rating: 4.4,
    image: 'https://picsum.photos/seed/19/300/200'
  },
  {
    id: 20,
    name: 'Slim Fit Chinos',
    category: 'Apparel',
    price: 49.99,
    rating: 4.1,
    image: 'https://picsum.photos/seed/20/300/200'
  },
  {
    id: 21,
    name: 'Slip-On Sneakers',
    category: 'Footwear',
    price: 89.99,
    rating: 4.3,
    image: 'https://picsum.photos/seed/21/300/200'
  },
  {
    id: 22,
    name: 'Wireless Charging Pad',
    category: 'Electronics',
    price: 34.99,
    rating: 4.2,
    image: 'https://picsum.photos/seed/22/300/200'
  },
  {
    id: 23,
    name: 'Sports Socks Pack',
    category: 'Apparel',
    price: 19.99,
    rating: 4.1,
    image: 'https://picsum.photos/seed/23/300/200'
  },
  {
    id: 24,
    name: 'Crossbody Bag',
    category: 'Accessories',
    price: 59.99,
    rating: 4.5,
    image: 'https://picsum.photos/seed/24/300/200'
  },
  {
    id: 25,
    name: 'Laptop Sleeve',
    category: 'Accessories',
    price: 29.99,
    rating: 4.4,
    image: 'https://picsum.photos/seed/25/300/200'
  },
  {
    id: 26,
    name: 'Rain Jacket',
    category: 'Apparel',
    price: 99.99,
    rating: 4.6,
    image: 'https://picsum.photos/seed/26/300/200'
  },
  {
    id: 27,
    name: 'Wireless Mouse',
    category: 'Electronics',
    price: 49.99,
    rating: 4.3,
    image: 'https://picsum.photos/seed/27/300/200'
  },
  {
    id: 28,
    name: 'Casual Slip-Ons',
    category: 'Footwear',
    price: 79.99,
    rating: 4.2,
    image: 'https://picsum.photos/seed/28/300/200'
  },
  {
    id: 29,
    name: 'Graphic Hoodie',
    category: 'Apparel',
    price: 65.0,
    rating: 4.4,
    image: 'https://picsum.photos/seed/29/300/200'
  },
  {
    id: 30,
    name: 'Sleek Wallet',
    category: 'Accessories',
    price: 34.99,
    rating: 4.1,
    image: 'https://picsum.photos/seed/30/300/200'
  }
];

module.exports = products;
