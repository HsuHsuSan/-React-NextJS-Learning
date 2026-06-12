
export default function NewsList({ articles }) {
  if (!articles || articles.length === 0) {
    return <p>No news articles found. Try a different search or category.</p>;
  }

  return (
    <div style={{ display: "grid", gap: "20px", marginTop: "20px" }}>
      {articles.map((article, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            borderRadius: "8px",
          }}
        >
          {article.urlToImage && (
            <img
              src={article.urlToImage}
              alt={article.title}
              style={{ width: "100%", maxHeight: "200px", objectFit: "cover", borderRadius: "4px" }}
            />
          )}
          <h2 style={{ marginTop: "10px" }}>{article.title}</h2>
          <p>{article.description || "No description available."}</p>
          <a href={article.url} target="_blank" rel="noopener noreferrer">
            Read more →
          </a>
        </div>
      ))}
    </div>
  );
}