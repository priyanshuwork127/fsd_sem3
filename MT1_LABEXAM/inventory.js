// Simple Inventory Management System

const express = require("express");
const app = express();

app.use(express.json());

let products = [];
let nextId = 1;

app.post("/products", (req, res) => {
  if (!req.body.name || !req.body.price || !req.body.category) {
    res.status(400).json({ message: "Name, price and category are required" });
    return;
  }

  let product = {
    id: nextId,
    name: req.body.name,
    price: req.body.price,
    category: req.body.category
  };

  nextId = nextId + 1;
  products.push(product);
  res.status(201).json(product);
});

app.get("/products", (req, res) => {
  res.status(200).json(products);
});

app.get("/products/:id", (req, res) => {
  let id = Number(req.params.id);

  for (let i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      res.status(200).json(products[i]);
      return;
    }
  }

  res.status(404).json({ message: "Product not found" });
});


app.listen(3000, "localhost", () => {
  console.log("Inventory server running at http://localhost:3000");
});

module.exports = app;




