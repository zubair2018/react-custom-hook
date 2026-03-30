import React from "react";
import useFetch from "./hooks/useFetch";
import "./App.css";

export default function App() {
  const { data, loading, error } = useFetch(
    "https://api.escuelajs.co/api/v1/products"
  );

  return (
    <div className="app-container">
      <header className="header">
        <h1>Products Gallery</h1>
        <p>Custom Hook: useFetch</p>
      </header>

      {loading && (
        <div className="loading">
          <div className="spinner" />
          <p>Loading products...</p>
        </div>
      )}

      {error && !loading && (
        <div className="error">
          <h3>Something went wrong</h3>
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && Array.isArray(data) && (
        <div className="grid">
          {data.slice(0, 12).map((product) => (
            <div key={product.id} className="card">
              <img
                className="image"
                src={product?.images?.[0]}
                alt={product?.title}
                onError={(e) => {
                  e.currentTarget.src =
                    "https://via.placeholder.com/400x300?text=No+Image";
                }}
              />
              <div className="content">
                <h3 className="title">{product.title}</h3>
                <p className="price">${product.price}</p>
                <p className="category">{product?.category?.name}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}