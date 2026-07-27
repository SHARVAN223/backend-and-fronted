import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000/student/";

const Todo = () => {
  const [todos, setTodos] = useState([]);

  const [form, setForm] = useState({
    name: "",
    age: "",
    city: "",
    contact: ""
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await axios.get(API);
    setTodos(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const { name, age, city, contact } = form;

    if (!name || !age || !city || !contact) {
      alert("All fields required");
      return;
    }

    if (editId) {
      const res = await axios.patch(`${API}${editId}/`, form);
      setTodos(todos.map(t => (t.id === editId ? res.data : t)));
      setEditId(null);
    } else {
      const res = await axios.post(API, {
        ...form,
        complete: false
      });
      setTodos([...todos, res.data]);
    }

    setForm({ name: "", age: "", city: "", contact: "" });
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API}${id}/`);
    setTodos(todos.filter(t => t.id !== id));
  };

  const editTodo = (todo) => {
    setForm(todo);
    setEditId(todo.id);
  };

  return (
    <div style={{ width: "80%", margin: "auto" }}>
      
      {/* 🔹 FORM CARD */}
      <div style={{
        background: "#f9f9f9",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        marginBottom: "20px"
      }}>
        <h2>User Form</h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
          <br/ >
          <input name="age" placeholder="Age" value={form.age} onChange={handleChange} />
          <br/ >
          <input name="city" placeholder="City" value={form.city} onChange={handleChange} />
          <br/ >
          <input name="contact" placeholder="Contact" value={form.contact} onChange={handleChange} />
        </div>

        <button 
          onClick={handleSubmit}
          style={{
            marginTop: "10px",
            padding: "8px 15px",
            background: "blue",
            color: "white",
            border: "none",
            borderRadius: "5px"
          }}
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {/* 🔹 TABLE */}
      <table border="1" width="100%" cellPadding="10" style={{ textAlign: "center" }}>
        <thead style={{ background: "#ddd" }}>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>City</th>
            <th>Contact</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {todos.map((t) => (
            <tr key={t.id}>
              <td>{t.name}</td>
              <td>{t.age}</td>
              <td>{t.city}</td>
              <td>{t.contact}</td>
              <td>
                <button onClick={() => editTodo(t)}>Edit</button>
                <button onClick={() => deleteTodo(t.id)} style={{ marginLeft: "5px" }}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};

export default Todo;