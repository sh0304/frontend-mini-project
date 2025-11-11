import { surveyApi } from '@/api/surveyApi';
import type { Survey } from '@/types/types';
import { defineStore, storeToRefs } from 'pinia';
import { ref } from 'vue';
import { useUserStore } from './userStore';
import { ElMessage } from 'element-plus';

export const useSurveyStore = defineStore('survey', () => {
  const { user } = storeToRefs(useUserStore());
  const surveyList = ref<Survey[]>([]);

  // 설문 목록 조회
  const fetchSurveyList = async () => {
    try {
      const data = await surveyApi.getAll(user.value?.userId);
      surveyList.value = data;
    } catch {
      ElMessage.error('설문 목록을 불러오는데 실패하였습니다.');
    }
  };

  return { surveyList, fetchSurveyList };
});
