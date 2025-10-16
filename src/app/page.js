'use client';

import React from "react";

export default function Home() {
  return (
    <div style={{ textAlign: "center", padding: "40px 20px" }}>
      <h1 style={{ fontSize: "2.5rem", color: "#2980b9", marginBottom: "20px" }}>
        Welcome to Our Store 🛍️
      </h1>
      <p style={{ fontSize: "1.2rem", color: "#333", maxWidth: "600px", margin: "0 auto 30px" }}>
        Explore our amazing collection of products and find exactly what you need.
      </p>
      
      <div style={{ 
        display: "flex", 
        justifyContent: "center", 
        gap: "20px", 
        flexWrap: "wrap",
        marginTop: "40px"
      }}>
        <div style={{
          backgroundColor: "#f8f9fa",
          padding: "30px",
          borderRadius: "10px",
          width: "250px",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
        }}>
          <h2 style={{ color: "#27ae60" }}>Quality Products</h2>
          <p>We offer only the best products from trusted brands.</p>
        </div>
        
        <div style={{
          backgroundColor: "#f8f9fa",
          padding: "30px",
          borderRadius: "10px",
          width: "250px",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
        }}>
          <h2 style={{ color: "#2980b9" }}>Fast Shipping</h2>
          <p>Get your orders delivered quickly and safely to your doorstep.</p>
        </div>
        
        <div style={{
          backgroundColor: "#f8f9fa",
          padding: "30px",
          borderRadius: "10px",
          width: "250px",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
        }}>
          <h2 style={{ color: "#e74c3c" }}>24/7 Support</h2>
          <p>Our customer service team is always ready to help you.</p>
        </div>
      </div>
      
      <div style={{ marginTop: "40px" }}>
        <a 
          href="/product" 
          style={{
            display: "inline-block",
            padding: "12px 30px",
            backgroundColor: "#27ae60",
            color: "white",
            textDecoration: "none",
            borderRadius: "5px",
            fontWeight: "bold",
            fontSize: "1.1rem",
            transition: "background-color 0.3s"
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = "#219653"}
          onMouseOut={(e) => e.target.style.backgroundColor = "#27ae60"}
        >
          Shop Now
        </a>
      </div>
    </div>
  );
}