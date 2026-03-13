const express = require('express');
const router = express.Router();
const userController = require('./user.controller');
const { authMiddleware } = require('../../middlewares/auth.middleware');

// Public routes
router.post('/register', userController.register);
router.post('/login', userController.login);
router.post('/refresh', userController.refreshToken);

// Protected routes
router.get('/profile', authMiddleware, userController.getProfile);
router.get('/users', authMiddleware, userController.getAllUsers);

module.exports = router;
