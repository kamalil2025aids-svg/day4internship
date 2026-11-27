import React from "react";
import TaskCard from "./TaskCard";

function Tasklist() {
  // Only the 3 primary tasks (removed Design System Tokens, API Route Optimization, and Security Audit)
  const tasks = [
    {
      id: 1,
      name: "Title1",
      message: "Title1 is shown with active project status and timeline.",
      age: 19,
      status: "In Progress",
      color: "violet",
    },
    {
      id: 2,
      name: "Title2",
      message: "Title2 is shown with automated continuous integration checks.",
      age: 20,
      status: "Completed",
      color: "emerald",
    },
    {
      id: 3,
      name: "Title3",
      message: "Title3 is shown with customer feedback and analytics review.",
      age: 21,
      status: "Under Review",
      color: "amber",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header and Controls */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-foreground">Task List</h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            All active tasks aligned with custom background colors and status indicators.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
            {tasks.length} Tasks
          </span>
        </div>
      </div>

      {/* Aligned Grid of Task Cards with unique bg colors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            name={task.name}
            message={task.message}
            age={task.age}
            status={task.status}
            color={task.color}
          />
        ))}
      </div>
    </div>
  );
}

export default Tasklist;
