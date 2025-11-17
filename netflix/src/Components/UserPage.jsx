import React from "react";
import image from "../assets/goat.jpg";
import image1 from "../assets/bigil.jpg";
import image2 from "../assets/varisu.jpg";
import image3 from "../assets/thalaiva.jpg";
import imageblack from "../assets/black.jpg";

export default function UserPage() {
  return (
    <div
      style={{
        backgroundImage: `url(${imageblack})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        width: "100vw",
        height: "100vh",      // IMPORTANT
        margin: 0,
        padding: "20px",
        color: "white",

        overflowX: "hidden",
        overflowY: "hidden",   // REMOVE VERTICAL SCROLL
      }}
    >
      <style>
        {`
          body {
            margin: 0;
            overflow-y: hidden !important;   /* No vertical scroll */
            overflow-x: hidden !important;
          }
          .scroll-row::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>

      <h1 style={{ textAlign: "center", color: "red" }}>WELCOME TO NETFLIX</h1>
      <h2 style={{ textAlign: "center" }}>
        Watch Unlimited Movies and TV Shows With Us
      </h2>

      <div
        className="scroll-row"
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "20px",
          overflowX: "auto",
          whiteSpace: "nowrap",

          msOverflowStyle: "none",
          scrollbarWidth: "none",
        }}
      >
        <img src={image} style={{ width: "200px", height: "300px", borderRadius: "10px" }} />
        <img src={image1} style={{ width: "200px", height: "300px", borderRadius: "10px" }} />
        <img src={image2} style={{ width: "200px", height: "300px", borderRadius: "10px" }} />
        <img src={image3} style={{ width: "200px", height: "300px", borderRadius: "10px" }} />
        <img src={image} style={{ width: "200px", height: "300px", borderRadius: "10px" }} />
      </div>
    </div>
  );
}
