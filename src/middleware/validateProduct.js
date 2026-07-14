function validateProduct(req, res, next) {
  const { name, price, description } = req.body;

  if (!name || typeof name !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Product name is required and must be text.'
    });
  }

  if (price === undefined || typeof price !== 'number' || price < 0) {
    return res.status(400).json({
      success: false,
      message: 'Product price is required and must be a positive number.'
    });
  }

  if (description !== undefined && typeof description !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Description must be text.'
    });
  }

  next();
}

module.exports = validateProduct;
