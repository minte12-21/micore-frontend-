import React, { useState } from 'react';

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/messages`, {
        headers: { 'x-admin-key': password }
      });

      if (response.status === 403) {
        setError('Wrong password.');
        return;
      }

      const data = await response.json();
      setMessages(data);
      setLoggedIn(true);
    } catch (err) {
      setError('Could not reach the server.');
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/messages/${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-key': password }
      });

      if (response.ok) {
        setMessages(messages.filter((msg) => msg.id !== id));
      } else {
        alert('Failed to delete message.');
      }
    } catch (err) {
      alert('Could not reach the server.');
    }
  };

  const handleDeleteAll = async () => {
    const confirmed = window.confirm('Delete ALL messages? This cannot be undone.');
    if (!confirmed) return;

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/messages`, {
        method: 'DELETE',
        headers: { 'x-admin-key': password }
      });

      if (response.ok) {
        setMessages([]);
      } else {
        alert('Failed to delete messages.');
      }
    } catch (err) {
      alert('Could not reach the server.');
    }
  };

  if (!loggedIn) {
    return (
      <div style={{ maxWidth: '400px', margin: '80px auto' }}>
        <h2>Admin Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="password"
            placeholder="Admin key"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
          />
          <button type="submit" style={{ width: '100%', padding: '10px' }}>
            Login
          </button>
          {error && <p style={{ color: 'red' }}>{error}</p>}
        </form>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Messages ({messages.length})</h2>
        {messages.length > 0 && (
          <button
            onClick={handleDeleteAll}
            style={{ color: 'red', cursor: 'pointer', padding: '8px 12px' }}
          >
            Delete All
          </button>
        )}
      </div>

      {messages.map((msg) => (
        <div key={msg.id} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '10px' }}>
          <p><strong>{msg.name}</strong> — {msg.email}</p>
          <p>Phone: {msg.phone}</p>
          <p>{msg.message}</p>
          <small>{msg.timestamp}</small>
          <br />
          <button
            onClick={() => handleDelete(msg.id)}
            style={{ marginTop: '10px', color: 'red', cursor: 'pointer' }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}