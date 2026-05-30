const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const normalizedEmail = email ? email.trim().toLowerCase() : "";

    // Check if user already exists
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json("Email is already registered");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let role = "user";
    if (normalizedEmail && (normalizedEmail.startsWith("admin@") || normalizedEmail === "admin@codealpha.com")) {
      role = "admin";
    }

    const user = await User.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      role,
    });

    res.json(user);
  } catch (err) {
    console.error("Registration error:", err);
    res.status(500).json("Registration failed: " + (err.message || "Server error"));
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = email ? email.trim().toLowerCase() : "";

    const user = await User.findOne({ email: normalizedEmail });

    if (!user) return res.status(400).json("User not found");

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) return res.status(400).json("Invalid password");

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token, user });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json("Authentication failed");
  }
};

// GET ALL USERS (Admin only)
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find({}, "-password");
    res.json(users);
  } catch (err) {
    console.error("Get users error:", err);
    res.status(500).json("Failed to fetch users");
  }
};

// DELETE USER (Admin only)
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (req.user.id === id) {
      return res.status(400).json("You cannot delete your own admin account");
    }
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json("User not found");
    }
    res.json("User successfully deleted");
  } catch (err) {
    console.error("Delete user error:", err);
    res.status(500).json("Failed to delete user");
  }
};