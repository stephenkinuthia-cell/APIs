exports.getOrders = (req, res) => {
  res.json({ message: 'List of orders' });
};

exports.createOrder = (req, res) => {
  const newOrder = req.body;
  res.json({ message: 'Order created', order: newOrder });
};

exports.updateOrder = (req, res) => {
  const { id } = req.params;
  const updatedOrder = req.body;
  res.json({ message: `Order with ID ${id} updated`, updatedOrder });
};

exports.deleteOrder = (req, res) => {
  const { id } = req.params;
  res.json({ message: `Order with ID ${id} deleted` });
};
