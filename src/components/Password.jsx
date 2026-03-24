import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "../css/password.css"; // optional for styling

const PasswordInput = () => {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => setShowPassword(!showPassword);

  return (
    <div className="password-wrapper">
      <input
        type={showPassword ? "text" : "password"} // toggle type
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <span className="eye-icon" onClick={togglePassword}>
        {showPassword ? <FaEyeSlash /> : <FaEye />}
      </span>
    </div>
  );
};

export default PasswordInput;