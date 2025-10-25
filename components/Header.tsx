
import React from 'react';
import type { User } from '../types';
import { UserCircleIcon, HomeIcon, DocumentTextIcon } from './icons';

interface HeaderProps {
  user: User;
  users: User[];
  onUserChange: (userId: string) => void;
  onNavigate: (view: 'DASHBOARD' | 'HISTORY') => void;
  currentView: string;
}

const Header: React.FC<HeaderProps> = ({ user, users, onUserChange, onNavigate, currentView }) => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <h1 className="text-xl md:text-2xl font-bold text-slate-800">
              Supervisión Escolar Formativa
            </h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <nav className="hidden md:flex items-center space-x-2">
              <button 
                onClick={() => onNavigate('DASHBOARD')}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium ${currentView === 'DASHBOARD' ? 'bg-sky-100 text-sky-700' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                <HomeIcon className="h-5 w-5 mr-2" />
                <span>Tablero</span>
              </button>
              <button 
                onClick={() => onNavigate('HISTORY')}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium ${currentView === 'HISTORY' ? 'bg-sky-100 text-sky-700' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                <DocumentTextIcon className="h-5 w-5 mr-2" />
                <span>Historial</span>
              </button>
            </nav>

            <div className="relative">
              <div className="flex items-center space-x-2">
                <UserCircleIcon className="h-8 w-8 text-slate-500" />
                <select
                  value={user.id}
                  onChange={(e) => onUserChange(e.target.value)}
                  className="bg-transparent font-semibold text-slate-700 rounded-md focus:ring-2 focus:ring-sky-500 border-none"
                >
                  {users.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
       <div className="md:hidden bg-white border-t border-slate-200">
          <nav className="flex justify-around p-2">
              <button 
                onClick={() => onNavigate('DASHBOARD')}
                className={`flex flex-col items-center px-3 py-2 rounded-md text-sm font-medium w-full ${currentView === 'DASHBOARD' ? 'bg-sky-100 text-sky-700' : 'text-slate-600'}`}
              >
                <HomeIcon className="h-5 w-5 mb-1" />
                <span>Tablero</span>
              </button>
              <button 
                onClick={() => onNavigate('HISTORY')}
                className={`flex flex-col items-center px-3 py-2 rounded-md text-sm font-medium w-full ${currentView === 'HISTORY' ? 'bg-sky-100 text-sky-700' : 'text-slate-600'}`}
              >
                <DocumentTextIcon className="h-5 w-5 mb-1" />
                <span>Historial</span>
              </button>
          </nav>
        </div>
    </header>
  );
};

export default Header;
