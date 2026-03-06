const jwt = require('jsonwebtoken');
const User = require('../models/User');
const config = require('../config');
const { ConflictError, UnauthorizedError } = require('../utils/AppError');

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, config.env.jwtSecret, {
    expiresIn: config.env.jwtExpiresIn
  });
};

const register = async (name, email, password) => {
  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    throw new ConflictError('User with this email already exists');
  }

  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password
  });

  const token = generateToken(user._id);

  return {
    token,
    user
  };
};

const login = async (email, password) => {
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  
  if (!user || !(await user.comparePassword(password))) {
    throw new UnauthorizedError('Invalid email or password');
  }

  const token = generateToken(user._id);

  return {
    token,
    user
  };
};

const getProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new UnauthorizedError('User not found');
  }
  return user;
};

module.exports = {
  register,
  login,
  getProfile,
  generateToken
};
