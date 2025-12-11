import React, { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([
    { id: 1, title: 'Grocery Run', amount: 120.50, category: 'Food', date: '2024-05-10', paidBy: 'Mom' },
    { id: 2, title: 'Electricity Bill', amount: 95.00, category: 'Utilities', date: '2024-05-12', paidBy: 'Dad' },
    { id: 3, title: 'Movie Night', amount: 45.00, category: 'Entertainment', date: '2024-05-14', paidBy: 'Mom' },
  ]);

  const [tasks, setTasks] = useState([
    { id: 1, title: 'Clean the kitchen', assignedTo: 'Kid 1', completed: false, dueDate: '2024-05-15' },
    { id: 2, title: 'Walk the dog', assignedTo: 'Kid 2', completed: true, dueDate: '2024-05-14' },
    { id: 3, title: 'Pay bills', assignedTo: 'Dad', completed: false, dueDate: '2024-05-20' },
  ]);

  const [users] = useState(['Mom', 'Dad', 'Kid 1', 'Kid 2']);

  const addExpense = (expense) => {
    setExpenses([...expenses, { ...expense, id: uuidv4(), date: new Date().toISOString().split('T')[0] }]);
  };

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: uuidv4(), completed: false }]);
  };

  const toggleTaskDocs = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(e => e.id !== id));
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  }

  return (
    <AppContext.Provider value={{
      expenses,
      tasks,
      users,
      addExpense,
      addTask,
      toggleTaskDocs,
      deleteExpense,
      deleteTask
    }}>
      {children}
    </AppContext.Provider>
  );
};
