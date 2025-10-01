const User = require('../models/user');
const tokenUtils = require('../utils/tokenUtils');

module.exports = {
  registerUser: async (userData) => {
    // Check if a user already exists with the same email or username
    const existingUser = await User.findOne({ $or: [{ email: userData.email }, { username: userData.username }] });
    if (existingUser) {
      throw new Error('User with given email or username already exists');
    }
    const user = new User(userData);
    await user.save();
    const token = tokenUtils.generateToken(user);
    return { user, token };
  },
  loginUser: async (email, password) => {
    const user = await User.findOne({ email });
    if (!user) {
      throw new Error('Invalid email or password');
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw new Error('Invalid email or password');
    }
    const token = tokenUtils.generateToken(user);
    return { user, token };
  }
};
