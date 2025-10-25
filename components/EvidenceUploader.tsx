import React from 'react';
import type { Evidence } from '../types';
// FIX: Removed unused 'PhotoIcon' import.
import { DocumentIcon, XCircleIcon } from './icons';

interface EvidenceUploaderProps {
  evidence: Evidence[];
  setEvidence: (evidence: Evidence[]) => void;
}

const EvidenceUploader: React.FC<EvidenceUploaderProps> = ({ evidence, setEvidence }) => {

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      // FIX: Explicitly type 'file' as File to resolve property access and method argument errors.
      files.forEach((file: File) => {
        if (file.size > 5 * 1024 * 1024) { // 5MB limit
          alert(`El archivo ${file.name} es demasiado grande. El límite es 5MB.`);
          return;
        }
        const reader = new FileReader();
        reader.onload = (event) => {
          const newEvidence: Evidence = {
            id: `evidence-${Date.now()}-${file.name}`,
            name: file.name,
            type: file.type.startsWith('image/') ? 'image' : 'pdf',
            data: event.target?.result as string,
          };
          setEvidence([...evidence, newEvidence]);
        };
        reader.readAsDataURL(file);
      });
    }
  };
  
  const removeEvidence = (id: string) => {
    setEvidence(evidence.filter(ev => ev.id !== id));
  };

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">Evidencias</h3>
      <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-md">
        <div className="space-y-1 text-center">
          <svg className="mx-auto h-12 w-12 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="flex text-sm text-slate-600">
            <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-sky-600 hover:text-sky-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-sky-500">
              <span>Sube un archivo</span>
              <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple accept="image/*,application/pdf" onChange={handleFileChange} />
            </label>
            <p className="pl-1">o arrastra y suelta</p>
          </div>
          <p className="text-xs text-slate-500">Imágenes o PDF hasta 5MB</p>
        </div>
      </div>
      
      <div className="mt-6">
        <h4 className="font-medium mb-2">Archivos adjuntos:</h4>
        {evidence.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {evidence.map(ev => (
              <div key={ev.id} className="relative group border rounded-lg overflow-hidden">
                {ev.type === 'image' ? (
                  <img src={ev.data} alt={ev.name} className="h-32 w-full object-cover" />
                ) : (
                  <div className="h-32 w-full bg-slate-100 flex flex-col items-center justify-center p-2">
                    <DocumentIcon className="h-12 w-12 text-slate-500"/>
                  </div>
                )}
                 <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 p-1">
                      <p className="text-xs text-white truncate">{ev.name}</p>
                 </div>
                 <button onClick={() => removeEvidence(ev.id)} className="absolute top-1 right-1 bg-white rounded-full text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                     <XCircleIcon className="h-6 w-6"/>
                 </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500">No hay evidencias adjuntas.</p>
        )}
      </div>
    </div>
  );
};

export default EvidenceUploader;