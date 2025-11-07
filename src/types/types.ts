// Common
export interface LoginFormProps {
  title: string;
  subTitle?: string;
  roleType: 'USER' | 'ADMIN';
}

export interface LoginForm {
  userName: string;
  password?: string;
}

// User Type
export type UserRole = 'ADMIN' | 'USER';

export interface LoginRequest {
  userName: string;
  password: string;
}

export interface UserInfo {
  userId: number;
  userName: string;
  userEmail: string;
  userRole: UserRole;
}

export interface UserRegisterForm {
  userName: string;
  userEmail: string;
}

export interface UserListInfo {
  userId: number;
  userName: string;
  userEmail: string;
  userRole: string;
}

// Survey Type
export type SurveyStatus = 'ACTIVE' | 'CLOSED';

export interface Survey {
  id: number;
  title: string;
  description: string;
  status: SurveyStatus;
  userVoteOptionId: number | null;
  createdAt: string;
  dueDate: string;
}

export interface SurveyOption {
  id: number;
  optionText: string;
  orderNum: number;
}

export interface SurveyInfo {
  id: number;
  title: string;
  description: string;
  status: SurveyStatus;
  userVoteOptionId: number | null;
  createdAt: string;
  dueDate: string;
  options: SurveyOption[];
}

interface Voter {
  userId: number;
  username: string;
  votedAt: string;
}

interface SurveyResultOption {
  optionId: number;
  optionText: string;
  percentage: number;
  voters: Voter[];
}

export interface SurveyResult {
  surveyId: number;
  title: string;
  description: string;
  status: SurveyStatus;
  createdAt: string;
  dueDate: string;
  totalVotes: number;
  options: SurveyResultOption[];
}

export interface SurveyForm {
  title: string;
  description: string;
  dueDate: string;
  options: Omit<SurveyOption, 'id'>[];
}

export interface SurveyRequest {
  creatorId: number;
  title: string;
  description: string;
  dueDate: string;
  options: Omit<SurveyOption, 'id'>[];
  invitedUserIds: number[];
}
