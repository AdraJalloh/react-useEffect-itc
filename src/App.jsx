import { useEffect, useState } from "react";

function App() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  console.log(posts);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
        );

        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }
        const data = await response.json();
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  console.log(users);

  if (loading) {
    return <h2>Loading posts...</h2>;
  }

  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div className="container mx-auto">
      <h1>JSONPlaceholder posts</h1>

      {posts.map((post) => (
        <div key={post.id} className="card">
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}

      {users.map((user) => (
        <div key={user.id} className="p-6 mb-6 bg-teal-500">
          <h3 className="text-2xl text-white">{user.name}</h3>
          <p className="text-slate-200">{user.email}</p>
          <p className="text-slate-200">{user.phone}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
