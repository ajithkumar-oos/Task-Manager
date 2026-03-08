import { useContext, useEffect, useMemo, useState } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import TaskCard from "../components/TaskCard";

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const url = user.role === "user" ? "/tasks/my" : "/tasks";
        const { data } = await API.get(url);
        setTasks(data);
      } catch (error) {
        console.error("Error fetching tasks:", error);
      }
    };

    if (user) fetchTasks();
  }, [user]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "Completed").length;
    const inProgress = tasks.filter((t) => t.status === "In Progress").length;
    const notStarted = tasks.filter((t) => t.status === "Not Started").length;

    return { total, completed, inProgress, notStarted };
  }, [tasks]);

  return (
    <div className="container">
      <div className="pageHeader">
        <div>
          <h2>Welcome back, {user?.name}</h2>
          <p>
            Here’s a quick overview of your tasks and progress.
          </p>
        </div>
      </div>

      <div className="statsGrid">
        <div className="statCard">
          <h4>Total Tasks</h4>
          <h3>{stats.total}</h3>
        </div>

        <div className="statCard">
          <h4>Completed</h4>
          <h3>{stats.completed}</h3>
        </div>

        <div className="statCard">
          <h4>In Progress</h4>
          <h3>{stats.inProgress}</h3>
        </div>

        <div className="statCard">
          <h4>Not Started</h4>
          <h3>{stats.notStarted}</h3>
        </div>
      </div>

      <h3 className="sectionTitle">Your Tasks</h3>

      {tasks.length > 0 ? (
        <div className="grid">
          {tasks.map((task) => (
            <TaskCard key={task._id} task={task} />
          ))}
        </div>
      ) : (
        <div className="emptyState">
          No tasks available right now.
        </div>
      )}
    </div>
  );
}