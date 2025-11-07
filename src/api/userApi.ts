import type { LoginRequest, UserRegisterForm } from '@/types/types';
import api from './axios';
import { ElMessage } from 'element-plus';

export const userApi = {
  // 관리자 로그인
  loginAdmin: async (loginData: LoginRequest) => {
    try {
      const response = await api.post('/users/login', loginData);
      return response.data;
    } catch (err: any) {
      const errMessage = err.response?.data?.message || '관리자 계정이 아닙니다.';
      ElMessage.error(errMessage);
      throw err;
    }
  },
  // 사용자 로그인
  loginUser: async (userName: string) => {
    try {
      const response = await api.get(`/users/login/${userName}`);
      return response.data;
    } catch (err: any) {
      const errMessage = err.response?.data?.message || '등록된 사용자가 아닙니다.';
      ElMessage.error(errMessage);
      throw err;
    }
  },
  // 사용자 전체 목록 조회
  getAllUser: async () => {
    try {
      const response = await api.get('/users');
      return response.data;
    } catch (err: any) {
      const errMessage = err.response?.data?.message;
      ElMessage.error(errMessage);
      throw err;
    }
  },
  // 사용자 등록
  registerUser: async (params: UserRegisterForm) => {
    try {
      const response = await api.post('/users/register', params);
      return response;
    } catch (err: any) {
      const errMessage = err.response?.data?.message;
      ElMessage.error(errMessage);
    }
  },
};
