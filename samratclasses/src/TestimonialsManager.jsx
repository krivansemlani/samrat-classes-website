import { useState, useEffect } from "react";
import axios from "axios";

export default function TestimonialsManager({ token }) {
  const [testimonials, setTestimonials] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", message: "", rating: 5 });

  const fetchTestimonials = async () => {
    const res = await axios.get("https://samratclasses.com/api/testimonials");
    setTestimonials(res.data);
  };

  useEffect(() => { fetchTestimonials(); }, []);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleEdit = t => {
    setEditing(t);
    setForm({ name: t.name, message: t.message, rating: t.rating });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!window.confirm("Are you sure you want to update this testimonial?")) return;
    await axios.put(`https://samratclasses.com/api/testimonials/${editing.id}`, form, {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert("Testimonial updated successfully.");
    setEditing(null);
    setForm({ name: "", message: "", rating: 5 });
    fetchTestimonials();
  };

  const handleDelete = async id => {
    if (!window.confirm("Are you sure you want to delete this testimonial? This cannot be retrieved.")) return;
    await axios.delete(`https://samratclasses.com/api/testimonials/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert("Testimonial deleted successfully.");
    fetchTestimonials();
  };

  return (
    <div>
      <h3>Testimonials</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 24 }}>
        <thead>
          <tr style={{ background: '#f8f8f8', borderBottom: '2px solid #eee' }}>
            <th style={{ textAlign: 'left', padding: '8px', fontWeight: 700 }}>Name</th>
            <th style={{ textAlign: 'left', padding: '8px', fontWeight: 700 }}>Rating</th>
            <th style={{ textAlign: 'left', padding: '8px', fontWeight: 700 }}>Message</th>
            <th style={{ textAlign: 'left', padding: '8px', fontWeight: 700 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {testimonials.map(t => (
            <tr key={t.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '8px' }}>{t.name}</td>
              <td style={{ padding: '8px' }}>{t.rating}★</td>
              <td style={{ padding: '8px' }}>{t.message}</td>
              <td style={{ padding: '8px' }}>
                <button onClick={() => handleEdit(t)} style={{ marginRight: 8 }}>Edit</button>
                <button onClick={() => handleDelete(t.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {editing && (
        <form onSubmit={handleSubmit} style={{ marginTop: 24 }}>
          <input name="name" value={form.name} onChange={handleChange} required />
          <textarea name="message" value={form.message} onChange={handleChange} required />
          <input name="rating" type="number" min="1" max="5" value={form.rating} onChange={handleChange} required />
          <button type="submit">Update</button>
          <button type="button" onClick={() => setEditing(null)}>Cancel</button>
        </form>
      )}
    </div>
  );
} 