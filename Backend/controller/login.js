const jwt = require('jsonwebtoken');
const User = require('../model/userModel');

const JWT_SECRET = process.env.JWT_SECRET;

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;


    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }


    const payload = {
      name: user.name,
      email: user.email,

      id: user._id,
      role: user.role
    };


    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });


    res.cookie("token", token, {
      sameSite: "strict",
      maxAge: 60 * 60 * 1000 // 1 hour
    });

    res.status(200).json({
      message: "Login successful",
      token,   // you can omit if you only want cookie
      user: payload
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
