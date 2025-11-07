<script lang="ts">
export default {
  name: 'SurveyList',
};
</script>
<script setup lang="ts">
import SurveyCard from '@/components/survey/SurveyCard.vue';
import SurveyListLayout from '@/components/survey/SurveyListLayout.vue';
import { useSurveyFilter } from '@/composable/useSurveyFilter';
import { useSurveyStore } from '@/stores/surveyStore';
import { USER_ROLE } from '@/utils/util';
import { ElMessage } from 'element-plus';
import { storeToRefs } from 'pinia';
import { onActivated, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const { fetchSurveyList } = useSurveyStore();
const { surveyList } = storeToRefs(useSurveyStore());

// 검색 필터
const { searchWord, filteredSurveyList } = useSurveyFilter(surveyList);

const openSurveyDetail = (surveyId: number) => {
  router.push(`/survey/${surveyId}`);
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

onActivated(() => {
  if (route.query.refresh === 'true') {
    onLoadSurveyList();
  }
});
</script>

<template>
  <survey-list-layout
    v-model:search="searchWord"
    title="설문"
    sub-title="설문에 투표해주세요 🙌"
    :role="USER_ROLE.USER"
  >
    <template v-if="surveyList?.length">
      <div class="flex flex-col gap-2">
        <survey-card
          v-for="survey in filteredSurveyList"
          :key="survey.id"
          :survey="survey"
          :role="USER_ROLE.USER"
          @click-survey-detail="openSurveyDetail"
        />
      </div>
    </template>
    <template v-else>
      <el-empty description="설문 목록이 없습니다." />
    </template>
  </survey-list-layout>
</template>
