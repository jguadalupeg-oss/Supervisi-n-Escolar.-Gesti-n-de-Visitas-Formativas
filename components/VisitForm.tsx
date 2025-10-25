
import React, { useState, useCallback } from 'react';
import type { Visit, School, User } from '../types';

interface VisitFormProps {
  onSave: (visit: Visit) => void;
  onCancel: () => void;
  schools: School[];
  setSchools: React.Dispatch<React.SetStateAction<School[]>>;
  user: User;
  visit?: Visit;
}

const VisitForm: React.FC<VisitFormProps> = ({ onSave, onCancel, schools, setSchools, user, visit }) => {
  const [cct, setCct] = useState(visit?.schoolCCT || '');
  const [school, setSchool] = useState<School | null>(schools.find(s => s.cct === visit?.schoolCCT) || null);
  const [date, setDate] = useState(visit?.date || new Date().toISOString().split('T')[0]);
  const [purpose, setPurpose] = useState(visit?.purpose || '');
  const [visitType, setVisitType] = useState<'Acompañamiento' | 'Observación' | 'Asesoría'>(visit?.visitType || 'Acompañamiento');
  const [participants, setParticipants] = useState(visit?.participants.join(', ') || user.name);
  
  const handleCctChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newCct = e.target.value.toUpperCase();
    setCct(newCct);
    const foundSchool = schools.find(s => s.cct === newCct);
    setSchool(foundSchool || null);
  };
  
  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        const rows = text.split('\n').slice(1); // Skip header
        const newSchools: School[] = rows.map(row => {
          const [cct, name, level, community] = row.split(',');
          return { cct: cct?.trim(), name: name?.trim(), level: level?.trim(), community: community?.trim() };
        }).filter(s => s.cct && s.name && s.level && s.community);
        
        // Avoid duplicates
        const updatedSchools = [...schools];
        newSchools.forEach(ns => {
            if(!updatedSchools.find(s => s.cct === ns.cct)) {
                updatedSchools.push(ns);
            }
        });
        setSchools(updatedSchools);
        alert(`${newSchools.length} escuelas importadas correctamente.`);
      };
      reader.readAsText(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cct || !school) {
        alert("Por favor, introduce un CCT válido y asegúrate de que la escuela existe en la base de datos.");
        return;
    }
    
    const newVisit: Visit = {
      id: visit?.id || `visit-${Date.now()}`,
      schoolCCT: cct,
      date,
      purpose,
      visitType,
      participants: participants.split(',').map(p => p.trim()),
      schedule: visit?.schedule || [],
      agreements: visit?.agreements || [],
      classroomObservationNotes: visit?.classroomObservationNotes || '',
      literacyObservationNotes: visit?.literacyObservationNotes || '',
      directorInterviewNotes: visit?.directorInterviewNotes || '',
      documentReviewNotes: visit?.documentReviewNotes || '',
      feedbackReport: visit?.feedbackReport || { strengths: '', opportunities: '', recommendations: '' },
      evidence: visit?.evidence || [],
    };
    onSave(newVisit);
  };
  
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">{visit ? 'Editar Visita' : 'Planear Nueva Visita Formativa'}</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        
        <div>
           <label htmlFor="cct" className="block text-sm font-medium text-slate-700">CCT de la Escuela</label>
           <input type="text" id="cct" value={cct} onChange={handleCctChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm" placeholder="Ej. 15EPR0001A" required />
        </div>
        
        {school && (
             <div className="p-4 bg-sky-50 border border-sky-200 rounded-md">
                <p><strong>Escuela:</strong> {school.name}</p>
                <p><strong>Nivel:</strong> {school.level}</p>
                <p><strong>Comunidad:</strong> {school.community}</p>
            </div>
        )}
        
        <div className="text-sm text-slate-600">
            ¿No encuentras la escuela? Importa un catálogo de escuelas (.csv con columnas: cct,name,level,community).
            <input type="file" accept=".csv" onChange={handleImport} className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-sky-50 file:text-sky-700 hover:file:bg-sky-100"/>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div>
               <label htmlFor="date" className="block text-sm font-medium text-slate-700">Fecha de la Visita</label>
               <input type="date" id="date" value={date} onChange={e => setDate(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm" required />
            </div>
            <div>
               <label htmlFor="visitType" className="block text-sm font-medium text-slate-700">Tipo de Visita</label>
               <select id="visitType" value={visitType} onChange={e => setVisitType(e.target.value as any)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm rounded-md">
                   <option>Acompañamiento</option>
                   <option>Observación</option>
                   <option>Asesoría</option>
               </select>
            </div>
        </div>
        
         <div>
           <label htmlFor="purpose" className="block text-sm font-medium text-slate-700">Propósito de la Visita</label>
           <textarea id="purpose" value={purpose} onChange={e => setPurpose(e.target.value)} rows={3} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm" placeholder="Ej. Dar seguimiento a los acuerdos del CTE sobre alfabetización inicial." required></textarea>
        </div>
        
         <div>
           <label htmlFor="participants" className="block text-sm font-medium text-slate-700">Participantes (separados por comas)</label>
           <input type="text" id="participants" value={participants} onChange={e => setParticipants(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm" required />
        </div>

        <div className="flex justify-end space-x-4">
            <button type="button" onClick={onCancel} className="px-4 py-2 border border-slate-300 text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500">
                Cancelar
            </button>
            <button type="submit" className="px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500">
                Guardar y Continuar
            </button>
        </div>
      </form>
    </div>
  );
};

export default VisitForm;
