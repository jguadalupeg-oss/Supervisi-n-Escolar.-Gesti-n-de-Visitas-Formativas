
import { GoogleGenAI, Type } from "@google/genai";
import type { Visit } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY no está configurada. Las funciones de IA no estarán disponibles.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateFeedbackReport = async (
  visit: Visit,
  schoolName: string
): Promise<{strengths: string; opportunities: string; recommendations: string}> => {
  if (!API_KEY) {
    return {
      strengths: "La función de IA está desactivada. Por favor, configure una API Key.",
      opportunities: "La función de IA está desactivada.",
      recommendations: "La función de IA está desactivada."
    };
  }

  const prompt = `
    Eres un supervisor escolar experto en pedagogía y en la Nueva Escuela Mexicana (NEM). Tu estilo es respetuoso, colaborativo y formativo, nunca punitivo. 
    Analiza las siguientes notas de una visita formativa a la escuela "${schoolName}" y genera un informe de retroalimentación en formato JSON.
    
    **Contexto de la Visita:**
    - Propósito: ${visit.purpose}
    - Fecha: ${visit.date}
    - Participantes: ${visit.participants.join(', ')}

    **Notas de Observación de Aula:**
    ${visit.classroomObservationNotes || 'No hay notas.'}

    **Notas Específicas de Alfabetización Inicial (si aplica):**
    ${visit.literacyObservationNotes || 'No aplica o no hay notas.'}

    **Notas de Entrevista con Dirección:**
    ${visit.directorInterviewNotes || 'No hay notas.'}

    **Notas de Revisión Documental:**
    ${visit.documentReviewNotes || 'No hay notas.'}

    **Tarea:**
    Genera un objeto JSON con tres propiedades: "strengths", "opportunities", y "recommendations".
    - **strengths:** Un string que identifica y describe 2-3 puntos positivos observados. Sé específico.
    - **opportunities:** Un string que señala 2-3 áreas clave para la mejora, basadas en las evidencias. Usa un lenguaje constructivo.
    - **recommendations:** Un string que propone 3-4 recomendaciones accionables y medibles. Para cada una, sugiere un plazo (ej. 2-4 semanas, 1-3 meses) y cómo podría vincularse con el Consejo Técnico Escolar (CTE). Las recomendaciones deben ser prácticas y directamente relacionadas con las áreas de oportunidad.
    
    El contenido de cada propiedad debe ser un texto coherente y bien estructurado, listo para ser compartido con el personal de la escuela.
  `;
  
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              strengths: { 
                type: Type.STRING,
                description: 'Puntos positivos y fortalezas observadas durante la visita.'
              },
              opportunities: {
                type: Type.STRING,
                description: 'Áreas clave para la mejora, descritas de forma constructiva.'
              },
              recommendations: {
                type: Type.STRING,
                description: 'Recomendaciones accionables y medibles para abordar las áreas de oportunidad.'
              },
            },
            required: ['strengths', 'opportunities', 'recommendations'],
          }
        }
    });
    const text = response.text;

    // Parse the JSON response text into a structured object.
    return JSON.parse(text);
  } catch (error) {
    console.error("Error al generar el informe con Gemini:", error);
    return {
      strengths: "Error al generar las fortalezas.",
      opportunities: "Error al generar las áreas de oportunidad.",
      recommendations: "Error al generar las recomendaciones. Verifique la consola para más detalles."
    };
  }
};
