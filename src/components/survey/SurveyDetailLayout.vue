<script setup lang="ts">
import { Calendar, Clock } from '@element-plus/icons-vue';
import dayjs from 'dayjs';
import { getStatusText, getTagStatusType } from '@/utils/util';
import type { SurveyStatus } from '@/types/types';

interface Props {
  survey: {
    title: string;
    status: SurveyStatus;
    createdAt: string;
    dueDate?: string;
  };
}

const props = defineProps<Props>();
</script>

<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <el-card shadow="never">
        <template #header>
          <div class="space-y-3">
            <!-- 타이틀 및 설문 상태 -->
            <div class="flex items-center gap-4">
              <h1 class="text-3xl font-bold text-gray-900">{{ props.survey.title }}</h1>
              <el-tag :type="getTagStatusType(props.survey.status)">
                {{ getStatusText(props.survey.status) }}
              </el-tag>
            </div>
            <!-- 생성일/마감일 -->
            <div class="flex items-center gap-4">
              <el-text size="small" class="flex items-center gap-1">
                <el-icon><Calendar /></el-icon>
                생성일: {{ dayjs(props.survey.createdAt).format('YYYY-MM-DD') }}
              </el-text>
              <el-text v-if="props.survey.dueDate" size="small" class="flex items-center gap-1">
                <el-icon><Clock /></el-icon>
                마감일: {{ dayjs(props.survey.dueDate).format('YYYY-MM-DD') }}
              </el-text>
            </div>
          </div>
        </template>

        <!-- Body 슬롯 -->
        <div class="space-y-4">
          <slot name="body" />
        </div>

        <!-- 카드 하단 슬롯 -->
        <div class="mt-8 flex justify-center gap-4">
          <slot name="footer" />
        </div>
      </el-card>
    </div>
  </div>
</template>
