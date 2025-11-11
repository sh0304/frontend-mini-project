<script setup lang="ts">
import BaseLayout from '@/components/common/BaseLayout.vue';
import type { UserRole } from '@/types/types';
import { TAB_STATUS, USER_ROLE } from '@/utils/util';
import { Search, Plus } from '@element-plus/icons-vue';
import { defineModel, ref } from 'vue';

interface SurveyListProps {
  title: string;
  subTitle?: string;
  role: UserRole;
}

const props = withDefaults(defineProps<SurveyListProps>(), {
  subTitle: '',
  showCreate: false,
  role: USER_ROLE.USER,
});

const emits = defineEmits<{
  (e: 'clickSurveyCreate'): void;
}>();
/*
defineModel은 자동으로 양방향 바인딩을 처리합니다.
- props와 emit을 자동으로 처리해줍니다.
- 별도의 emit 호출 없이 값이 변경되면 자동으로 부모에게 전달됩니다.
*/
const searchWord = defineModel<string>('search', { default: '' });
const activeTab = defineModel<string>('activeTab', { default: TAB_STATUS.ALL });
const isAdmin = ref<boolean>(props.role === USER_ROLE.ADMIN);
</script>

<template>
  <base-layout :title="props.title" :sub-title="props.subTitle">
    <div class="mb-6 flex flex-col sm:flex-row justify-between gap-4">
      <!-- 검색창 -->
      <el-input
        v-model="searchWord"
        placeholder="검색어를 입력하세요"
        :prefix-icon="Search"
        clearable
        size="large"
        class="sm:max-w-md"
      />

      <!-- 관리자만 표시되는 버튼 -->
      <el-button
        v-if="role === USER_ROLE.ADMIN"
        type="primary"
        size="large"
        @click="emits('clickSurveyCreate')"
      >
        <el-icon><Plus /></el-icon>
        <span>새 설문 만들기</span>
      </el-button>
    </div>
    <el-divider />

    <!-- 탭 -->
    <el-tabs v-if="isAdmin" v-model="activeTab" type="card">
      <el-tab-pane label="전체" :name="TAB_STATUS.ALL" />
      <el-tab-pane label="진행중" :name="TAB_STATUS.ACITVE" />
      <el-tab-pane label="종료됨" :name="TAB_STATUS.CLOSED" />
    </el-tabs>

    <!-- 탭 컨텐츠 -->
    <slot />
  </base-layout>
</template>
