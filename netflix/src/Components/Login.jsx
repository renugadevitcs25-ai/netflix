import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import netflix from "../assets/netflix.jpg";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalText, setModalText] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    if (username === "user@gmail.com" && password === "1234") {
      setModalText("Welcome User");
      setShowModal(true);

      setTimeout(() => navigate("/user"), 2000);

    } else if (username === "admin@gmail.com" && password === "12345") {
      setModalText("Welcome Admin");
      setShowModal(true);

      setTimeout(() => navigate("/admin"), 2000);

    } else {
      setModalText("Unauthorized Access!");
      setShowModal(true);

      setTimeout(() => {
        setShowModal(false);
        navigate("/login");
      }, 2000);
    }
  };

  return (
    <div
      style={{
        backgroundImage: `url(${netflix})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
      }}
    >
      {/* Netflix Dark Overlay */}
      <div
        style={{
          position: "absolute",
          height: "100%",
          width: "100%",
          background: "rgba(0, 0, 0, 0.6)",
        }}
      ></div>

      {/* Login Box */}
      <div
        style={{
          width: "380px",
          padding: "40px",
          backgroundColor: "rgba(0, 0, 0, 0.75)",
          borderRadius: "10px",
          zIndex: 2,
          color: "white",
        }}
      >
        <h1 style={{ marginBottom: "25px", fontWeight: "700" }}>Sign In</h1>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "5px",
            background: "#333",
            border: "none",
            color: "white",
          }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "25px",
            borderRadius: "5px",
            background: "#333",
            border: "none",
            color: "white",
          }}
        />

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#E50914",
            border: "none",
            borderRadius: "5px",
            fontWeight: "600",
            fontSize: "16px",
            color: "white",
            cursor: "pointer",
          }}
        >
          Sign In
        </button>
      </div>

      {/* Modal */}
     
    {showModal && (
  <div
    style={{
      position: "fixed",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      padding: "12px 25px",
      background: "black",
      color: "white",
      borderRadius: "10px",
      border: "2px solid red",
      zIndex: 10,
      fontWeight: "bold",
      height: "250px",
      width: "250px",

      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
    }}
  >
    {modalText}
  </div>
)}
</div>
  );
}


export default Login;
