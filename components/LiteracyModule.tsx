
import React from 'react';
import { LITERACY_GUIDELINES } from '../constants';

interface LiteracyModuleProps {
  notes: string;
  onChange: (notes: string) => void;
}

const LiteracyModule: React.FC<LiteracyModuleProps> = ({ notes, onChange }) => {
  return (
    <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
      <h4 className="text-md font-semibold text-amber-800">Módulo de Alfabetización Inicial (1º a 3º)</h4>
      <p className="text-sm text-amber-700 mt-1 mb-3">
        Use las siguientes guías para estructurar sus notas de observación.
      </p>
      <div className="mb-3">
        <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
          {LITERACY_GUIDELINES.map((guideline, index) => (
            <li key={index}>{guideline}</li>
          ))}
        </ul>
      </div>
      <div>
        <label htmlFor="literacy-notes" className="block text-sm font-medium text-slate-700">
          Notas de observación sobre Alfabetización
        </label>
        <textarea
          id="literacy-notes"
          value={notes}
          onChange={(e) => onChange(e.target.value)}
          rows={6}
          className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm"
          placeholder="Describa aquí las prácticas observadas, fortalezas y áreas de oportunidad relacionadas con la alfabetización inicial..."
        />
      </div>
    </div>
  );
};

export default LiteracyModule;
