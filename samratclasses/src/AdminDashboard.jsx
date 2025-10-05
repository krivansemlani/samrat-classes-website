import PostsManager from "./PostsManager";
import TestimonialsManager from "./TestimonialsManager";

export default function AdminDashboard({ token, setToken }) {
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    setToken("");
  };

  return (
    <section className="container" style={{ marginTop: 32 }}>
      <h2>Admin Dashboard</h2>
      <button onClick={handleLogout} style={{ float: 'right', marginBottom: 16 }}>Logout</button>
      <div style={{ marginBottom: 48 }}>
        <h3>Manage Posts</h3>
        <PostsManager token={token} />
      </div>
      <hr style={{ margin: '2em 0', border: 'none', borderTop: '2px solid #eee' }} />
      <div>
        <h3>Manage Testimonials</h3>
        <TestimonialsManager token={token} />
      </div>
    </section>
  );
} 