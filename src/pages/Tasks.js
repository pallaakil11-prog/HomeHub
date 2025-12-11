import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { CheckCircle, Circle, Plus, Trash2 } from 'lucide-react';

const Tasks = () => {
    const { tasks, addTask, toggleTaskDocs, deleteTask, users } = useContext(AppContext);
    const [newTask, setNewTask] = useState({
        title: '',
        assignedTo: users[0] || 'Mom',
        dueDate: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newTask.title) return;
        addTask({ ...newTask, dueDate: newTask.dueDate || 'No Date' });
        setNewTask({ ...newTask, title: '', dueDate: '' });
    };

    return (
        <div className="animate-fade-in">
            <h1 className="text-2xl font-bold mb-6">Task Organizer</h1>

            <div className="grid grid-cols-3 gap-4">
                {/* Task List */}
                <div className="card" style={{ gridColumn: 'span 2' }}>
                    <h2 className="text-xl font-bold mb-4">To-Do List</h2>
                    <div className="flex flex-col gap-3">
                        {tasks.map(task => (
                            <div
                                key={task.id}
                                className="flex items-center justify-between p-3"
                                style={{
                                    backgroundColor: 'var(--background)',
                                    borderRadius: 'var(--radius)',
                                    border: '1px solid var(--surface-lighter)',
                                    opacity: task.completed ? 0.6 : 1
                                }}
                            >
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => toggleTaskDocs(task.id)}
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: task.completed ? 'var(--success)' : 'var(--text-muted)' }}
                                    >
                                        {task.completed ? <CheckCircle size={24} /> : <Circle size={24} />}
                                    </button>
                                    <div>
                                        <p className={`font-bold ${task.completed ? 'line-through' : ''}`} style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
                                            {task.title}
                                        </p>
                                        <p className="input-label">Assigned to: {task.assignedTo}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="input-label">{task.dueDate}</span>
                                    <button
                                        onClick={() => deleteTask(task.id)}
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger)' }}
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                        {tasks.length === 0 && <p className="text-muted text-center py-4">No tasks yet!</p>}
                    </div>
                </div>

                {/* Add Task Form */}
                <div className="card">
                    <h2 className="text-xl font-bold mb-4">Add New Task</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label className="input-label">Task Title</label>
                            <input
                                type="text"
                                className="input"
                                placeholder="What needs doing?"
                                value={newTask.title}
                                onChange={e => setNewTask({ ...newTask, title: e.target.value })}
                            />
                        </div>
                        <div className="input-group">
                            <label className="input-label">Assign To</label>
                            <select
                                className="input"
                                value={newTask.assignedTo}
                                onChange={e => setNewTask({ ...newTask, assignedTo: e.target.value })}
                            >
                                {users.map(u => <option key={u} value={u}>{u}</option>)}
                            </select>
                        </div>
                        <div className="input-group">
                            <label className="input-label">Due Date</label>
                            <input
                                type="date"
                                className="input"
                                value={newTask.dueDate}
                                onChange={e => setNewTask({ ...newTask, dueDate: e.target.value })}
                            />
                        </div>
                        <button type="submit" className="btn w-full" style={{ width: '100%' }}>
                            <Plus size={20} style={{ marginRight: '8px' }} /> Create Task
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Tasks;
