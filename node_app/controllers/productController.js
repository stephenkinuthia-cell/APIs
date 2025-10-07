exports.getProducts = (req, res) => {
  res.json({ message: 'List of products' });
};

exports.createProduct = (req, res) => {
  const newProduct = req.body;
  res.json({ message: 'Product created', product: newProduct });
};

exports.updateProduct = (req, res) => {
  const { id } = req.params;
  const updatedProduct = req.body;
  res.json({ message: `Product with ID ${id} updated`, updatedProduct });
};

exports.deleteProduct = (req, res) => {
  const { id } = req.params;
  res.json({ message: `Product with ID ${id} deleted` });
};
