import { useEffect, useState } from "react";
import API from "../api/axios";

export default function AdminTasks() {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    deadline: "",
    assignedTo: "",
    project: "",
  });

  const fetchAll = async () => {
  try {
    const tasksRes = await API.get("/tasks");
    const usersRes = await API.get("/users");
    const projectsRes = await API.get("/projects");

    setTasks(tasksRes.data);
    setUsers(usersRes.data.filter((u) => u.role !== "admin"));
    setProjects(projectsRes.data);
  } catch (error) {
    console.error("Exact fetch error:", error.response?.config?.url);
    console.error("Error fetching data:", error);
  }
};

  useEffect(() => {
    fetchAll();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();

    try {
      await API.post("/tasks", form);
      setForm({
        title: "",
        description: "",
        deadline: "",
        assignedTo: "",
        project: "",
      });
      fetchAll();
    } catch (error) {
      console.error("Error creating task:", error);
      alert(error.response?.data?.message || "Failed to create task");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    try {
      await API.delete(`/tasks/${id}`);
      fetchAll();
    } catch (error) {
      console.error("Error deleting task:", error);
      alert(error.response?.data?.message || "Failed to delete task");
    }
  };

  return (
    <div className="container">
      <h2>Manage Tasks</h2>

      <form className="form" onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />

        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />

        <input
          type="date"
          value={form.deadline}
          onChange={(e) => setForm({ ...form, deadline: e.target.value })}
          required
        />

        <select
          value={form.assignedTo}
          onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
          required
        >
          <option value="">Select User</option>
          {users.map((u) => (
            <option key={u._id} value={u._id}>
              {u.name} ({u.role})
            </option>
          ))}
        </select>

        <select
          value={form.project}
          onChange={(e) => setForm({ ...form, project: e.target.value })}
          required
        >
          <option value="">Select Project</option>
          {projects.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name}
            </option>
          ))}
        </select>

        <button type="submit">Create Task</button>
      </form>

      <div className="tableWrap">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>User</th>
              <th>Project</th>
              <th>Status</th>
              <th>Deadline</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {tasks.length > 0 ? (
              tasks.map((task) => (
                <tr key={task._id}>
                  <td>{task.title}</td>
                  <td>{task.assignedTo?.name}</td>
                  <td>{task.project?.name}</td>
                  <td>{task.status}</td>
                  <td>{new Date(task.deadline).toLocaleDateString()}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => handleDelete(task._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>
                  No tasks found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}