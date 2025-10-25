
import React, { useState, useMemo } from 'react';
import type { Visit } from '../types';
// Note: To use export functionality, you'll need to install these libraries:
// npm install xlsx jspdf jspdf-autotable
import { utils, writeFile } from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';


interface HistoryViewProps {
  visits: Visit[];
  navigateTo: (view: 'VIEW_VISIT', visitId: string) => void;
}

const HistoryView: React.FC<HistoryViewProps> = ({ visits, navigateTo }) => {
  const [filterCCT, setFilterCCT] = useState('');
  const [filterDateStart, setFilterDateStart] = useState('');
  const [filterDateEnd, setFilterDateEnd] = useState('');

  const filteredVisits = useMemo(() => {
    return visits.filter(visit => {
      const visitDate = new Date(visit.date);
      const start = filterDateStart ? new Date(filterDateStart) : null;
      const end = filterDateEnd ? new Date(filterDateEnd) : null;

      if (filterCCT && !visit.schoolCCT.toUpperCase().includes(filterCCT.toUpperCase())) {
        return false;
      }
      if (start && visitDate < start) {
        return false;
      }
      if (end && visitDate > end) {
        return false;
      }
      return true;
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [visits, filterCCT, filterDateStart, filterDateEnd]);

  const exportToExcel = () => {
    const data = filteredVisits.map(v => ({
      'Fecha': v.date,
      'CCT': v.schoolCCT,
      'Propósito': v.purpose,
      'Tipo': v.visitType,
      'Participantes': v.participants.join(', ')
    }));
    const worksheet = utils.json_to_sheet(data);
    const workbook = utils.book_new();
    utils.book_append_sheet(workbook, worksheet, 'Visitas');
    writeFile(workbook, 'Historial_Visitas.xlsx');
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    (doc as any).autoTable({
      head: [['Fecha', 'CCT', 'Propósito', 'Tipo']],
      body: filteredVisits.map(v => [
        v.date,
        v.schoolCCT,
        v.purpose,
        v.visitType
      ]),
    });
    doc.save('Historial_Visitas.pdf');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-slate-800 mb-4">Historial de Visitas</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 border rounded-md mb-6 bg-slate-50">
        <div>
          <label className="text-sm font-medium text-slate-700 block">Filtrar por CCT</label>
          <input type="text" value={filterCCT} onChange={e => setFilterCCT(e.target.value)} className="mt-1 w-full p-2 border border-slate-300 rounded-md"/>
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700 block">Desde</label>
          <input type="date" value={filterDateStart} onChange={e => setFilterDateStart(e.target.value)} className="mt-1 w-full p-2 border border-slate-300 rounded-md"/>
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700 block">Hasta</label>
          <input type="date" value={filterDateEnd} onChange={e => setFilterDateEnd(e.target.value)} className="mt-1 w-full p-2 border border-slate-300 rounded-md"/>
        </div>
      </div>
      
      <div className="flex justify-end space-x-2 mb-4">
        <button onClick={exportToExcel} className="px-4 py-2 text-sm bg-green-600 text-white rounded-md hover:bg-green-700">Exportar a Excel</button>
        <button onClick={exportToPDF} className="px-4 py-2 text-sm bg-red-600 text-white rounded-md hover:bg-red-700">Exportar a PDF</button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Fecha</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Escuela (CCT)</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Propósito</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Tipo</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {filteredVisits.map(visit => (
              <tr key={visit.id} onClick={() => navigateTo('VIEW_VISIT', visit.id)} className="hover:bg-slate-50 cursor-pointer">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{visit.date}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{visit.schoolCCT}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 truncate max-w-xs">{visit.purpose}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{visit.visitType}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
       {filteredVisits.length === 0 && <p className="text-center text-slate-500 mt-6">No se encontraron visitas con los filtros aplicados.</p>}
    </div>
  );
};

export default HistoryView;
