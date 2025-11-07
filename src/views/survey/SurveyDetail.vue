<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { ElMessage } from 'element-plus';
import { SURVEY_STATUS } from '@/utils/util';
import { surveyApi } from '@/api/surveyApi';
import { useUserStore } from '@/stores/userStore';
import type { SurveyInfo } from '@/types/types';
import SurveyDetailLayout from '@/components/survey/SurveyDetailLayout.vue';

const route = useRoute();
const router = useRouter();
const { user } = storeToRefs(useUserStore());

const surveyInfo = ref<SurveyInfo | null>(null);
const selectedOption = ref<number | null>(null);
const isVoted = computed<boolean>(
  () => !!surveyInfo.value?.userVoteOptionId || surveyInfo.value?.status === SURVEY_STATUS.CLOSED
);

// 투표 제출
const handleSubmit = async () => {
  if (!selectedOption.value) {
    ElMessage.warning('항목을 선택해주세요!');
    return;
  }

  const response = await surveyApi.submitVote(surveyInfo.value?.id, {
    userId: user.value?.userId || -1,
    optionId: selectedOption.value,
  });

  if (response && response.status === 200) {
    ElMessage.success('투표가 완료되었습니다.');
    router.push({ path: '/survey', query: { refresh: 'true' } });
  }
};

const onDirectHome = () => {
  router.push('/survey');
};

// 특정 설문 조회
const fetchSurveyDetail = async () => {
  const surveyId = Number(route.params.id);
  try {
    const data = await surveyApi.getSurveyDetail(surveyId, user.value?.userId);
    surveyInfo.value = data;

    // 투표한 값이 있으면 selectedOption에 설정
    if (data.userVoteOptionId) {
      selectedOption.value = data.userVoteOptionId;
    }

    // 설문이 없으면 목록으로 이동
    if (!surveyInfo.value) {
      ElMessage.error('설문을 찾을 수 없습니다.');
      onDirectHome();
    }
  } catch {
    onDirectHome();
  }
};

watch(
  () => route.params.id,
  (newId, oldId) => {
    if (newId && newId !== oldId) {
      fetchSurveyDetail();
    }
  },
  { immediate: true }
);
</script>

<template>
  <survey-detail-layout v-if="surveyInfo" :survey="surveyInfo">
    <template #body>
      <el-text tag="b" class="mx-1" :type="isVoted ? 'primary' : ''">
        {{ isVoted ? '투표가 완료된 설문입니다.' : '🙋‍♀️ 투표 항목을 선택해주세요!' }}
      </el-text>
      <div class="space-y-6 border rounded-md p-4">
        <el-text v-if="surveyInfo.description" tag="b">
          {{ surveyInfo.description }}
        </el-text>
        <el-radio-group
          v-model="selectedOption"
          class="flex flex-col gap-2 items-start"
          :disabled="isVoted"
        >
          <el-radio
            v-for="option in surveyInfo.options"
            :key="option.id"
            :value="option.id"
            size="large"
            class="option-radio"
          >
            <el-text>{{ option.optionText }}</el-text>
          </el-radio>
        </el-radio-group>
      </div>
    </template>

    <template #footer>
      <el-button size="large" @click="onDirectHome"> 목록으로 돌아가기 </el-button>
      <el-button type="primary" size="large" :disabled="isVoted" @click="handleSubmit">
        투표하기
      </el-button>
    </template>
  </survey-detail-layout>
</template>
