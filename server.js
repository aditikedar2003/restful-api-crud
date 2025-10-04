const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection
const mongoURI = "YOUR_MONGODB_URI_HERE"; // Replace with your Atlas URI
mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Item Schema
const itemSchema = new mongoose.Schema({
  name: { type: String, required: true }
});
const Item = mongoose.model("Item", itemSchema);

// Routes
// GET all items
app.get("/api/items", async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

// POST create item
app.post("/api/items", async (req, res) => {
  const newItem = new Item({ name: req.body.name });
  const savedItem = await newItem.save();
  res.json(savedItem);
});

// PUT update item
app.put("/api/items/:id", async (req, res) => {
  const updatedItem = await Item.findByIdAndUpdate(
    req.params.id,
    { name: req.body.name },
    { new: true }
  );
  res.json(updatedItem);
});

// DELETE item
app.delete("/api/items/:id", async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ message: "Item deleted" });
});

// Test route
app.get("/", (req, res) => {
  res.send("RESTful API is running!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
