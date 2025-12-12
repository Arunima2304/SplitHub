import User from "../models/User.mjs";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: "30d",
    });
};

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userExist = await User.findOne({ email });
    if (userExist) {
        return res.status(400).json({ error: "User already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed
    });
    
    // Send back user data (excluding password) and token
    res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id)
    });
  } catch (error) {
    res.status(500).json({ error: "Server error during registration" });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Select the password field explicitly for comparison
    const user = await User.findOne({ email }).select('+password'); 
    
    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
        return res.status(401).json({ error: "Wrong password" });
    }

    // Send back user data (without password) and token
    res.json({ 
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
        },
        token: generateToken(user._id)
    });
  } catch (error) {
    res.status(500).json({ error: "Server error during login" });
  }
};