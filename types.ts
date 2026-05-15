export interface User {
  name: string;
  email: string;
  code: string;
  password: string; // In a real app, this should be hashed
  recoveryCode: string;
  cellphone?: string;
  phone?: string;
  institutionalEmail?: string;
}

export interface UnitContent {
  id: string;
  text: string;
}

export interface UnitActivity {
  id: string;
  type: 'Supervisada' | 'Autónoma';
  description: string;
  hours: string; // Only relevant for Autonomous
  
  // New fields
  relatedContentId?: string; // ID of the UnitContent
  evaluationType?: 'Diagnóstica' | 'Formativa' | 'Sumativa';
  percentage?: string; // e.g. "10", "20.5"
  activityCategory?: 'Interacción' | 'Investigación';
}

export interface BibliographyItem {
  id: string;
  text: string;
}

export interface DidacticUnit {
  id: string;
  name: string; // Nombre de la unidad
  duration: string; // Duración en semanas (Dropdown 1-40)
  partial: string; // Parcial assignment
  unitPercentage?: string; // Percentage of the unit in the partial
  objective: string; // Objetivo de la unidad
  
  content: string | UnitContent[]; // Supports legacy string or new array structure
  
  methodology: string; // Metodología
  evaluation: string; // Evaluación de la unidad
  bibliography: BibliographyItem[]; // Bibliografía específica
  
  activities: UnitActivity[]; 
}

export interface ScheduleRow {
  day: string;
  time: string;
  classroom: string;
}

export interface AcademicPlan {
  id: string;
  userId: string;
  lastModified: number;
  
  // I. Identificación
  career: string;
  subject: string;
  group: string;
  sigla: string;
  sisCode: string;
  level: string; // Año/Semestre
  academicCredits: string; // Calculated field
  prerequisites: string;
  
  // Schedule (New structure)
  scheduleRows: ScheduleRow[]; 
  
  // Legacy fields (kept for compatibility or derived display)
  classDays: string;
  schedules: string;
  classroom: string;
  
  hoursPerWeek: string;
  hoursPerMonth: string;
  hoursPerYear: string;
  teacherName: string;
  address: string;
  phone: string;
  cellphone: string;
  email: string;

  // II. Justificación general
  justification: string;

  // III. Propósitos generales
  purposes: string;

  // IV. Objetivos generales
  generalObjectives: string;

  // V. Desarrollo de Unidades didácticas
  units: DidacticUnit[];

  // VI. Evaluación
  evaluationSystem: string;

  // VII. Cronograma académico
  schedule: string;

  // VIII. Disposiciones generales
  generalDispositions: string;

  // IX. Bibliografía general
  generalBibliography: BibliographyItem[];
}

export const EMPTY_PLAN: AcademicPlan = {
  id: '',
  userId: '',
  lastModified: 0,
  career: '',
  subject: '',
  group: '',
  sigla: '',
  sisCode: '',
  level: '',
  academicCredits: '',
  prerequisites: '',
  scheduleRows: [{ day: '', time: '', classroom: '' }], // Default 1 row
  classDays: '',
  schedules: '',
  classroom: '',
  hoursPerWeek: '',
  hoursPerMonth: '',
  hoursPerYear: '',
  teacherName: '',
  address: '',
  phone: '',
  cellphone: '',
  email: '',
  justification: '',
  purposes: '',
  generalObjectives: '',
  units: [],
  evaluationSystem: '',
  schedule: '',
  generalDispositions: '',
  generalBibliography: []
};