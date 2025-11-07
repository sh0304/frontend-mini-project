export const USER_ROLE = {
  ADMIN: 'ADMIN',
  USER: 'USER',
} as const;

export const SURVEY_STATUS = {
  ACTIVE: 'ACTIVE',
  CLOSED: 'CLOSED',
} as const;

export const TAB_STATUS = {
  ALL: 'ALL',
  ACITVE: 'ACTIVE',
  CLOSED: 'CLOSED',
};

export const getStatusText = (status: string) => {
  return status === SURVEY_STATUS.ACTIVE ? '진행중' : '종료됨';
};

export const getTagStatusType = (status: string) => {
  return status === 'ACTIVE' ? 'success' : 'info';
};
