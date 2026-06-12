
"use client";

import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [text, setText] = useState("");

  const handleSearch = (e) => {
    setText(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <div style={{ margin: "20px 0" }}>
      <input
        type="text"
        value={text}
        placeholder="Search news...."
        onChange={handleSearch}
        style={{
          padding: "8px",
          width: "300px",
          fontSize: "16px",
          border: "1px solid #ccc",
          borderRadius: "4px"
        }}
      />
    </div>
  );
}