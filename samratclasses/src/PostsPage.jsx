import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("https://samratclasses.com/api/posts")
      .then(res => setPosts(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="container" style={{ marginTop: 32 }}>
      <button onClick={() => navigate('/')} style={{ marginBottom: 18, background: '#B91C1C', color: '#fff', border: 'none', borderRadius: 6, padding: '0.5em 1.2em', fontWeight: 600, cursor: 'pointer', boxShadow: '0 2px 8px #b91c1c22' }}>&larr; Back</button>
      <h2>Promotional Posts & Achievements</h2>
      {loading ? <div>Loading...</div> : (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2em' }}>
          {posts.length === 0 && <div>No posts yet.</div>}
          {posts.map(post => (
            <div key={post.id} className="card" style={{ minWidth: 260, maxWidth: 340, flex: '1 1 260px' }}>
              <h3>{post.title}</h3>
              <div>{post.content}</div>
              {post.image_url && <img src={post.image_url} alt="Post" style={{ width: '100%', marginTop: 12, borderRadius: 8 }} />}
              <div style={{ color: '#888', fontSize: 12, marginTop: 8 }}>Posted on {new Date(post.created_at).toLocaleDateString()}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
} 