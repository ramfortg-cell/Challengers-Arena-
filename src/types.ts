export type UserRole = 'MAIN_ADMIN' | 'ADMIN' | 'PLAYER';
export type AgeCategory = 'CAT_1' | 'CAT_2'; // 1: 9-14, 2: 15-22

export interface UserProfile {
  uid: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  ageCategory: AgeCategory;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: any;
}

export interface Rubric {
  id: string;
  name: string;
  description: string;
}

export interface Document {
  id: string;
  rubricId: string;
  title: string;
  url: string;
  type: 'PDF' | 'TEXT';
  ageCategory: AgeCategory;
  createdAt: any;
}

export interface Question {
  id: string;
  rubricId: string;
  ageCategory: AgeCategory;
  text: string;
  answer: string;
  options?: string[];
}

export interface Match {
  id: string;
  type: '2v2' | '2v3' | '3v3' | '4v4' | 'VS_PC';
  level: AgeCategory;
  teams: {
    name: string;
    players: string[]; // uids
    captainId: string;
    score: number;
  }[];
  status: 'CONFIG' | 'IN_PROGRESS' | 'FINISHED';
  currentPart: 1 | 2 | 3;
  createdAt: any;
}
