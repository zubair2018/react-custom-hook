import "./App.css";
import useFetch from "./hooks/useFetch";

function App() {
  const { data, loading, error } = useFetch(
    "https://api.escuelajs.co/api/v1/products"
  );

  return (
    <div className="App">
      <h1>Products Gallery</h1>
      <p>Custom Hook: useFetch</p>

      {loading && <h2>Loading products...</h2>}

      {error && <h2>{error}</h2>}

      <div className="products">
        {!loading &&
          !error &&
          data.slice(0, 8).map((item) => (
            <div className="card" key={item.id}>
              <img src={item.images[0]} alt={item.title} />
              <h3>{item.title}</h3>
              <p>Price: ${item.price}</p>
            </div>
          ))}
      </div>
    </div>
  );
}

export default App;