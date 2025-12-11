import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, DollarSign, CheckSquare } from 'lucide-react';

const Sidebar = () => {
    return (
        <div className="sidebar">
            <div className="brand">HomeHub</div>
            <nav>
                <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    <Home size={20} />
                    <span>Dashboard</span>
                </NavLink>
                <NavLink to="/expenses" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    <DollarSign size={20} />
                    <span>Expenses</span>
                </NavLink>
                <NavLink to="/tasks" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    <CheckSquare size={20} />
                    <span>Tasks</span>
                </NavLink>
            </nav>
        </div>
    );
};

export default Sidebar;
