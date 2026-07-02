import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [users, setUsers] = useState([]); //  Data list ke liye

  //  Backend se data fetch karne ka function
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users");
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  //  Page load hone par data fetch kare
  useEffect(() => {
    fetchUsers();
  }, []);

  //  Form submit function
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/users", {
        name,
        email,
      });
      setMessage(res.data.message);
      setName("");
      setEmail("");
      fetchUsers(); //  Submit ke baad list refresh
    } catch (error) {
      setMessage("Error saving data");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2> Enquiry Form </h2>

      {/*  Enquiry Form */}
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#95cde4ff",
          padding: "20px",
          borderRadius: "10px",
          width: "350px",
          margin: "auto",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ width: "90%", padding: "8px", marginBottom: "10px" }}
        />
        <br />
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ width: "90%", padding: "8px", marginBottom: "10px" }}
        />
        <br />
        <button
          type="submit"
          style={{
            background: "#007bff",
            color: "#fff",
            border: "none",
            padding: "8px 20px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Submit Enquiry
        </button>
      </form>

      {/*  Message */}
      <p style={{ color: "green", marginTop: "15px" }}>{message}</p>

      {/*  Data List Display */}
      <h3 style={{ marginTop: "30px" }}>📄 Enquiry Data List</h3>
      <table
        border="1"
        cellPadding="8"
        style={{
          margin: "auto",
          borderCollapse: "collapse",
          width: "80%",
          textAlign: "center",
        }}
      >
        <thead style={{ backgroundColor: "#007bff", color: "#fff" }}>
          <tr>
            <th>Sr No.</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="3">No enquiries yet</td>
            </tr>
          ) : (
            users.map((user, index) => (
              <tr key={user._id}>
                <td>{index + 1}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
