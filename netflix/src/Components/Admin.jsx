import React from "react";
import bg from "../assets/black.jpg";
import image from "../assets/goat.jpg";
import image1 from "../assets/bigil.jpg";
import image2 from "../assets/varisu.jpg";
import image3 from "../assets/thalaiva.jpg";

export default function AdminPage() {
  return (
    <div
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        minHeight: "100vh",
        width: "100vw",
        margin: 0,
        padding: "20px",
        color: "white",
        overflowX: "hidden",
        overflowY: "auto",
      }}
    >
      {/* HIDE SCROLL BAR */}
      <style>
        {`
          ::-webkit-scrollbar {
            display: none;
          }
          body {
            margin: 0;
            overflow-x: hidden !important;
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}
      </style>
      <h1 style={{ textAlign: "center", color: "red", marginTop: "20px" }}>
        ADMIN CONTROL PANEL
      </h1>

      <h2 style={{ textAlign: "center", marginBottom: "40px" }}>
        Manage Movies & Users
      </h2>

      <div style={{ width: "90%", margin: "0 auto" }}>

        <h2 style={{ marginBottom: "10px" }}>Uploaded Movies</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "25px",
            marginBottom: "50px",
          }}
        >
          {[image, image1, image2, image3, image].map((img, index) => (
            <div
              key={index}
              style={{
                background: "rgba(0,0,0,0.6)",
                padding: "10px",
                borderRadius: "10px",
                textAlign: "center",
                border: "2px solid red",
              }}
            >
              <img
                src={img}
                alt="poster"
                style={{
                  width: "100%",
                  height: "280px",
                  borderRadius: "10px",
                  objectFit: "cover",
                }}
              />
              <p style={{ marginTop: "10px" }}>Movie {index + 1}</p>
            </div>
          ))}
        </div>

        
        <h2 style={{ marginBottom: "10px" }}>User Management</h2>

        <div
          style={{
            background: "rgba(0,0,0,0.7)",
            padding: "20px",
            borderRadius: "10px",
            border: "2px solid red",
            marginBottom: "50px",
          }}
        >
          <p style={{ marginBottom: "10px" }}>
            • Total Users: <b>42</b>
          </p>
          <p style={{ marginBottom: "10px" }}>
            • Active Users: <b>10</b>
          </p>
          <p>
            • Subscription Status: <b>Premium</b>
          </p>
        </div>

      
        <p style={{ textAlign: "center", paddingBottom: "30px" }}>
          © 2025 Netflix Admin Panel
        </p>
      </div>
    </div>
  );
}
