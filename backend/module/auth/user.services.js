const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const userModel = require('./user.model');
const dotenv = require("dotenv")
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET ;
const JWT_EXPIRES_IN = '24h';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET 
const JWT_REFRESH_EXPIRES_IN = '7d';

const authService = {
  async register(userData) {
    const { name, email, password, confirmPassword } = userData;
    
    // Check if user exists
    const existingUser = await userModel.findByEmail(email);
    if (existingUser) {
      throw new Error('User already exists');
    }
     if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await userModel.create({ name, email, password: hashedPassword });

    // Generate tokens
    const token = this.generateToken(user);
    const refreshToken = this.generateRefreshToken(user);

    return { user, token, refreshToken };
  },

  async login(credentials) {
    const { email, password } = credentials;

    // Find user
    const user = await userModel.findByEmail(email);
    if (!user) {
      throw new Error('Invalid credentials');
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error('Invalid credentials');
    }

    // Generate tokens
    const token = this.generateToken(user);
    const refreshToken = this.generateRefreshToken(user);

    // Remove password from response
    delete user.password;

    return { user, token, refreshToken };
  },

  generateToken(user) {
    return jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );
  },

  generateRefreshToken(user) {
    return jwt.sign(
      { id: user.id },
      JWT_REFRESH_SECRET,
      { expiresIn: JWT_REFRESH_EXPIRES_IN }
    );
  },

  async refreshToken(token) {
    try {
      const decoded = jwt.verify(token, JWT_REFRESH_SECRET);
      const user = await userModel.findById(decoded.id);
      
      if (!user) {
        throw new Error('User not found');
      }

      const newToken = this.generateToken(user);
      const newRefreshToken = this.generateRefreshToken(user);

      return { token: newToken, refreshToken: newRefreshToken };
    } catch (error) {
      throw new Error('Invalid refresh token');
    }
  },

  verifyToken(token) {
    return jwt.verify(token, JWT_SECRET);
  },

  async getProfile(userId) {
    return userModel.findById(userId);
  },

  async getAllUsers() {
    return userModel.getAll();
  }
};

module.exports = authService;
