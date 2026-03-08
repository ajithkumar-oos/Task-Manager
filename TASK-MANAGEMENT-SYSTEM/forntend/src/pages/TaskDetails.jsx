import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

export default function TaskDetails() {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState("");

  const fetchTask = async () => {
    const { data } = await API.get(`/tasks/${id}`);
    setTask(data);
    setStatus(data.status);
  };

  useEffect(() => {
    fetchTask();
  }, [id]);

  const handleStatus = async () => {
    await API.patch(`/tasks/${id}/status`, { status });
    fetchTask();
  };

  const handleComment = async (e) => {
    e.preventDefault();
    await API.post(`/tasks/${id}/comments`, { text: comment });
    setComment("");
    fetchTask();
  };

  if (!task) return <p className="container">Loading...</p>;

  return (
    <div className="container">
      <h2>{task.title}</h2>
      <p>{task.description}</p>
      <p><strong>Project:</strong> {task.project?.name}</p>
      <p><strong>Assigned To:</strong> {task.assignedTo?.name}</p>
      <p><strong>Deadline:</strong> {new Date(task.deadline).toLocaleDateString()}</p>

      <div className="card">
        <h3>Update Status</h3>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Not Started</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
        <button onClick={handleStatus}>Save Status</button>
      </div>

      <div className="card">
        <h3>Comments</h3>
        <form onSubmit={handleComment} className="form">
          <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Write update/comment" />
          <button type="submit">Add Comment</button>
        </form>

        {task.comments?.map((c, index) => (
          <div key={index} className="comment">
            <strong>{c.user?.name}</strong>
            <p>{c.text}</p>
            <small>{new Date(c.createdAt).toLocaleString()}</small>
          </div>
        ))}
      </div>
    </div>
  );
}