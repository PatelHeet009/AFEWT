import React, { useState, useEffect } from "react";
import useDebounce from "../../hooks/useDebounce";

// Custom Hook
function useFetch(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);

    fetch(url)
      .then((res) => res.json())
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [url]);

  return { data, loading, error };
}

// Main Component
function Pr5() {
  const [search, setSearch] = useState("");

  const value = useDebounce(search, 500);

  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  const users = data.filter((user) =>
    user.name.toLowerCase().includes(value.toLowerCase())
  );

  return (
    <div>
      <h2>Debounced User Search</h2>

      <input
        type="text"
        placeholder="Search User"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      {users.map((user) => (
        <h4 key={user.id}>{user.name}</h4>
      ))}

      {!loading && users.length === 0 && <p>No User Found</p>}
    </div>
  );
}

export default Pr5;