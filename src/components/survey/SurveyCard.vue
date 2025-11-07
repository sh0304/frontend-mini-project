<script setup lang="ts">
import type { Survey, UserRole } from '@/types/types';
import { getStatusText, getTagStatusType, USER_ROLE } from '@/utils/util';
import { computed } from 'vue';

interface SurveyCardPorps {
  survey: Survey;
  role: UserRole;
}

const props = withDefaults(defineProps<SurveyCardPorps>(), {
  role: USER_ROLE.USER,
});

const emits = defineEmits<{
  (e: 'clickSurveyDetail', surveyId: number): void;
  (e: 'clickSurveyResult', surveyId: number): void;
}>();

const isAdmin = computed<boolean>(() => props.role === USER_ROLE.ADMIN);
</script>

<template>
  <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
    <!-- 공통 정보 -->
    <div class="flex gap-2 items-center mb-2">
      <h3 class="text-lg font-semibold">{{ props.survey.title }}</h3>
      <el-tag size="small" round :type="getTagStatusType(props.survey.status)">
        {{ getStatusText(props.survey.status) }}
      </el-tag>
    </div>
    <el-text size="small" class="mb-4">{{ props.survey.description }}</el-text>

    <!-- 하단 버튼 -->
    <div class="flex justify-between items-center mt-4">
      <template v-if="isAdmin">
        <el-button size="small" type="primary" @click="emits('clickSurveyResult', props.survey.id)">
          결과 보기
        </el-button>
      </template>
      <template v-else>
        <el-tag :type="survey.userVoteOptionId ? 'success' : 'warning'">
          {{ props.survey.userVoteOptionId ? '참여완료' : '미참여' }}
        </el-tag>
        <el-button size="small" type="primary" @click="emits('clickSurveyDetail', props.survey.id)">
          투표하러 가기
        </el-button>
      </template>
    </div>
  </div>
</template>
