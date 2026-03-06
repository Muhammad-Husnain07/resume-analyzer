const catchAsync = require('../utils/catchAsync');
const authService = require('../services/authService');

const register = catchAsync(async (req, res) => {
  const { name, email, password } = req.body;
  
  const result = await authService.register(name, email, password);

  res.status(201).json({
    success: true,
    token: result.token,
    user: result.user
  });
});

const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;
  
  const result = await authService.login(email, password);

  res.status(200).json({
    success: true,
    token: result.token,
    user: result.user
  });
});

const getMe = catchAsync(async (req, res) => {
  const user = await authService.getProfile(req.user._id);

  res.status(200).json({
    success: true,
    user
  });
});

module.exports = {
  register,
  login,
  getMe
};
