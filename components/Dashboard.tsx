
import React from 'react';
import type { User, Visit } from '../types';
import { PlusIcon } from './icons';

interface DashboardProps {
  user: User;
  visits: Visit[];
  navigateTo: (view: 'NEW_VISIT' | 'VIEW_VISIT', visitId?: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, visits, navigateTo }) => {
  const upcomingVisits = visits
    .filter(v => new Date(v.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Bienvenido, {user.name}</h2>
        <p className="text-slate-600 mt-1">Aquí puedes gestionar tus visitas formativas.</p>
      </div>
      
      <div className="flex justify-end">
        <button
          onClick={() => navigateTo('NEW_VISIT')}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          Nueva Visita Formativa
        </button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-slate-800 border-b pb-3 mb-4">Próximas Visitas</h3>
        {upcomingVisits.length > 0 ? (
          <ul className="space-y-4">
            {upcomingVisits.map(visit => (
              <li 
                key={visit.id} 
                onClick={() => navigateTo('VIEW_VISIT', visit.id)}
                className="p-4 border rounded-md hover:bg-slate-50 cursor-pointer transition-colors"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-sky-700">CCT: {visit.schoolCCT}</p>
                    <p className="text-sm text-slate-600">Propósito: {visit.purpose}</p>
                  </div>
                  <div className="text-right">
                     <p className="font-medium text-slate-800">{new Date(visit.date).toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                     <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full">{visit.visitType}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-slate-500 text-center py-4">No tienes visitas programadas. ¡Planifica una nueva!</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
