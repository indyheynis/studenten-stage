import React from 'react';
import { Bell, Search, User } from 'lucide-react';
import { Input } from './ui/input';

export function Navbar() {
    return (
        <header className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-6">
            <div className="flex items-center gap-4 flex-1">
                <div className="relative max-w-md flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                        placeholder="Zoeken..."
                        className="pl-10 bg-gray-100 border-0"
                    />
                </div>
            </div>

            <div className="flex items-center gap-3">
                <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <Bell className="w-5 h-5 text-gray-600" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                <button className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                    </div>
                    <div className="text-left hidden sm:block">
                        <p className="text-sm font-medium text-gray-900">Jan de Vries</p>
                        <p className="text-xs text-gray-500">Docent</p>
                    </div>
                </button>
            </div>
        </header>
    );
}
