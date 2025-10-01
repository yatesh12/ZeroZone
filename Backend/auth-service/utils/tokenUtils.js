const jwt = require('jsonwebtoken');
const config = require('../config/config');

module.exports = {
  generateToken: (user) => {
    const payload = { id: user._id, email: user.email };
    return jwt.sign(payload, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
  },
  verifyToken: (token) => {
    return jwt.verify(token, config.jwtSecret);
  }
};
