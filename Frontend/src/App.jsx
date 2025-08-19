import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import UserCard from "./Components/UserCard";
import Dashboard from "./Pages/Dashboard";
import Navbar from "./Components/Navbar";
import Login from "./Pages/Login";
import UserProfile from "./Pages/UserProfile";
import "./App.css";

function PrivateRoute({ auth, children }) {
  return auth ? children : <Navigate to="/" replace />;
}

function App() {
  const [auth, setAuth] = useState(false);

  useEffect(() => {
    // Check if token exists at start
    const token = localStorage.getItem("token");
    if (token) setAuth(true);
  }, []);

  return (
    <Router>
      <div className="flex flex-col min-h-screen w-full">
        {auth && <Navbar />}
        <Routes>
          <Route path="/" element={<Login setAuth={setAuth} />} />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute auth={auth}>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/user/:id"
            element={
              <PrivateRoute auth={auth}>
                <UserProfile />
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
