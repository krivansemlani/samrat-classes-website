import { useState, useEffect } from "react";
import axios from "axios";

export default function PostsManager({ token }) {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({ title: "", content: "", image_url: "" });
  const [editing, setEditing] = useState(null);

  const fetchPosts = async () => {
    const res = await axios.get("https://samratclasses.com/api/posts");
    setPosts(res.data);
  };

  useEffect(() => { fetchPosts(); }, []);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleImageChange = async e => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    try {
      const res = await axios.post('https://samratclasses.com/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setForm(f => ({ ...f, image_url: res.data.url }));
    } catch (err) {
      alert('Image upload failed.');
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (editing) {
      if (!window.confirm("Are you sure you want to update this post?")) return;
      await axios.put(`https://samratclasses.com/api/posts/${editing.id}`, form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Post updated successfully.");
    } else {
      await axios.post("https://samratclasses.com/api/posts", form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Post created successfully.");
    }
    setForm({ title: "", content: "", image_url: "" });
    setEditing(null);
    fetchPosts();
  };

  const handleEdit = post => {
    setEditing(post);
    setForm({ title: post.title, content: post.content, image_url: post.image_url || "" });
  };

  const handleDelete = async id => {
    if (!window.confirm("Are you sure you want to delete this post? This cannot be retrieved.")) return;
    await axios.delete(`https://samratclasses.com/api/posts/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert("Post deleted successfully.");
    fetchPosts();
  };

  return (
    <section className="container" style={{ marginTop: 32 }}>
      <h2>Latest News & Updates</h2>
      {token && (
        <div>
          <h3>{editing ? "Edit Post" : "Add Post"}</h3>
          <form onSubmit={handleSubmit} style={{ marginBottom: 24 }}>
            <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
            <textarea name="content" placeholder="Content" value={form.content} onChange={handleChange} required />
            <input type="file" accept="image/*" onChange={handleImageChange} />
            {form.image_url && <img src={form.image_url} alt="Preview" style={{ maxWidth: 200, display: 'block', marginTop: 8 }} />}
            <button type="submit">{editing ? "Update" : "Add"}</button>
            {editing && <button type="button" onClick={() => { setEditing(null); setForm({ title: "", content: "", image_url: "" }); }}>Cancel</button>}
          </form>
        </div>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2em' }}>
        {posts.map(post => (
          <div key={post.id} className="card" style={{ minWidth: 260, maxWidth: 340, flex: '1 1 260px' }}>
            <h3>{post.title}</h3>
            <div>{post.content}</div>
            {post.image_url && <img src={post.image_url} alt="Post" style={{ width: '100%', marginTop: 12, borderRadius: 8 }} />}
            <div style={{ color: '#888', fontSize: 12, marginTop: 8 }}>Posted on {new Date(post.created_at).toLocaleDateString()}</div>
            {token && (
              <div style={{ marginTop: 8 }}>
                <button onClick={() => handleEdit(post)}>Edit</button>
                <button onClick={() => handleDelete(post.id)} style={{ marginLeft: 8 }}>Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
} 