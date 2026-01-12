
export enum UserRole {
  PATIENT = 'patient',
  PROFESSIONAL = 'professional',
  CLINIC_ADMIN = 'clinic_admin',
  SECRETARY = 'secretary',
  ADMIN = 'admin'
}

export enum SubscriptionStatus {
  TRIAL = 'trial',
  ACTIVE = 'active',
  EXPIRED = 'expired'
}

export enum Domain {
  TRAINING = 'Exercício',
  NUTRITION = 'Nutrição',
  SLEEP = 'Sono',
  HYDRATION = 'Hidratação',
  PSYCHOLOGY = 'Mental'
}

export interface ProtocolTemplates {
  training: string;
  nutrition: string;
  hydration: string;
  sleep: string;
}

export interface CareTeamMember {
  professionalId: string;
  professionalName: string;
  specialty: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  level: number;
  xp: number;
  xpMax: number;
  rank: string;
  stats: RPGStats;
  streak: number;
  currentNutritionPlan: Meal[];
  currentTrainingSplits: WorkoutSplit[];
  hydrationGoal: number;
  hydrationLogs: HydrationLog[];
  sleepGoal: number;
  sleepLogs: SleepLog[];
  trainingHistory: AdherenceLog[];
  
  // Data from initial questionnaire
  anamnesisData?: Record<string, any>;
  
  // Professional/Clinic specific
  specialty?: string;
  subscriptionStatus?: SubscriptionStatus;
  myInviteCode?: string; 
  patientIds?: string[]; 
  
  // Patient specific
  linkedProfessionalIds?: string[]; 
  careTeam?: CareTeamMember[];
  
  medicalRecord?: MedicalRecord;
  medicalHistory?: HistoryEntry[];
  professionalTeam?: Professional[]; 
  
  // Custom Protocols for this specific user
  personalizedProtocols?: ProtocolTemplates;
}

export interface RPGStats {
  energy: number;
  nutrition: number;
  vitality: number;
  hydration: number;
  mental: number;
}

export interface Meal {
  id: string;
  time: string;
  name: string;
  items: string[];
  done: boolean;
}

export interface WorkoutSplit {
  id: string;
  title: string;
  focus: string;
  exercises: Exercise[];
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  info: string;
  done: boolean;
  thumbnailUrl?: string;
}

export interface HydrationLog {
  id: string;
  amount: number;
  time: string;
}

export interface SleepLog {
  id: string;
  bedtime: string;
  wakeup: string;
  quality: number;
  date: string;
}

export interface AdherenceLog {
  date: string;
  completed: boolean;
  score: number;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}

export interface MedicalRecord {
  prescriptions: Medication[];
  clinicalNotes: string;
  labsRequested: string[];
}

export interface HistoryEntry {
  id: string;
  date: string;
  type: 'consultation' | 'prescription' | 'labs' | 'exam';
  title: string;
  description: string;
  professionalName: string;
  tags?: string[];
}

export interface Professional {
  id: string;
  name: string;
  specialty: string;
  registry: string;
  avatarUrl?: string;
  bio: string;
}
