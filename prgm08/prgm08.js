// Program 8: Execute aggregation pipeline and its operation to illustrate
// text search on catalog data collection
//
// Run with:   mongosh prgm08.js
// Or inside mongosh:   load("prgm08.js")

// ---------- Step 1: Prepare your data collection ----------
// Drop first so re-running the script does not create duplicates
// (a collection can have at most one text index, so this also resets the index)
db.catalog.drop();

db.catalog.insertMany([
  {
    item_id: "A001",
    name: "Classic Leather Backpack",
    description: "Durable leather backpack with multiple compartments, perfect for daily commute or light travel.",
    tags: ["leather", "backpack", "travel", "work"],
    price: 120.00,
    in_stock: true
  },
  {
    item_id: "A002",
    name: "Ergonomic Office Chair",
    description: "Adjustable office chair with lumbar support and breathable mesh, ideal for long working hours.",
    tags: ["office", "chair", "ergonomic", "comfort"],
    price: 280.00,
    in_stock: false
  },
  {
    item_id: "A003",
    name: "Durable Cotton T-Shirt",
    description: "A soft and durable t-shirt made from 100% organic cotton. Eco-friendly and comfortable.",
    tags: ["cotton", "tshirt", "organic", "eco-friendly"],
    price: 25.00,
    in_stock: true
  }
]);

// ---------- Step 2: Create a text index ----------
// Without this index, the $text operator will not work.
db.catalog.createIndex({
  name: "text", description: "text", tags: "text"
});

// ---------- Step 3: Build and execute the aggregation pipeline ----------
// Find items containing the words "durable" or "backpack" (OR by default)
print("\n--- Text search: 'durable backpack' ---");
printjson(db.catalog.aggregate([
  // Stage 1: Filter documents using the text index
  {
    $match: {
      $text: {
        $search: "durable backpack"
      }
    }
  },
  // Stage 2: Reshape output and include the relevance score
  {
    $project: {
      _id: 0,
      name: 1,
      price: 1,
      score: { $meta: "textScore" }
    }
  },
  // Stage 3: Highest score first
  {
    $sort: { score: -1 }
  }
]).toArray());

// ---------- Step 4: Analyze the results ----------
// Expected: Classic Leather Backpack (higher score) and Durable Cotton T-Shirt.
// Exact score values may differ slightly from the sample output in the lab sheet.
