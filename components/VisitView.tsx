import React, { useState, useCallback } from 'react';
import type { Visit, Agreement } from '../types';
import { generateFeedbackReport } from '../services/geminiService';
import LiteracyModule from './LiteracyModule';
import EvidenceUploader from './EvidenceUploader';
import AgreementLog from './AgreementLog';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ArrowLeftIcon, SparklesIcon, CalendarIcon } from './icons';

interface VisitViewProps {
  visit: Visit;
  onSave: (visit: Visit) => void;
  onBack: () => void;
}

const VisitView: React.FC<VisitViewProps> = ({ visit, onSave, onBack }) => {
  const [activeTab, setActiveTab] = useState('observacion');
  const [localVisit, setLocalVisit] = useState<Visit>(visit);
  const [isLoading, setIsLoading] = useState(false);
  const [schools] = useLocalStorage<any[]>('schools', []);
  
  const school = schools.find(s => s.cct === localVisit.schoolCCT);

  const handleInputChange = <K extends keyof Visit,>(field: K, value: Visit[K]) => {
    setLocalVisit(prev => ({ ...prev, [field]: value }));
  };
  
  const handleGenerateReport = async () => {
    setIsLoading(true);
    const report = await generateFeedbackReport(localVisit, school?.name || localVisit.schoolCCT);
    handleInputChange('feedbackReport', report);
    setIsLoading(false);
  };
  
  const handleSave = () => {
    onSave(localVisit);
  };

  const setNextVisitNotification = () => {
      if(localVisit.nextVisitDate){
          if(Notification.permission === "granted"){
              // This is a simplified notification. A real app might use a service worker for persistence.
              const visitDate = new Date(localVisit.nextVisitDate);
              visitDate.setHours(9,0,0,0);
              const now = new Date();
              const timeout = visitDate.getTime() - now.getTime();
              if (timeout > 0) {
                   setTimeout(() => {
                       new Notification("Recordatorio de Visita de Seguimiento", {
                           body: `Hoy es la visita de seguimiento a la escuela ${school?.name || localVisit.schoolCCT}.`,
                       });
                   }, timeout);
                   alert(`Recordatorio agendado para el ${visitDate.toLocaleDateString()} a las 09:00.`);
              } else {
                   alert("La fecha de seguimiento ya pasó.");
              }
          } else if(Notification.permission !== "denied") {
              Notification.requestPermission().then(permission => {
                  if(permission === "granted"){
                      setNextVisitNotification();
                  }
              });
          }
      }
  };


  return (
    <div className="bg-white p-6 rounded-lg shadow-lg max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-4 border-b pb-4">
        <div>
          <button onClick={onBack} className="flex items-center text-sm text-sky-600 hover:underline mb-2">
            <ArrowLeftIcon className="h-4 w-4 mr-1" />
            Volver al Tablero
          </button>
          <h2 className="text-2xl font-bold text-slate-800">Visita a {school?.name || localVisit.schoolCCT}</h2>
          <p className="text-slate-500">{new Date(localVisit.date).toLocaleDateString('es-MX', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <button
          onClick={handleSave}
          className="px-6 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
        >
          Guardar Cambios
        </button>
      </div>

      <div className="border-b border-slate-200">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          <button onClick={() => setActiveTab('observacion')} className={`${activeTab === 'observacion' ? 'border-sky-500 text-sky-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Observación</button>
          <button onClick={() => setActiveTab('acuerdos')} className={`${activeTab === 'acuerdos' ? 'border-sky-500 text-sky-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Bitácora de Acuerdos</button>
          <button onClick={() => setActiveTab('evidencias')} className={`${activeTab === 'evidencias' ? 'border-sky-500 text-sky-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Evidencias</button>
          <button onClick={() => setActiveTab('informe')} className={`${activeTab === 'informe' ? 'border-sky-500 text-sky-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Informe y Seguimiento</button>
        </nav>
      </div>

      <div className="mt-6">
        {activeTab === 'observacion' && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Instrumentos (Notas)</h3>
            <div>
              <label className="block text-sm font-medium text-slate-700">Observación de Aula</label>
              <textarea value={localVisit.classroomObservationNotes} onChange={e => handleInputChange('classroomObservationNotes', e.target.value)} rows={5} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm"></textarea>
            </div>
            {school?.level?.toLowerCase().includes('primaria') && <LiteracyModule notes={localVisit.literacyObservationNotes} onChange={notes => handleInputChange('literacyObservationNotes', notes)} />}
            <div>
              <label className="block text-sm font-medium text-slate-700">Entrevista con Dirección/ATP</label>
              <textarea value={localVisit.directorInterviewNotes} onChange={e => handleInputChange('directorInterviewNotes', e.target.value)} rows={4} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm"></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Revisión Documental</label>
              <textarea value={localVisit.documentReviewNotes} onChange={e => handleInputChange('documentReviewNotes', e.target.value)} rows={4} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm"></textarea>
            </div>
          </div>
        )}
        {activeTab === 'acuerdos' && <AgreementLog agreements={localVisit.agreements} onChange={(newAgreements) => handleInputChange('agreements', newAgreements)} />}
        {activeTab === 'evidencias' && <EvidenceUploader evidence={localVisit.evidence} setEvidence={(ev) => handleInputChange('evidence', ev)}/>}
        {activeTab === 'informe' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Informe de Retroalimentación</h3>
                <button onClick={handleGenerateReport} disabled={isLoading} className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300">
                    <SparklesIcon className="h-5 w-5 mr-2" />
                    {isLoading ? 'Generando...' : 'Generar con IA'}
                </button>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700">Fortalezas</label>
              <textarea readOnly value={localVisit.feedbackReport.strengths} rows={4} className="mt-1 block w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-md shadow-sm sm:text-sm"></textarea>
            </div>
             <div>
              <label className="block text-sm font-medium text-slate-700">Áreas de Oportunidad</label>
              <textarea readOnly value={localVisit.feedbackReport.opportunities} rows={4} className="mt-1 block w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-md shadow-sm sm:text-sm"></textarea>
            </div>
             <div>
              <label className="block text-sm font-medium text-slate-700">Recomendaciones Accionables</label>
              <textarea readOnly value={localVisit.feedbackReport.recommendations} rows={6} className="mt-1 block w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-md shadow-sm sm:text-sm"></textarea>
            </div>

            <div className="pt-6 border-t">
                <h3 className="text-lg font-semibold">Seguimiento</h3>
                 <div>
                    <label htmlFor="nextVisit" className="block text-sm font-medium text-slate-700">Próxima visita de seguimiento</label>
                    <div className="mt-1 flex rounded-md shadow-sm">
                        <input type="date" id="nextVisit" value={localVisit.nextVisitDate || ''} onChange={e => handleInputChange('nextVisitDate', e.target.value)} className="focus:ring-sky-500 focus:border-sky-500 flex-1 block w-full rounded-none rounded-l-md sm:text-sm border-slate-300"/>
                        <button onClick={setNextVisitNotification} className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-slate-300 bg-slate-50 text-slate-500 text-sm">
                            <CalendarIcon className="h-5 w-5 mr-2"/> Agendar Recordatorio
                        </button>
                    </div>
                 </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default VisitView;