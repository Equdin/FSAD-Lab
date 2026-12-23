// Program 7: MongoDB query for comparison selectors and logical selectors
// Company database
//
// Run with:   mongosh prgm07.js
// Or inside mongosh:   load("prgm07.js")

db = db.getSiblingDB("company");

// ---------- Setup: sample employees collection ----------
// Drop first so re-running the script does not create duplicates
db.employees.drop();

db.employees.insertMany([
  {
    employee_id: 101,
    name: "Sonia Rao",
    department: "Engineering",
    salary: 95000,
    hire_date: new Date("2023-01-15"),
    performance_score: 4.5,
    status: "Active"
  }, {
    employee_id: 102,
    name: "Rajesh Kumar",
    department: "HR",
    salary: 68000,
    hire_date: new Date("2024-03-22"),
    performance_score: 4.1,
    status: "Active"
  }, {
    employee_id: 103,
    name: "Arjun Singh",
    department: "Engineering",
    salary: 120000,
    hire_date: new Date("2022-06-01"),
    performance_score: 4.8,
    status: "Active"
  }, {
    employee_id: 104,
    name: "Priya Mehta",
    department: "Sales",
    salary: 85000,
    hire_date: new Date("2023-11-10"),
    performance_score: 4.2,
    status: "Active"
  }, {
    employee_id: 105,
    name: "Vikram Reddy",
    department: "Sales",
    salary: 85000,
    hire_date: new Date("2024-08-01"),
    status: "On Leave"
  }
]);

// ---------- 1. Comparison Selectors ----------

// $gt and $lte: salary > 90000 and <= 120000 (Sonia Rao, Arjun Singh)
print("\n--- $gt and $lte ---");
printjson(db.employees.find({
  salary: { $gt: 90000, $lte: 120000 }
}).toArray());

// $in: department is HR or Sales (Rajesh Kumar, Priya Mehta, Vikram Reddy)
print("\n--- $in ---");
printjson(db.employees.find({
  department: { $in: ["HR", "Sales"] }
}).toArray());

// $ne: status is not "On Leave"
print("\n--- $ne ---");
printjson(db.employees.find({
  status: { $ne: "On Leave" }
}).toArray());

// ---------- 2. Logical Selectors ----------

// Implicit $and: Engineering with performance_score >= 4.5 (Sonia Rao, Arjun Singh)
print("\n--- Implicit $and ---");
printjson(db.employees.find({
  department: "Engineering",
  performance_score: { $gte: 4.5 }
}).toArray());

// $or: HR department OR salary > 100000 (Rajesh Kumar, Arjun Singh)
print("\n--- $or ---");
printjson(db.employees.find({
  $or: [
    { department: "HR" },
    { salary: { $gt: 100000 } }
  ]
}).toArray());

// ---------- 3. Combining Selectors for a Complex Query ----------

// Active employees in Engineering or Sales hired before 2024
print("\n--- Complex query ---");
printjson(db.employees.find({
  status: "Active",
  department: { $in: ["Engineering", "Sales"] },
  hire_date: { $lt: new Date("2024-01-01") }
}).toArray());
