import { Link } from "react-router-dom";

const getBadgeClass = (status) => {
  if (status === "Completed") return "badge completed";
  if (status === "In Progress") return "badge in-progress";
  return "badge not-started";
};

export default function TaskCard({ task }) {
  return (
    <div className="card">
      <h3>{task.title}</h3>
      <p>{task.description || "No description added."}</p>
      <p>
        <strong>Project:</strong> {task.project?.name || "N/A"}
      </p>
      <p>
        <strong>Deadline:</strong>{" "}
        {task.deadline ? new Date(task.deadline).toLocaleDateString() : "N/A"}
      </p>

      <div style={{ marginTop: "10px" }}>
        <span className={getBadgeClass(task.status)}>{task.status}</span>
      </div>

      <div className="cardActions">
        <Link to={`/tasks/${task._id}`}>
          <button type="button">View Details</button>
        </Link>
      </div>
    </div>
  );
}