<script setup lang="ts">
import SurveyCard from '@/components/survey/SurveyCard.vue';
import SurveyListLayout from '@/components/survey/SurveyListLayout.vue';
import { useSurveyFilter } from '@/composable/useSurveyFilter';
import { useSurveyStore } from '@/stores/surveyStore';

import { USER_ROLE } from '@/utils/util';
import { ElMessage } from 'element-plus';
import { storeToRefs } from 'pinia';
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const { fetchSurveyList } = useSurveyStore();
const { surveyList } = storeToRefs(useSurveyStore());

// 검색 필터
const { searchWord, activeTab, filteredSurveyList } = useSurveyFilter(surveyList);

const openSurveyCreate = () => {
  router.push('/backoffice/survey/create');
};
const openSurveyResult = (surveyId: number) => {
  router.push(`/backoffice/survey/result/${surveyId}`);
};

const onLoadSurveyList = async () => {
  try {
    await fetchSurveyList();
  } catch {
    ElMessage.error('설문 목록을 불러오는데 실패하였습니다.');
  }
};

onMounted(() => {
  onLoadSurveyList();
});
</script>

<template>
  <survey-list-layout
    v-model:search="searchWord"
    v-model:active-tab="activeTab"
    title="설문 관리"
    sub-title="⚒️관리자 전용 페이지입니다."
    :role="USER_ROLE.ADMIN"
    @click-survey-create="openSurveyCreate"
  >
    <template v-if="surveyList?.length">
      <div class="flex flex-col gap-2">
        <survey-card
          v-for="survey in filteredSurveyList"
          :key="survey.id"
          :survey="survey"
          :role="USER_ROLE.ADMIN"
          @click-survey-result="openSurveyResult"
        />
      </div>
    </template>
    <template v-else>
      <el-empty description="설문 목록이 없습니다." />
    </template>
  </survey-list-layout>
</template>
