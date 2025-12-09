export interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
}

export interface DaySchedule {
  date: Date;
  slots: TimeSlot[];
}

export interface Appointment {
  id: string;
  serviceType: string;
  date: Date;
  timeSlot: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  notes?: string;
}

export enum ServiceType {
  PSYCHOTHERAPY_ONLINE = 'Psicoterapia On-line',
  ASSESSMENT_ONLINE = 'Avaliação Psicológica On-line',
  TRAINING = 'Treinamentos',
  LECTURES = 'Palestras'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isLoading?: boolean;
}