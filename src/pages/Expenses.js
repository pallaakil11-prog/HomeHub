import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Trash2, Plus } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6'];

const Expenses = () => {
    const { expenses, addExpense, deleteExpense, users } = useContext(AppContext);
    const [newExpense, setNewExpense] = useState({
        title: '',
        amount: '',
        category: 'Food',
        paidBy: users[0] || 'Mom'
    });

    const categories = ['Food', 'Utilities', 'Entertainment', 'Housing', 'Healthcare', 'Other'];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newExpense.title || !newExpense.amount) return;
        addExpense({
            ...newExpense,
            amount: parseFloat(newExpense.amount)
        });
        setNewExpense({ ...newExpense, title: '', amount: '' });
    };

    const dataByCategory = categories.map(cat => ({
        name: cat,
        value: expenses.filter(e => e.category === cat).reduce((acc, curr) => acc + curr.amount, 0)
    })).filter(d => d.value > 0);

    return (
        <div className="animate-fade-in">
            <h1 className="text-2xl font-bold mb-6">Expense Tracker</h1>

            <div className="grid grid-cols-2 gap-4">
                {/* Form */}
                <div className="card">
                    <h2 className="text-xl font-bold mb-4">Add New Expense</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label className="input-label">Description</label>
                            <input
                                type="text"
                                className="input"
                                placeholder="What did you buy?"
                                value={newExpense.title}
                                onChange={e => setNewExpense({ ...newExpense, title: e.target.value })}
                            />
                        </div>
                        <div className="input-group">
                            <label className="input-label">Amount ($)</label>
                            <input
                                type="number"
                                className="input"
                                placeholder="0.00"
                                value={newExpense.amount}
                                onChange={e => setNewExpense({ ...newExpense, amount: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="input-group">
                                <label className="input-label">Category</label>
                                <select
                                    className="input"
                                    value={newExpense.category}
                                    onChange={e => setNewExpense({ ...newExpense, category: e.target.value })}
                                >
                                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div className="input-group">
                                <label className="input-label">Paid By</label>
                                <select
                                    className="input"
                                    value={newExpense.paidBy}
                                    onChange={e => setNewExpense({ ...newExpense, paidBy: e.target.value })}
                                >
                                    {users.map(u => <option key={u} value={u}>{u}</option>)}
                                </select>
                            </div>
                        </div>
                        <button type="submit" className="btn w-full" style={{ width: '100%' }}>
                            <Plus size={20} style={{ marginRight: '8px' }} /> Add Expense
                        </button>
                    </form>
                </div>

                {/* Chart */}
                <div className="card flex flex-col items-center justify-center">
                    <h3 className="text-xl font-bold mb-4">Spending by Category</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={dataByCategory}
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {dataByCategory.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                                itemStyle={{ color: '#f8fafc' }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* List */}
            <div className="card mt-4">
                <h3 className="text-xl font-bold mb-4">Recent Transactions</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', color: 'var(--text-muted)' }}>
                            <th style={{ padding: '1rem 0' }}>Description</th>
                            <th>Category</th>
                            <th>Paid Be</th>
                            <th>Date</th>
                            <th>Amount</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {expenses.map(expense => (
                            <tr key={expense.id} style={{ borderTop: '1px solid var(--surface-lighter)' }}>
                                <td style={{ padding: '1rem 0' }}>{expense.title}</td>
                                <td>
                                    <span style={{
                                        backgroundColor: 'rgba(99, 102, 241, 0.1)',
                                        color: '#818cf8',
                                        padding: '4px 8px',
                                        borderRadius: '4px',
                                        fontSize: '0.8rem'
                                    }}>
                                        {expense.category}
                                    </span>
                                </td>
                                <td>{expense.paidBy}</td>
                                <td>{expense.date}</td>
                                <td className="font-bold">${expense.amount.toFixed(2)}</td>
                                <td>
                                    <button
                                        onClick={() => deleteExpense(expense.id)}
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Expenses;
