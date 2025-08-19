const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    image: {
      type: String,
      required: true,
    },
    username: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    mobilenumber: {
      type: String,
      required: true,
      match: /^\d{10}$/,
    },
    address: {
      type: String,
      required: true,
    },
    fullname: {
      type: String,
      required: true,
    },
  },
  { collection: "Login" }
);

module.exports = mongoose.model("User", userSchema);
