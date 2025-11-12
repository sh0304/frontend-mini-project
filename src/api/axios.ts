import axios, { AxiosError, type AxiosInstance, type AxiosResponse } from 'axios';

/* Axios: HTTP 통신을 쉽게 만들어주는 Promise 기반 라이브러리 */
// Axios 인스턴스 생성
const api: AxiosInstance = axios.create({
  baseURL: 'http://15.165.180.203:8028/api',
  // baseURL: 'http://localhost:8080/api', // localhost
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 응답 인터셉터
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  async (error) => {
    // 에러 메시지 처리
    const err = error as AxiosError<{ message?: string }>;
    const errorMessage = err.response?.data?.message || '오류가 발생했습니다.';
    console.error('API Error:', err, errorMessage);

    return Promise.reject(error);
  }
);

export default api;
