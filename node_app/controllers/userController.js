// controllers/userController.js
exports.getUsers = (req, res) => {
  res.json({ message: 'List of users' });
};

exports.createUser = (req, res) => {
  const newUser = req.body;
  res.json({ message: 'User created', user: newUser });
};

exports.updateUser = (req, res) => {
  const { id } = req.params;
  const updatedUser = req.body;
  res.json({ message: `User with ID ${id} updated`, updatedUser });
};

exports.deleteUser = (req, res) => {
  const { id } = req.params;
  res.json({ message: `User with ID ${id} deleted` });
};
