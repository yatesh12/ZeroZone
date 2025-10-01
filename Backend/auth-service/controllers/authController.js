const { validationResult } = require('express-validator');
const authService = require('../services/authService');

exports.signup = async (req, res) => {
  // Validate request inputs
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  try {
    const { username, email, password } = req.body;
    const result = await authService.registerUser({ username, email, password });
    res.status(201).json({ user: result.user, token: result.token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  // Validate request inputs
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  try {
    const { email, password } = req.body;
    const result = await authService.loginUser(email, password);
    res.status(200).json({ user: result.user, token: result.token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
