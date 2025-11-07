import type { Survey } from '@/types/types';
import { TAB_STATUS } from '@/utils/util';
import { computed, ref, type Ref } from 'vue';

export const useSurveyFilter = (surveyList: Ref<Survey[]>) => {
  const searchWord = ref<string>('');
  const activeTab = ref<string>(TAB_STATUS.ALL);

  const filteredSurveyList = computed<Survey[]>(() => {
    if (!surveyList.value) {
      return [];
    }

    let filteredData = surveyList.value;
    // 탭 필터링
    if (activeTab.value === TAB_STATUS.ACITVE) {
      filteredData = filteredData.filter((survey) => survey.status === TAB_STATUS.ACITVE);
    } else if (activeTab.value === TAB_STATUS.CLOSED) {
      filteredData = filteredData.filter((survey) => survey.status === TAB_STATUS.CLOSED);
    }

    // 검색어 필터링
    if (searchWord.value.trim()) {
      const keyword = searchWord.value.toLowerCase();
      filteredData = filteredData.filter((survey) => survey.title?.toLowerCase().includes(keyword));
    }

    return filteredData;
  });

  return {
    searchWord,
    activeTab,
    filteredSurveyList,
  };
};
