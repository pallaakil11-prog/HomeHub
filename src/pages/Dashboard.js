import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { DollarSign, CheckSquare, Users } from 'lucide-react';

const Dashboard = () => {
    const { expenses, tasks } = useContext(AppContext);

    const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);
    const pendingTasks = tasks.filter(t => !t.completed).length;
    const completedTasks = tasks.filter(t => t.completed).length;

    return (
        <div className="dashboard animate-fade-in">
            <h1 className="text-2xl font-bold mb-6">Family Overview</h1>

            <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="card">
                    <div className="flex items-center gap-4 mb-2">
                        <div style={{ background: 'rgba(99, 102, 241, 0.2)', padding: '0.5rem', borderRadius: '8px' }}>
                            <DollarSign color="#6366f1" size={24} />
                        </div>
                        <h3 className="text-xl">Total Spent</h3>
                    </div>
                    <p className="text-2xl font-bold">${totalExpenses.toFixed(2)}</p>
                    <p className="input-label">This Month</p>
                </div>

                <div className="card">
                    <div className="flex items-center gap-4 mb-2">
                        <div style={{ background: 'rgba(236, 72, 153, 0.2)', padding: '0.5rem', borderRadius: '8px' }}>
                            <CheckSquare color="#ec4899" size={24} />
                        </div>
                        <h3 className="text-xl">Pending Tasks</h3>
                    </div>
                    <p className="text-2xl font-bold">{pendingTasks}</p>
                    <p className="input-label">Needs Attention</p>
                </div>

                <div className="card">
                    <div className="flex items-center gap-4 mb-2">
                        <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '0.5rem', borderRadius: '8px' }}>
                            <Users color="#10b981" size={24} />
                        </div>
                        <h3 className="text-xl">Tasks Done</h3>
                    </div>
                    <p className="text-2xl font-bold">{completedTasks}</p>
                    <p className="input-label">Good Job!</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="card">
                    <h3 className="text-xl font-bold mb-4">Recent Expenses</h3>
                    {expenses.slice(-3).map(expense => (
                        <div key={expense.id} className="flex justify-between items-center mb-4" style={{ borderBottom: '1px solid var(--surface-lighter)', paddingBottom: '0.5rem' }}>
                            <div>
                                <p className="font-bold">{expense.title}</p>
                                <p className="input-label">{expense.paidBy} • {expense.date}</p>
                            </div>
                            <p className="font-bold" style={{ color: 'var(--danger)' }}>-${expense.amount}</p>
                        </div>
                    ))}
                </div>

                <div className="card">
                    <h3 className="text-xl font-bold mb-4">Top Tasks</h3>
                    {tasks.filter(t => !t.completed).slice(0, 3).map(task => (
                        <div key={task.id} className="flex justify-between items-center mb-4" style={{ borderBottom: '1px solid var(--surface-lighter)', paddingBottom: '0.5rem' }}>
                            <div>
                                <p className="font-bold">{task.title}</p>
                                <p className="input-label">Assigned to: {task.assignedTo}</p>
                            </div>
                            <div className="input-label">{task.dueDate}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
