import { surveyApi } from '@/api/surveyApi';
import type { Survey } from '@/types/types';
import { defineStore, storeToRefs } from 'pinia';
import { ref } from 'vue';
import { useUserStore } from './userStore';

export const useSurveyStore = defineStore('survey', () => {
  const { user } = storeToRefs(useUserStore());
  const surveyList = ref<Survey[]>([]);

  // 설문 목록 조회
  const fetchSurveyList = async () => {
    const data = await surveyApi.getAll(user.value?.userId);
    surveyList.value = data;
  };

  return { surveyList, fetchSurveyList };
});
