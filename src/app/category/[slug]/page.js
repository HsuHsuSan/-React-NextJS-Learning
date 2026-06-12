// app/category/[slug]/page.js
"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

export default function CategoryPage() {
  // Get the dynamic ID from URL
  const params = useParams();
  const category = params.slug;
  
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadNews() {
      setIsLoading(true);
      try {
        const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=3edee9cdd8494b64b71d3033ed81f34a`;
        const response = await fetch(url);
        const newsData = await response.json();
        setArticles(newsData.articles || []);
      } catch (error) {
        console.error("Error:", error);
        setArticles([]);
      } finally {
        setIsLoading(false);
      }
    }
    
    loadNews();
  }, [category]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>📰 {category} News</h1>
      
      {isLoading ? (
        <p>Loading {category} news...</p>
      ) : (
        <div>
          {articles.length === 0 ? (
            <p>No news found for {category}</p>
          ) : (
            articles.map((article, index) => (
              <div key={index} style={{
                border: "1px solid #ddd",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "8px"
              }}>
                <h3>{article.title}</h3>
                <p>{article.description || "No description"}</p>
                <a href={article.url} target="_blank">Read more →</a>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}