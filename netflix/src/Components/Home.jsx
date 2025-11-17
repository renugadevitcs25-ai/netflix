import React from "react";
import goat from "../assets/goat.jpg";
import bigil from "../assets/bigil.jpg";
import varisu from "../assets/varisu.jpg";
import thalaiva from "../assets/thalaiva.jpg";

function Home() {
  const posters = [goat, bigil, varisu, thalaiva, goat, bigil];

  return (
    <div
      style={{
        backgroundColor: "black",
        color: "white",
        padding: "20px",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      <h1 style={{ textAlign: "center", color: "red" }}>WELCOME TO NETFLIX</h1>

      <h2 style={{ textAlign: "center" }}>
        Watch Unlimited Movies and TV Shows With Us
      </h2>

      {/* Scrollable Row */}
      <div
        className="row"
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "20px",
          overflowX: "auto",
          whiteSpace: "nowrap",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {posters.map((src, index) => (
          <img
            key={index}
            src={src}
            style={{
              width: "200px",
              height: "300px",
              borderRadius: "12px",
            }}
          />
        ))}
      </div>
    </div>
  );
}
export default Home;
