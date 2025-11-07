<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { User } from '@element-plus/icons-vue';
import { surveyApi } from '@/api/surveyApi';
import type { SurveyResult } from '@/types/types';
import SurveyDetailLayout from '@/components/survey/SurveyDetailLayout.vue';

const route = useRoute();
const router = useRouter();

const surveyResult = ref<SurveyResult | null>(null);

// 설문 결과 조회
const fetchSurveyResult = async () => {
  const surveyId = Number(route.params.id);
  try {
    const data = await surveyApi.getSurveyResult(surveyId);
    surveyResult.value = data;

    if (!surveyResult.value) {
      ElMessage.error('설문 결과를 찾을 수 없습니다.');
      onDirectHome();
    }
  } catch {
    onDirectHome();
  }
};

const onDirectHome = () => {
  router.push('/backoffice/survey');
};

watch(
  () => route.params.id,
  (newId, oldId) => {
    if (newId && newId !== oldId) {
      fetchSurveyResult();
    }
  },
  { immediate: true }
);
</script>

<template>
  <survey-detail-layout v-if="surveyResult" :survey="surveyResult">
    <template #body>
      <div class="flex flex-col items-start gap-2">
        <el-text size="large" tag="b" class="mx-1">✅ 투표 결과 ✅</el-text>
        <el-text size="small" class="flex items-center gap-1">
          <el-icon><User /></el-icon>
          총 투표 수: {{ surveyResult.totalVotes }}명
        </el-text>
      </div>
      <div class="space-y-6 border rounded-md p-4">
        <el-text v-if="surveyResult.description" tag="b">
          {{ surveyResult.description }}
        </el-text>

        <!-- 각 옵션별 결과 -->
        <div v-for="option in surveyResult.options" :key="option.optionId" class="space-y-3">
          <!-- 설문 항목 및 퍼센트 -->
          <el-text tag="b">
            {{ option.optionText }}
          </el-text>

          <!-- Progress Bar -->
          <el-progress :percentage="option.percentage" :stroke-width="15" />

          <!-- 투표한 사용자들 -->
          <el-popover v-if="option.voters.length > 0" placement="left">
            <template #reference>
              <el-text type="info" size="small">
                투표한 사람 ({{ option.voters.length }}명)
              </el-text>
            </template>
            <template #default>
              <el-tag
                v-for="vote in option.voters"
                :key="vote.userId"
                type="info"
                effect="plain"
                round
              >
                {{ vote.username }}
              </el-tag>
            </template>
          </el-popover>
          <el-text v-else type="info" size="small">아직 투표한 사람이 없습니다.</el-text>
        </div>
      </div>
    </template>

    <template #footer>
      <el-button size="large" @click="onDirectHome"> 목록으로 돌아가기 </el-button>
    </template>
  </survey-detail-layout>
</template>
