const authService = require("../services/auth.service");
const generateToken = require("../utils/jwt");

const register = async (req, res, next) => {
  try {
    const user = await authService.registerUser(req.body);

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user,
    });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await authService.loginUser(email, password);

    const token = generateToken(user._id);

    res.json({
      success: true,
      token,
      user,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login };