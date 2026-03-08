import Task from "../models/Task.js";
import User from "../models/User.js";

export const getSummaryReport = async (req, res) => {
  try {
    const totalTasks = await Task.countDocuments();
    const completedTasks = await Task.countDocuments({
      status: "Completed",
    });
    const inProgressTasks = await Task.countDocuments({
      status: "In Progress",
    });
    const notStartedTasks = await Task.countDocuments({
      status: "Not Started",
    });
    const totalUsers = await User.countDocuments();

    const performance = await Task.aggregate([
      {
        $group: {
          _id: "$assignedTo",
          totalAssigned: { $sum: 1 },
          completed: {
            $sum: {
              $cond: [{ $eq: ["$status", "Completed"] }, 1, 0],
            },
          },
        },
      },
    ]);

    res.json({
      totalTasks,
      completedTasks,
      inProgressTasks,
      notStartedTasks,
      totalUsers,
      performance,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};