
import type { User, School } from './types';

export const USERS: User[] = [
  { id: 'user-1', name: 'Dr. Armando Casas', role: 'Supervisor Escolar' },
  { id: 'user-2', name: 'Lic. Beatriz Flores', role: 'Asesor Técnico Pedagógico' },
];

export const INITIAL_SCHOOLS: School[] = [
  { cct: '15EPR0001A', name: 'Esc. Prim. "Benito Juárez"', level: 'Primaria', community: 'Urbana' },
  { cct: '15EPR0002B', name: 'Esc. Prim. "Miguel Hidalgo"', level: 'Primaria', community: 'Rural' },
  { cct: '15EJN0003C', name: 'Jardín de Niños "Frida Kahlo"', level: 'Preescolar', community: 'Urbana' },
];

export const LITERACY_GUIDELINES = [
    'Prácticas de lectura en el aula',
    'Escritura con propósito comunicativo',
    'Uso y diversificación de repertorios de textos',
    'Trabajo con el nombre propio',
    'Análisis de la relación fonema-grafema ("letras justas")',
    'Producción de textos instructivos y narrativos',
    'Creación de ambientes alfabetizadores',
    'Implementación de la evaluación formativa en lectura y escritura'
];
