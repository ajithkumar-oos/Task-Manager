import { useEffect, useState } from "react";
import API from "../api/axios";

export default function History() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");

  const fetchHistory = async (term = "") => {
    const { data } = await API.get(`/tasks/history/my?search=${term}`);
    setTasks(data);
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="container">
      <h2>Completed Task History</h2>
      <input
        placeholder="Search history"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          fetchHistory(e.target.value);
        }}
      />

      <div className="grid">
        {tasks.map((task) => (
          <div className="card" key={task._id}>
            <h3>{task.title}</h3>
            <p><strong>Project:</strong> {task.project?.name}</p>
            <p><strong>Status:</strong> {task.status}</p>
            <p><strong>Completed On:</strong> {new Date(task.updatedAt).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}