import React, { useState, useEffect } from "react";
import { getUsers, createUser, updateUser, deleteUser } from "../../api";
import Loader from "../common/Loader";

const initialForm = { name: "", email: "", password: "" };

const UserCRUD = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  // Listar usuarios
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch (err) {
      setError("Error al cargar usuarios");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Crear o actualizar usuario
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (editingId) {
        await updateUser(editingId, form);
        setEditingId(null);
      } else {
        await createUser(form);
      }
      setForm(initialForm);
      fetchUsers();
    } catch (err) {
      setError("Error al guardar usuario");
    }
  };

  // Editar usuario
  const handleEdit = (user) => {
    setForm({ name: user.name, email: user.email, password: "" });
    setEditingId(user.id);
  };

  // Eliminar usuario
  const handleDelete = async (id) => {
    if (!window.confirm("¿Deseas eliminar este usuario?")) return;
    try {
      await deleteUser(id);
      fetchUsers();
    } catch (err) {
      setError("Error al eliminar usuario");
    }
  };

  if (loading) return <Loader />;

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>CRUD Usuarios</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Formulario Crear / Editar */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Nombre"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required={!editingId} // requerido solo al crear
        />
        <button type="submit">{editingId ? "Actualizar" : "Crear"}</button>
      </form>

      {/* Tabla de usuarios */}
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Creado</th>
            <th>Actualizado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 && (
            <tr>
              <td colSpan="5">No hay usuarios</td>
            </tr>
          )}
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{new Date(user.created_at).toLocaleString()}</td>
              <td>{new Date(user.updated_at).toLocaleString()}</td>
              <td>
                <button onClick={() => handleEdit(user)}>Editar</button>
                <button onClick={() => handleDelete(user.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserCRUD;