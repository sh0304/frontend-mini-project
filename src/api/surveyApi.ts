import type { SurveyRequest } from '@/types/types';
import api from './axios';
import { ElMessage } from 'element-plus';

export const surveyApi = {
  // 설문 목록 조회
  getAll: async (userId: number = -1) => {
    try {
      const response = await api.get('/surveys', { params: { userId } });
      return response.data;
    } catch (err: any) {
      const errMessage = err.response?.data?.message || '설문 목록을 불러오는데 실패했습니다.';
      ElMessage.error(errMessage);
      throw err;
    }
  },
  // 특정 설문 상세 조회
  getSurveyDetail: async (id: number, userId: number = -1) => {
    try {
      const response = await api.get(`/surveys/${id}`, { params: { userId } });
      return response.data;
    } catch (err: any) {
      const errMessage = err.response?.data?.message || '설문을 불러오는데 실패했습니다.';
      ElMessage.error(errMessage);
      throw err;
    }
  },
  // 설문 투표
  submitVote: async (id: number = -1, params: { userId: number; optionId: number }) => {
    try {
      const response = await api.post(`/surveys/${id}/vote`, params);
      return response;
    } catch (err: any) {
      const errMessage = err.response?.data?.message || '투표 제출에 실패했습니다.';
      ElMessage.error(errMessage);
      throw err;
    }
  },
  // 설문 생성
  createSurvey: async (params: SurveyRequest) => {
    try {
      const response = await api.post(`/surveys`, params);
      return response;
    } catch (err: any) {
      const errMessage = err.response?.data?.message || '설문을 생성하는데 실패했습니다.';
      ElMessage.error(errMessage);
      throw err;
    }
  },
  // 설문 결과
  getSurveyResult: async (id: number) => {
    try {
      const response = await api.get(`/surveys/${id}/result`);
      return response.data;
    } catch (err: any) {
      const errMessage = err.response?.data?.message || '설문 결과를 찾을 수 없습니다.';
      ElMessage.error(errMessage);
      throw err;
    }
  },
};
