
"use client";

import { useState } from "react";

export default function CategoryFilter({ onChange }) {
  const [category, setCategory] = useState("general");
  
  const categories = ["general", "business", "entertainment", "health", "science", "sports", "technology"];

  const handleChange = (cat) => {
    setCategory(cat);
    onChange(cat);
  };

  return (
    <div style={{ margin: "20px 0", display: "flex", gap: "10px", flexWrap: "wrap" }}>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => handleChange(cat)}
          style={{
            padding: "8px 16px",
            backgroundColor: category === cat ? "#0070f3" : "#f0f0f0",
            color: category === cat ? "white" : "black",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}