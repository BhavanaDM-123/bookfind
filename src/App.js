import React, { useState } from "react";

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchBooks = async () => {
    if (!query) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${query}`
      );
      const data = await res.json();
      if (data.docs.length === 0) {
        setError("No books found.");
      }
      setBooks(data.docs.slice(0, 12));
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "2rem",
        background: "#f0f0f0",
      }}
    >
      <h1
        style={{ fontSize: "2rem", color: "#1e40af", marginBottom: "1.5rem" }}
      >
        📚 Book Finder
      </h1>

      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem" }}>
        <input
          type="text"
          placeholder="Search books by title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchBooks()}
          style={{
            padding: "0.5rem",
            borderRadius: "0.5rem",
            border: "1px solid #ccc",
            width: "18rem",
          }}
        />
        <button
          onClick={searchBooks}
          style={{
            padding: "0.5rem 1rem",
            background: "#1e40af",
            color: "white",
            borderRadius: "0.5rem",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "1rem",
          width: "100%",
        }}
      >
        {books.map((book, index) => (
          <div
            key={index}
            style={{
              background: "white",
              borderRadius: "0.5rem",
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <img
              src={
                book.cover_i
                  ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                  : "https://via.placeholder.com/150"
              }
              alt={book.title}
              style={{
                height: "160px",
                width: "112px",
                objectFit: "cover",
                marginBottom: "0.5rem",
              }}
            />
            <h2 style={{ fontWeight: "bold", textAlign: "center" }}>
              {book.title}
            </h2>
            <p
              style={{
                fontSize: "0.85rem",
                color: "#555",
                textAlign: "center",
              }}
            >
              {book.author_name
                ? book.author_name.join(", ")
                : "Unknown Author"}
            </p>
            <p style={{ fontSize: "0.75rem", color: "#888" }}>
              First published: {book.first_publish_year || "N/A"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
