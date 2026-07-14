const fs = require('fs');
const path = require('path');

const dataFile = path.join(__dirname, '..', 'data', 'products.json');

function readProducts() {
  const rawData = fs.readFileSync(dataFile, 'utf8');
  return JSON.parse(rawData);
}

function saveProducts(products) {
  fs.writeFileSync(dataFile, JSON.stringify(products, null, 2));
}

function getAllProducts(req, res) {
  const products = readProducts();

  res.json({
    success: true,
    count: products.length,
    data: products
  });
}

function getProductById(req, res) {
  const products = readProducts();
  const productId = Number(req.params.id);
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found.'
    });
  }

  res.json({ success: true, data: product });
}

function createProduct(req, res) {
  const products = readProducts();
  const { name, price, description = '' } = req.body;

  const newProduct = {
    id: products.length > 0 ? Math.max(...products.map((item) => item.id)) + 1 : 1,
    name,
    price,
    description
  };

  products.push(newProduct);
  saveProducts(products);

  res.status(201).json({
    success: true,
    message: 'Product created successfully.',
    data: newProduct
  });
}

function updateProduct(req, res) {
  const products = readProducts();
  const productId = Number(req.params.id);
  const productIndex = products.findIndex((item) => item.id === productId);

  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Product not found.'
    });
  }

  const { name, price, description = '' } = req.body;

  products[productIndex] = {
    id: productId,
    name,
    price,
    description
  };

  saveProducts(products);

  res.json({
    success: true,
    message: 'Product updated successfully.',
    data: products[productIndex]
  });
}

function deleteProduct(req, res) {
  const products = readProducts();
  const productId = Number(req.params.id);
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found.'
    });
  }

  const remainingProducts = products.filter((item) => item.id !== productId);
  saveProducts(remainingProducts);

  res.json({
    success: true,
    message: 'Product deleted successfully.',
    data: product
  });
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
