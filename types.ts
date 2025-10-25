
export interface User {
  id: string;
  name: string;
  role: string;
}

export interface School {
  cct: string;
  name: string;
  level: string;
  community: string;
}

export interface Agreement {
  id: string;
  agreement: string;
  responsible: string;
  deadline: string;
  indicator: string;
  status: 'Pendiente' | 'En Progreso' | 'Completado';
}

export interface Evidence {
  id: string;
  name: string;
  type: 'image' | 'pdf';
  data: string; // base64
}

export interface Visit {
  id: string;
  schoolCCT: string;
  date: string;
  purpose: string;
  visitType: 'Acompañamiento' | 'Observación' | 'Asesoría';
  participants: string[];
  schedule: { time: string; activity: string; responsible: string }[];
  agreements: Agreement[];
  classroomObservationNotes: string;
  literacyObservationNotes: string;
  directorInterviewNotes: string;
  documentReviewNotes: string;
  feedbackReport: {
    strengths: string;
    opportunities: string;
    recommendations: string;
  };
  evidence: Evidence[];
  nextVisitDate?: string;
}
