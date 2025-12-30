const express = require("express");
const app = express();
const cors = require("cors");
const mongoose = require("mongoose");

app.use(cors());
app.use(express.json());
PORT = 7070;

mongoose
  .connect("mongodb://localhost:27017/productDB")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => {
    console.log(err.message);
  });

const productSchema = new mongoose.Schema({
  productCode: {
    type: String,
    unique: true,
    required: true,
  },
  productName: { type: String, required: true },
  category: String,
  price: Number,
});

const Product = mongoose.model("Product", productSchema);

app.post("/api/products", async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json({ message: "Product added successfully" });
  } catch (err) {
    res
      .status(400)
      .json({ message: "Duplicate product code or missing fields" });
  }
});

app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(400).json({ message: "Error getting products" });
  }
});

app.get("/api/products/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    res.json(product);
  } catch (err) {
    res.status(400).json({
      error: err.message,
    });
  }
});

app.put("/api/products/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(product);
  } catch (err) {
    res.status(400).json({
      error: err.message,
    });
  }
});

app.delete("/api/products/:id", async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(201).json({ message: "Product Data deleted successfully" });
  } catch (err) {
    res.status(400).json({
      error: err.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
