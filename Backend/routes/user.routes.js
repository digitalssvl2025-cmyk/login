const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller.js");

// Create user (with image upload)
router.post(
  "/save",
  userController.upload.single("image"),
  userController.createUser
);
// Get all users
router.get("/alldata", userController.getUsers);

// Search user by username or fullname
router.get("/search", userController.getUserById);

// Get user by id
router.get("/:id", userController.getUserById);

// Update user
router.put(
  "/:id",
  userController.upload.single("image"),
  userController.updateUser
);

// Delete user
router.delete("/:id", userController.deleteUser);

module.exports = router;
