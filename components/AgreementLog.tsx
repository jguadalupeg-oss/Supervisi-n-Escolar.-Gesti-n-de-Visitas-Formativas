import React, { useState } from 'react';
import type { Agreement } from '../types';
import { PlusIcon, PencilIcon, TrashIcon } from './icons';

interface AgreementLogProps {
  agreements: Agreement[];
  onChange: (agreements: Agreement[]) => void;
}

const BLANK_AGREEMENT: Omit<Agreement, 'id'> = {
  agreement: '',
  responsible: '',
  deadline: new Date().toISOString().split('T')[0],
  indicator: '',
  status: 'Pendiente',
};

const AgreementLog: React.FC<AgreementLogProps> = ({ agreements, onChange }) => {
  const [showModal, setShowModal] = useState(false);
  const [currentAgreement, setCurrentAgreement] = useState<Agreement | Omit<Agreement, 'id'>>({ ...BLANK_AGREEMENT });

  const handleAddNew = () => {
    setCurrentAgreement({ ...BLANK_AGREEMENT });
    setShowModal(true);
  };

  const handleEdit = (agreement: Agreement) => {
    setCurrentAgreement(agreement);
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este acuerdo?')) {
      onChange(agreements.filter(a => a.id !== id));
    }
  };

  const handleSave = () => {
    if (!currentAgreement.agreement || !currentAgreement.responsible || !currentAgreement.deadline) {
      alert('Por favor, completa los campos de acuerdo, responsable y fecha límite.');
      return;
    }
    
    if ('id' in currentAgreement) {
      // Editing existing
      onChange(agreements.map(a => a.id === currentAgreement.id ? currentAgreement : a));
    } else {
      // Adding new
      const newAgreement: Agreement = {
        ...currentAgreement,
        id: `agreement-${Date.now()}`,
      };
      onChange([...agreements, newAgreement]);
    }
    setShowModal(false);
  };
  
  const getStatusColor = (status: Agreement['status']) => {
    switch (status) {
      case 'Pendiente': return 'bg-yellow-100 text-yellow-800';
      case 'En Progreso': return 'bg-blue-100 text-blue-800';
      case 'Completado': return 'bg-green-100 text-green-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Bitácora de Acuerdos</h3>
        <button onClick={handleAddNew} className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-sky-600 hover:bg-sky-700">
          <PlusIcon className="h-5 w-5 mr-2" />
          Agregar Acuerdo
        </button>
      </div>

      {agreements.length > 0 ? (
        <div className="space-y-4">
          {agreements.map(agreement => (
            <div key={agreement.id} className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <div className="flex justify-between items-start">
                <p className="font-semibold text-slate-800 pr-4 flex-1">{agreement.agreement}</p>
                <div className="flex-shrink-0 flex items-center space-x-2">
                   <button onClick={() => handleEdit(agreement)} className="text-slate-500 hover:text-sky-600"><PencilIcon className="h-5 w-5"/></button>
                   <button onClick={() => handleDelete(agreement.id)} className="text-slate-500 hover:text-red-600"><TrashIcon className="h-5 w-5"/></button>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                    <span className="font-medium text-slate-600">Responsable: </span>
                    <span>{agreement.responsible}</span>
                </div>
                <div>
                    <span className="font-medium text-slate-600">Fecha Límite: </span>
                    <span>{new Date(agreement.deadline).toLocaleDateString('es-MX')}</span>
                </div>
                 <div>
                    <span className="font-medium text-slate-600">Estado: </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(agreement.status)}`}>{agreement.status}</span>
                </div>
              </div>
              <div className="mt-2 text-sm">
                 <p className="font-medium text-slate-600">Indicador de avance:</p>
                 <p className="text-slate-500 whitespace-pre-wrap">{agreement.indicator}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-slate-500 text-center py-4">No hay acuerdos registrados para esta visita.</p>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-2xl space-y-6">
            <h3 className="text-xl font-bold">{'id' in currentAgreement ? 'Editar' : 'Nuevo'} Acuerdo</h3>
            <div>
              <label className="block text-sm font-medium text-slate-700">Acuerdo o Compromiso</label>
              <textarea value={currentAgreement.agreement} onChange={e => setCurrentAgreement({...currentAgreement, agreement: e.target.value})} rows={3} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm" required/>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700">Responsable</label>
                <input type="text" value={currentAgreement.responsible} onChange={e => setCurrentAgreement({...currentAgreement, responsible: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm" required/>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Fecha Límite</label>
                <input type="date" value={currentAgreement.deadline} onChange={e => setCurrentAgreement({...currentAgreement, deadline: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm" required/>
              </div>
            </div>
             <div>
              <label className="block text-sm font-medium text-slate-700">Indicador de Avance</label>
              <textarea value={currentAgreement.indicator} onChange={e => setCurrentAgreement({...currentAgreement, indicator: e.target.value})} rows={2} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Estado</label>
               <select value={currentAgreement.status} onChange={e => setCurrentAgreement({...currentAgreement, status: e.target.value as Agreement['status']})} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm rounded-md">
                   <option>Pendiente</option>
                   <option>En Progreso</option>
                   <option>Completado</option>
               </select>
            </div>
            <div className="flex justify-end space-x-4">
              <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border border-slate-300 text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50">Cancelar</button>
              <button type="button" onClick={handleSave} className="px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-sky-600 hover:bg-sky-700">Guardar Acuerdo</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgreementLog;
