"use client";
import { useState, useEffect } from "react";
export default function HomePage() {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState("general");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadNews();
  }, [category, searchQuery]);
  async function loadNews() {
    setIsLoading(true);

    try {
      let newsUrl;

      if (searchQuery !== "") {

        newsUrl = `https://newsapi.org/v2/everything?q=${searchQuery}&apiKey=3edee9cdd8494b64b71d3033ed81f34a`;
      } else {

        newsUrl = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=3edee9cdd8494b64b71d3033ed81f34a`;
      }


      const response = await fetch(newsUrl);
      const newsData = await response.json();
      setArticles(newsData.articles || []);

    } catch (error) {
      console.error("Oops! Error loading news:", error);
      setArticles([]);
     } finally {
      setIsLoading(false);
     }
  }
  return (
    <div style={{ padding: "20px" }}>
      <h1>📰 My News App</h1>
      <input
        type="text"
        placeholder="Search news..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{
          padding: "10px",
          width: "100%",
          marginBottom: "10px",
          fontSize: "16px"
        }}
      />
      <div style={{ marginBottom: "20px" }}>
        {["general", "business", "technology", "sports", "entertainment"].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{
              margin: "5px",
              padding: "8px 16px",
              backgroundColor: category === cat ? "blue" : "black",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            {cat}
          </button>
        ))}
      </div>
      {searchQuery && <p> Showing search results for: "{searchQuery}"</p>}
      {!searchQuery && <p>Category: {category}</p>}
      {isLoading ? (
        <p>⏳ Loading news... Please wait!</p>
      ) : (
        <div>
          {articles.length === 0 ? (
            <p> No news found. Try another search!</p>
          ) : (
            articles.map((article, index) => (
              <div key={index} style={{
                border: "1px solid #ddd",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "8px"
              }}>
                {article.urlToImage && (
                  <img
                    src={article.urlToImage}
                    alt={article.title}
                    style={{ width: "100%", maxHeight: "200px", objectFit: "cover", borderRadius: "5px" }}
                  />
                )}
                <h3>{article.title}</h3>
                <p>{article.description || "No description available"}</p>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "blue", textDecoration: "none" }}
                >
                  Read full article →
                </a>


              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}