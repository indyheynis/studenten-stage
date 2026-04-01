import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Building2, Users, GraduationCap } from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
    { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/leerbedrijven', label: 'Leerbedrijven', icon: Building2 },
    { href: '/studenten', label: 'Studenten', icon: Users },
];

export function Sidebar() {
    const pathname = useLocation();

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-gray-900 border-r border-gray-800 flex flex-col z-40">
            <div className="p-6 border-b border-gray-800">
                <Link to="/" className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center">
                        <GraduationCap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-white">StageTracker</h1>
                        <p className="text-xs text-gray-400">Stagebeheer</p>
                    </div>
                </Link>
            </div>

            <nav className="flex-1 p-4 space-y-1">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname.pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            to={item.href}
                            className={cn(
                                'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200',
                                isActive
                                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25'
                                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                            )}
                        >
                            <Icon className="w-5 h-5" />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-gray-800">
                <div className="px-4 py-3 rounded-lg bg-gray-800/50">
                    <p className="text-xs text-gray-400 mb-1">Schooljaar 2025-2026</p>
                    <p className="text-sm text-white font-medium">Hogeschool Utrecht</p>
                </div>
            </div>
        </aside>
    );
}
