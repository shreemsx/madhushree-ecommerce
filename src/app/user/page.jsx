'use client';

import React, { useState } from "react";

function User() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  
  const getUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setUsers(data); 
    } catch (error) {
      console.error("Error fetching users:", error);
      setError("Failed to fetch users. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1 style={{ color: "#27ae60" }}>User List</h1>
      <button
        onClick={getUsers}
        disabled={loading}
        style={{
          padding: "10px 20px",
          marginTop: "20px",
          cursor: loading ? "not-allowed" : "pointer",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          backgroundColor: loading ? "#cccccc" : "#1dcbe9ff",
          fontWeight: "bold"
        }}
      >
        {loading ? "Loading..." : "Get Users"}
      </button>

      {error && (
        <div style={{ 
          color: "red", 
          marginTop: "10px", 
          padding: "10px", 
          backgroundColor: "#ffe6e6", 
          borderRadius: "4px" 
        }}>
          {error}
        </div>
      )}

      <div style={{ marginTop: "20px" }}>
        {users.length > 0 ? (
          <ul style={{ listStyleType: "none", padding: 0 }}>
            {users.map((user) => (
              <li key={user.id} style={{ marginBottom: "10px", fontWeight: "bold" }}>
                {user.name}
              </li>
            ))}
          </ul>
        ) : !loading && !error ? (
          <p>No users fetched yet.</p>
        ) : null}
      </div>
    </div>
  );
}

export default User;