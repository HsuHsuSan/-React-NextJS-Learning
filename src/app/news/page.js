"use client";

import { useState, useEffect } from "react";
import NewsList from "@/components/NewsList";
import CategoryFilter from "@/components/CategoryFilter";
import SearchBar from "@/components/SearchBar";

export default function NewsPage() {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState("general");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchNews() {
      const res = await fetch(
        `https://newsapi.org/v2/top-headlines?country=us&apiKey=3edee9cdd8494b64b71d3033ed81f34a`
      );
      const data = await res.json();
      setArticles(data.articles);
    }

    fetchNews();
  }, [category, search]);

  return (
    <div>
      <h1>📰 Live News</h1>

      <SearchBar onSearch={setSearch} />
      <CategoryFilter onChange={setCategory} />

      <NewsList articles={articles} />
      
    </div>
  );
}