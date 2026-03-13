const authService = require('./user.services');

const userController = {
  async register(req, res) {
    try {
      const result = await authService.register(req.body);
      res.status(201).json({
        message: 'Registration successful!',
        ...result
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  async login(req, res) {
    try {
      const result = await authService.login(req.body);
      res.json({
        message: 'Login successful!',
        ...result
      });
    } catch (error) {
      res.status(401).json({ message: error.message });
    }
  },

  async refreshToken(req, res) {
    try {
      const { refreshToken } = req.body;
      const result = await authService.refreshToken(refreshToken);
      res.json(result);
    } catch (error) {
      res.status(401).json({ message: error.message });
    }
  },

  async getProfile(req, res) {
    try {
      const user = await authService.getProfile(req.user.id);
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  async getAllUsers(req, res) {
    try {
      const users = await authService.getAllUsers();
      res.json(users);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
};

module.exports = userController;
