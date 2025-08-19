// const jwt = require("jsonwebtoken");
// require("dotenv").config();

// const adminLogin = (req, res) => {
//   const { username, password } = req.body;
//   const adminName = process.env.ADMIN_NAME;
//   const adminPassword = process.env.Admin_PASSWORD;
//   if (username !== adminName || password !== adminPassword) {
//     return res.status(401).json({ message: "Invalid credentials" });
//   }
//   const token = jwt.sign(
//     { username: adminName, role: "admin" },
//     process.env.JWT_SECRET,
//     { expiresIn: "1h" }
//   );
//   res.json({ success: true, token });
// };

// module.exports = { adminLogin };


const jwt = require("jsonwebtoken");
require("dotenv").config();

const adminLogin = (req, res) => {
  const { username, password } = req.body;

  const adminName = process.env.ADMIN_NAME;
  const adminPassword = process.env.ADMIN_PASSWORD; // ✅ fixed case

  if (username !== adminName || password !== adminPassword) {
    return res
      .status(401)
      .json({ success: false, message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { username: adminName, role: "admin" },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({ success: true, token });
};

module.exports = { adminLogin };
