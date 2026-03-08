import Task from "../models/Task.js";

// CREATE TASK
export const createTask = async (req, res) => {
  try {
    const { title, description, deadline, project, assignedTo } = req.body;

    const task = await Task.create({
      title,
      description,
      deadline,
      project,
      assignedTo,
      createdBy: req.user._id,
    });

    const populated = await Task.findById(task._id)
      .populate("assignedTo", "name email role")
      .populate("project", "name")
      .populate("createdBy", "name email role");

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL TASKS (ADMIN / MANAGER)
export const getTasks = async (req, res) => {
  try {
    const { user, project, status } = req.query;

    const query = {};
    if (user) query.assignedTo = user;
    if (project) query.project = project;
    if (status) query.status = status;

    const tasks = await Task.find(query)
      .populate("assignedTo", "name email role")
      .populate("project", "name")
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET MY TASKS
export const getMyTasks = async (req, res) => {
  try {
    const { status } = req.query;

    const query = { assignedTo: req.user._id };
    if (status) query.status = status;

    const tasks = await Task.find(query)
      .populate("project", "name")
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET TASK BY ID
export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate("assignedTo", "name email role")
      .populate("project", "name description")
      .populate("createdBy", "name email")
      .populate("comments.user", "name email role");

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (
      req.user.role === "user" &&
      task.assignedTo._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE TASK
export const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    const { title, description, deadline, project, assignedTo, status } =
      req.body;

    task.title = title ?? task.title;
    task.description = description ?? task.description;
    task.deadline = deadline ?? task.deadline;
    task.project = project ?? task.project;
    task.assignedTo = assignedTo ?? task.assignedTo;
    task.status = status ?? task.status;

    const updated = await task.save();

    const populated = await Task.findById(updated._id)
      .populate("assignedTo", "name email role")
      .populate("project", "name")
      .populate("createdBy", "name email");

    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE TASK
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    await task.deleteOne();

    res.json({ message: "Task deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE TASK STATUS
export const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (task.assignedTo.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "You can only update your assigned task" });
    }

    task.status = status;
    await task.save();

    res.json({ message: "Task status updated", task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ADD COMMENT
export const addComment = async (req, res) => {
  try {
    const { text } = req.body;

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (
      req.user.role === "user" &&
      task.assignedTo.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    task.comments.push({
      user: req.user._id,
      text,
    });

    await task.save();

    const updatedTask = await Task.findById(task._id)
      .populate("assignedTo", "name email role")
      .populate("project", "name")
      .populate("createdBy", "name email")
      .populate("comments.user", "name email role");

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET MY COMPLETED TASK HISTORY
export const getMyTaskHistory = async (req, res) => {
  try {
    const { search } = req.query;

    const query = {
      assignedTo: req.user._id,
      status: "Completed",
    };

    let tasks = await Task.find(query)
      .populate("project", "name")
      .populate("createdBy", "name email")
      .sort({ updatedAt: -1 });

    if (search) {
      const term = search.toLowerCase();

      tasks = tasks.filter(
        (task) =>
          task.title.toLowerCase().includes(term) ||
          task.description.toLowerCase().includes(term) ||
          task.project?.name?.toLowerCase().includes(term)
      );
    }

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};