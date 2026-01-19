mongosh

use store

db.catalog.insertMany([
  {
    item_id: "B101",
    name: "Waterproof Travel Backpack",
    description: "Strong and durable backpack designed for travel and daily use",
    tags: ["backpack", "travel", "waterproof"],
    price: 150,
    in_stock: true
  },
  {
    item_id: "B102",
    name: "Wireless Mechanical Keyboard",
    description: "Durable mechanical keyboard with wireless connectivity",
    tags: ["keyboard", "wireless", "durable"],
    price: 95,
    in_stock: true
  },
  {
    item_id: "B103",
    name: "Comfortable Office Chair",
    description: "Ergonomic office chair with adjustable height and back support",
    tags: ["office", "chair", "ergonomic"],
    price: 260,
    in_stock: false
  },
  {
    item_id: "B104",
    name: "Organic Cotton Hoodie",
    description: "Soft and durable hoodie made from organic cotton fabric",
    tags: ["cotton", "hoodie", "eco"],
    price: 45,
    in_stock: true
  },
  {
    item_id: "B105",
    name: "Leather Laptop Messenger Bag",
    description: "Premium leather bag suitable for laptop and office travel",
    tags: ["leather", "bag", "laptop"],
    price: 180,
    in_stock: true
  },
  {
    item_id: "B106",
    name: "Durable Sports Water Bottle",
    description: "Leak-proof and durable water bottle for gym and outdoor use",
    tags: ["bottle", "sports", "durable"],
    price: 20,
    in_stock: true
  }
]);


️ Create Text Index (MANDATORY)

db.catalog.createIndex({
  name: "text",
  description: "text",
  tags: "text"
});




️Execute Aggregation Pipeline (TEXT SEARCH)
db.catalog.aggregate([
  {
    $match: {
      $text: { $search: "durable backpack" }
    }
  },
  {
    $project: {
      _id: 0,
      name: 1,
      price: 1,
      score: { $meta: "textScore" }
    }
  }
]);



Sort by Text Relevance (Best Match First)
db.catalog.aggregate([
  { $match: { $text: { $search: "durable backpack" } } },
  { $project: { _id: 0, name: 1, price: 1, score: { $meta: "textScore" } } },
  { $sort: { score: -1 } }
]);


Shows: $match + $text + $project + $sort

Filter + Price Condition (Text + Comparison)
db.catalog.aggregate([
  { $match: { 
      $text: { $search: "durable" },
      price: { $lte: 100 }
  }},
  { $project: { _id: 0, name: 1, price: 1 } }
]);


Shows: text search + comparison selector

Group by Stock Status (Count Items)
db.catalog.aggregate([
  { $group: { _id: "$in_stock", totalItems: { $sum: 1 } } }
]);


Shows: $group, $sum

 Average Price by Category (Using Tags)
db.catalog.aggregate([
  { $unwind: "$tags" },
  { $group: { _id: "$tags", avgPrice: { $avg: "$price" } } }
]);


Shows: $unwind + $group + $avg

️Find Expensive Products Only
db.catalog.aggregate([
  { $match: { price: { $gt: 150 } } },
  { $project: { _id: 0, name: 1, price: 1 } }
]);


Shows: filtering + projection

Total Inventory Value (Sum)
db.catalog.aggregate([
  { $group: { _id: null, totalValue: { $sum: "$price" } } }
]);


Shows: aggregation calculation
