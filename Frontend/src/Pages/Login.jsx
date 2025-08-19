import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

// export default function Login({ setAuth }) {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       const res = await api.post("/admin/login", { username, password });
//       if (res.data.success) {
//         localStorage.setItem("token", res.data.token);
//         setAuth(true);
//         window.location.href = "/dashboard";
//       } else {
//         setError("Invalid credentials");
//       }
//     } catch (err) {
//       setError("Invalid credentials");
//     }
//   };

const Login = ({ setAuth }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await axios.post(
        import.meta.env.VITE_API_URL + "/admin/login",
        {
          username,
          password,
        }
      );
      if (response.data.success) {
        localStorage.setItem("token", response.data.token);
        setAuth(true);
        window.location.href = "/dashboard";
      } else {
        setError(response.data.message || "Invalid credentials");
      }
    } catch (error) {
      setError("Invalid credentials");
    }
  };

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center min-h-screen min-w-full 
                 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.form
        onSubmit={handleSubmit}
        className="backdrop-blur-xl bg-white/10 p-8 sm:p-12 rounded-2xl shadow-2xl w-full max-w-md border border-white/20"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
      >
        <motion.h1
          className="text-3xl sm:text-4xl font-extrabold text-center mb-8 
                     bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Welcome Back 👋
        </motion.h1>

        {error && (
          <motion.p
            className="text-red-400 text-center mb-4 text-sm sm:text-base"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {error}
          </motion.p>
        )}

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1 opacity-70">
            Username
          </label>
          <input
            className="w-full p-3 rounded-xl bg-gray-700/60 focus:outline-none focus:ring-2 
                       focus:ring-blue-500 transition"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1 opacity-70">
            Password
          </label>
          <input
            type="password"
            className="w-full p-3 rounded-xl bg-gray-700/60 focus:outline-none 
                       focus:ring-2 focus:ring-purple-500 transition"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.05 }}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 
                     hover:to-purple-700 transition text-white font-semibold p-3 rounded-xl shadow-lg"
        >
          Login
        </motion.button>
      </motion.form>
    </motion.div>
  );
};

export default Login;
