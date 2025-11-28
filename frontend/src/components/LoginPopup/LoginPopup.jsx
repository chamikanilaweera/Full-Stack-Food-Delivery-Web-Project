import React, { useState, useContext } from 'react';
import './LoginPopup.css';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const LoginPopup = ({ setShowLogin }) => {
  const { url, setUser } = useContext(StoreContext); // url and user setter
  const [currState, setCurrState] = useState("Sign Up");

  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  // Handle both Sign Up and Login
  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent page reload

    try {
      const endpoint = currState === "Sign Up" ? "signup" : "login";
      const response = await axios.post(`${url}/api/auth/${endpoint}`, data);

      if (response.data.success) {
        toast.success(response.data.message);

        // If login, store user info and token
        if (currState === "Login") {
          setUser(response.data.user);
          localStorage.setItem("token", response.data.token);
        }

        setData({ name: "", email: "", password: "" });
        setShowLogin(false);
      } else {
        toast.error(response.data.message);
      }

    } catch (error) {
      console.error("Axios error:", error);
      toast.error(error.response?.data?.message || "Server error");
    }
  };

  return (
    <div className="login-popup-backdrop">
      <ToastContainer position="top-right" autoClose={2000} />
      <div className="login-popup-container">

        {/* Header */}
        <div className="login-popup-header">
          <h2>{currState}</h2>
          <button className="close-btn" onClick={() => setShowLogin(false)}>×</button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="login-popup-form">
          <div className="inputs-container">
            {currState === "Sign Up" && (
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                value={data.name}
                onChange={onChangeHandler}
              />
            )}

            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              value={data.email}
              onChange={onChangeHandler}
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              value={data.password}
              onChange={onChangeHandler}
            />
          </div>

          {/* Bottom buttons */}
          <div className="bottom-section">
            <button type="submit" className="submit-btn">{currState}</button>
            <p className="toggle">
              {currState === "Sign Up" ? (
                <>
                  Already have an account?{" "}
                  <span className="highlight" onClick={() => setCurrState("Login")}>Login</span>
                </>
              ) : (
                <>
                  Don’t have an account?{" "}
                  <span className="highlight" onClick={() => setCurrState("Sign Up")}>Sign Up</span>
                </>
              )}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPopup;
