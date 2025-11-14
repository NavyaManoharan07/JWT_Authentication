import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Listing() {
  const [listings, setListings] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();
  // 🧭 Prevent going back to login — instead exit the site
  useEffect(() => {
  const handleBackButton = (event) => {
    event.preventDefault();
    window.location.href = "about:blank"; // Exit to a blank page
  };

  window.addEventListener("popstate", handleBackButton);
  return () => {
    window.removeEventListener("popstate", handleBackButton);
  };
}, []);
  useEffect(() => {
  const handlePopState = (event) => {
    event.preventDefault();
    window.location.href = "about:blank"; // or "https://www.google.com"
  };

  window.addEventListener("popstate", handlePopState);

  return () => {
    window.removeEventListener("popstate", handlePopState);
  };
}, []);



  const token = localStorage.getItem("access_token");

  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }
    fetchListings();
  }, []);
  useEffect(() => {
  const handlePopState = (event) => {
    event.preventDefault();
    window.location.href = "about:blank"; // or "https://www.google.com"
  };

  window.addEventListener("popstate", handlePopState);

  return () => {
    window.removeEventListener("popstate", handlePopState);
  };
}, []);



  const fetchListings = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/listings/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Failed to fetch listings");
      const data = await res.json();
      setListings(data.listings);
      setMessage("✅ Listings loaded successfully!");
    } catch (error) {
      console.error(error);
      setMessage("⚠️ Failed to load listings");
    }
  };

  const handleAdd = async () => {
    if (!title || !description) {
      setMessage("⚠️ Please enter both fields!");
      return;
    }
    try {
      const res = await fetch("http://127.0.0.1:8000/api/listings/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, description }),
      });

      if (!res.ok) throw new Error("Add failed");
      setMessage("✅ Listing added!");
      setTitle("");
      setDescription("");
      fetchListings();
    } catch (error) {
      console.error(error);
      setMessage("⚠️ Could not add listing");
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/listings/${id}/`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Delete failed");
      setMessage("🗑️ Listing deleted!");
      fetchListings();
    } catch (error) {
      console.error(error);
      setMessage("⚠️ Failed to delete listing");
    }
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setTitle(item.title);
    setDescription(item.description);
  };

  const handleUpdate = async () => {
    if (!editId) return;
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/listings/${editId}/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, description }),
      });

      if (!res.ok) throw new Error("Update failed");
      setMessage("✏️ Listing updated successfully!");
      setEditId(null);
      setTitle("");
      setDescription("");
      fetchListings();
    } catch (error) {
      console.error(error);
      setMessage("⚠️ Failed to update listing");
    }
  };


  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    navigate("/");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>📦 Listings</h2>
      <p>{message}</p>

      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ margin: "5px", padding: "8px" }}
        />
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ margin: "5px", padding: "8px" }}
        />
        {editId ? (
          <button onClick={handleUpdate} style={{ padding: "8px 15px", background: "orange", color: "white" }}>
            💾 Update Listing
          </button>
        ) : (
        <button onClick={handleAdd} style={{ padding: "8px 15px" }}>
          ➕ Add Listing
        </button>
        )}
        <button onClick={handleLogout} style={{ padding: "8px 15px", marginLeft: "10px" }}>
          🚪 Logout
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {listings.map((item) => (
          <li key={item.id} style={{ marginBottom: "10px" }}>
            <strong>{item.title}</strong> - {item.description}
            <button
              onClick={() => handleEdit(item)}
              style={{
                marginLeft: "10px",
                color: "white",
                background: "orange",
                border: "none",
                borderRadius: "5px",
                padding: "4px 8px",
                cursor: "pointer",
              }}
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(item.id)}
              style={{
                marginLeft: "10px",
                color: "white",
                background: "red",
                border: "none",
                borderRadius: "5px",
                padding: "4px 8px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Listing;
