import React, { createContext, useState } from 'react';

export const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    setTasks(prev => [...prev, task]);
  };

  const updateTaskStatus = (id) => {
    setTasks(prev =>
      prev.map(task => {
        if (task.id !== id) return task;

        const nextStatus =
          task.status === 'Pending'
            ? 'In Progress'
            : task.status === 'In Progress'
            ? 'Completed'
            : 'Pending';

        return { ...task, status: nextStatus };
      })
    );
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTaskStatus }}>
      {children}
    </TaskContext.Provider>
  );
}
