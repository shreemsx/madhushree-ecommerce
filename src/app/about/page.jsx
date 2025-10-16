import React from "react";

function About() {
  return (
    <div
      style={{
        maxWidth: "850px",
        margin: "50px auto",
        padding: "40px",
        background: "#ffffff",
        borderRadius: "16px",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "30px",
        }}
      >
       

        {/* Personal Details */}
        <div style={{ flex: 1 }}>
          <h1 style={{ color: "#007bff", marginBottom: "10px" }}>Madhu Shree M</h1>
          <h3 style={{ margin: "8px 0", color: "#333" }}>
            Department of Artificial Intelligence and Data Science
          </h3>
          <h4 style={{ margin: "8px 0", color: "#666" }}>
            [knowledge institute of technology], [salem]
          </h4>

          <p
            style={{
              fontSize: "1.05rem",
              color: "#444",
              lineHeight: "1.8",
              marginTop: "16px",
            }}
          >
            Hello! 👋 I'm <strong>Madhu Shree</strong>, a tech enthusiast passionate
            about learning, creating, and innovating with technology. I enjoy
            exploring fields like <strong>Web Development</strong>,{" "}
            <strong>Artificial Intelligence</strong>, and{" "}
            <strong>Machine Learning</strong>.
          </p>

          <p
            style={{
              fontSize: "1rem",
              color: "#555",
              lineHeight: "1.8",
              marginTop: "12px",
            }}
          >
            I love solving real-world problems through code and turning ideas
            into interactive applications. I'm constantly expanding my
            technical skills by working on projects, participating in hackathons,
            and collaborating with like-minded peers. Outside of coding, I enjoy
            designing creative interfaces, learning about startups, and sharing
            knowledge with others.
          </p>
        </div>
      </div>

      {/* Hobbies / Interests Section */}
      <div style={{ marginTop: "40px" }}>
        <h2 style={{ color: "#007bff", marginBottom: "16px" }}>Interests & Hobbies</h2>
        <ul style={{ fontSize: "1.05rem", color: "#444", lineHeight: "1.8" }}>
          <li>💻 Coding and Web Development</li>
          <li>🤖 Artificial Intelligence & Machine Learning</li>
          <li>🎨 UI/UX Design and Creativity</li>
          <li>📚 Reading Tech Blogs and Self-Improvement Books</li>
          <li>🎵 Listening to Music and Exploring New Tech Trends</li>
        </ul>
      </div>
    </div>
  );
}

export default About;
