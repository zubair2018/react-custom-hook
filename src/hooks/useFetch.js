import { useEffect, useState, useCallback } from "react";

function useFetch(url) {
  // data will store API response
  const [data, setData] = useState([]);

  // loading tells us if fetch is still running
  const [loading, setLoading] = useState(true);

  // error will store error message if something goes wrong
  const [error, setError] = useState("");

  // I used useCallback so the same function can be reused
  // and it only changes when the url changes
  const getData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(url);
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError("Failed to fetch data");
    }

    setLoading(false);
  }, [url]);

  useEffect(() => {
    // whenever url changes, fetch data again
    getData();
  }, [getData]);

  return { data, loading, error };
}

export default useFetch;