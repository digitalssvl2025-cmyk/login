const User = require("../models/user.model");
const bcrypt = require("bcrypt");
const path = require("path");
const { uploadOnCloudinary } = require("../utils/cloudinary");
const { upload } = require("../middlewares/multer.middleware");

// Create User
const createUser = async (req, res) => {
  try {
    const { username, password, mobilenumber, address, fullname } = req.body;
    if (!req.file)
      return res.status(400).json({ message: "Image is required" });
    if (!username || !password || !mobilenumber || !address || !fullname) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (!/^\d{10}$/.test(mobilenumber)) {
      return res
        .status(400)
        .json({ message: "Mobile number must be 10 digits" });
    }
    const existingUser = await User.findOne({ username });
    if (existingUser)
      return res.status(409).json({ message: "Username already exists" });
    const hashedPassword = await bcrypt.hash(password, 10);
    // Upload image to Cloudinary
    let cloudinaryResult;
    try {
      cloudinaryResult = await uploadOnCloudinary(req.file.path);
    } finally {
      // Remove temp file after upload attempt
      const fs = require("fs");
      if (fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
    }
    if (!cloudinaryResult || !cloudinaryResult.url) {
      return res
        .status(500)
        .json({ message: "Image upload to Cloudinary failed" });
    }
    const user = new User({
      image: cloudinaryResult.url,
      username,
      password: hashedPassword,
      mobilenumber,
      address,
      fullname,
    });
    await user.save();
    res.status(201).json({ message: "User created successfully", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get All Users
const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get User by ID, username, or fullname
const getUserById = async (req, res) => {
  try {
    let user = null;
    if (req.query.username) {
      user = await User.findOne({ username: req.query.username });
    } else if (req.query.fullname) {
      user = await User.findOne({ fullname: req.query.fullname });
    } else {
      user = await User.findById(req.params.id);
    }
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update User
const updateUser = async (req, res) => {
  try {
    const { username, password, mobilenumber, address, fullname } = req.body;
    const updateData = { username, mobilenumber, address, fullname };
    if (password) updateData.password = await bcrypt.hash(password, 10);
    if (req.file) updateData.image = req.file.path;
    const user = await User.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User updated", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete User
const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  upload,
};
