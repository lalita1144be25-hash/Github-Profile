import "./App.css";
import { useState } from "react";

const App = () => {
  const [username, setusername] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [repo, setRepo] = useState([]);

  async function searchUser(e) {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      let url = `https://api.github.com/users/${encodeURIComponent(username)}`;

      const res = await fetch(url);

      if (!res.ok) throw new Error("User not found");

      const data = await res.json();
      setUser(data);
      console.log(data);

      let url2 = `https://api.github.com/users/${encodeURIComponent(username)}/repos`;

      const res2 = await fetch(url2);

      if (!res2.ok) throw new Error("Repos not found");

      const data2 = await res2.json();
      setRepo(data2);
      console.log(data2);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="container">
        <h1>Github Profile Viewer</h1>

        <form onSubmit={searchUser}>
          <input
            type="search"
            value={username}
            onChange={(e) => setusername(e.target.value)}
            placeholder="Enter GitHub username"
          />

          <button disabled={loading}>
            {loading ? "Loading..." : "Search"}
          </button>
        </form>

        {error && <p>{error}</p>}

        <div className="profile">
          {user && (
            <div className="profile-data">
              <img src={user.avatar_url} alt={user.login} />

              <h2>{user.name}</h2>

              <p>{user.bio}</p>

              <a
                href={user.html_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                View GitHub Profile
              </a>
            </div>
          )}
        </div>

        <div className="repos">
          {repo.length > 0 && (
            <div>
              <h3>Repositories</h3>
              {repo.map((val)=>(
                <h2><a href="">
                  {val.name}
                </a></h2>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default App;